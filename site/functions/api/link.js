// POST /api/link { input } → an instant verdict for ONE reel: paste a TikTok, YouTube or Instagram link, or the caption itself.
// Free (no Pro needed), rate limited per IP. We fetch the reel's public caption/title, ask Claude for a verdict and return it.
// Nothing is stored: the link and caption only pass through this request (the counter only adds 1 to "link").
import { json, allowed } from "../_lib.js";
import { askJSON, JUDGE_RULES, TOPICS } from "../_claude.js";
import { count } from "../_stats.js";

const SYSTEM = `You are Sorty, SaveSort's judge. Someone just sent you ONE saved reel (its caption and/or title). Give an instant, honest verdict they can read in 3 seconds.
${JUDGE_RULES}
Field rules:
- "title": a plain 3-7 word name for this save so they can find it later (e.g. "AI phone receptionist side hustle"). No emojis.
- "topic": exactly one of: ${TOPICS.join(", ")}.
- "move": the ONE thing to do next, as an instruction, max 14 words. For Watch it: what to look for in the video. For Skip it: what to do instead.
- "why": one short sentence, max 18 words, why it got that verdict. A little dry wit is fine, never mean to the viewer.
- If a transcript of what's SAID in the video is given, judge mainly on it: it beats the caption. Then fill "heard": the single most useful specific thing said in the video that the caption doesn't say (a tool name, a real price, a step, the catch), starting with its time like "0:18" if times are shown. Max 25 words. If there's no transcript, or nothing useful was said, "heard" is "".
- "dig": the most useful question this reel leaves unanswered, that a deeper look (searching the web for the real source, price and free alternatives) would answer. Max 12 words, as a question, e.g. "Is the 'free guide' already public on GitHub?" Never claim the answer.
Reply with JSON only, no prose, no code fences:
{"title": "", "topic": "", "verdict": "worth_doing|needs_video|be_careful", "locked": false, "move": "", "why": "", "heard": "", "dig": ""}`;

let trace = [];  // what the fetchers saw, returned only with ?debug=1 so we can see why a platform failed
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const get = (url, accept = "text/html") => fetch(url, { headers: { "user-agent": UA, accept, "accept-language": "en" }, redirect: "follow", signal: AbortSignal.timeout(6000) });
const decode = s => s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).trim();
const meta = (html, prop) => { const m = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']*)`, "i")) || html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${prop}["']`, "i")); return m ? decode(m[1]) : ""; };

// Work out which platform a link is from. Only these hosts are ever fetched.
export function parseLink(raw) {
  let u; try { u = new URL(raw.trim()); } catch { return null; }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const h = u.hostname.toLowerCase().replace(/^(www|m)\./, "");
  if (h === "tiktok.com" || h === "vm.tiktok.com" || h === "vt.tiktok.com") return { platform: "tiktok", url: "https://" + (h === "tiktok.com" ? "www.tiktok.com" : h) + u.pathname };
  if (h === "youtu.be") { const id = u.pathname.slice(1).split("/")[0]; return /^[\w-]{6,20}$/.test(id) ? { platform: "youtube", id } : null; }
  if (h === "youtube.com" || h === "music.youtube.com") {
    const id = u.searchParams.get("v") || (u.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]{6,20})/) || [])[1];
    return id && /^[\w-]{6,20}$/.test(id) ? { platform: "youtube", id } : null;
  }
  if (h === "instagram.com") { const m = u.pathname.match(/^\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]{5,40})/); return m ? { platform: "instagram", id: m[2] } : null; }
  return null;
}

async function tiktok(link) {
  let url = link.url;
  if (/vm\.tiktok|vt\.tiktok/.test(url)) { const r = await get(url); url = r.url.split("?")[0]; }  // short link → full video link
  let caption = "";
  try { const r = await get("https://www.tiktok.com/oembed?url=" + encodeURIComponent(url), "application/json"); if (r.ok) caption = (await r.json()).title || ""; } catch {}
  if (!caption) {  // oEmbed no longer carries the caption: read "desc" from the video page's data
    const r = await get(url); const html = r.ok ? await r.text() : "";
    trace.push(`tiktok page ${r.status} ${html.length}`);
    const m = html.match(/"desc":"((?:[^"\\]|\\.)*)"/);
    if (m) { try { caption = JSON.parse(`"${m[1]}"`); } catch { caption = m[1]; } }
    if (!caption) caption = meta(html, "og:description");
  }
  return caption ? { url, caption, title: "" } : null;
}

async function youtube(link) {
  const url = "https://www.youtube.com/shorts/" + link.id, watch = "https://www.youtube.com/watch?v=" + link.id;
  let title = "", caption = "";
  try { const r = await get("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(watch), "application/json"); if (r.ok) title = (await r.json()).title || ""; } catch {}
  try {  // the description lives in the watch page; if YouTube won't give it to us, the title alone still gets a verdict
    const r = await get(watch);
    trace.push(`yt page ${r.status}`);
    if (r.ok) {
      const html = await r.text();
      const m = html.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/);
      caption = m ? JSON.parse(`"${m[1]}"`) : meta(html, "og:description");
      if (!title) title = meta(html, "og:title");
    }
  } catch {}
  return title || caption ? { url, caption, title } : null;
}

async function instagram(link) {
  const url = `https://www.instagram.com/reel/${link.id}/`;
  try {  // the public embed page carries the caption without a login
    const r = await get(`https://www.instagram.com/p/${link.id}/embed/captioned/`);
    trace.push(`ig embed ${r.status}`);
    if (r.ok) {
      const html = await r.text();
      trace.push(`len ${html.length} caption ${html.includes('class="Caption"')} login ${/login/i.test(html.slice(0, 3000))}`);
      const m = html.match(/<div class="Caption"[^>]*>([\s\S]*?)<div class="CaptionComments/i) || html.match(/<div class="Caption"[^>]*>([\s\S]*?)<\/div>/i);
      if (m) { const cap = decode(m[1].replace(/<a[^>]*class="CaptionUsername"[^>]*>[\s\S]*?<\/a>/i, "")); if (cap) return { url, caption: cap, title: "" }; }
    }
  } catch {}
  try {
    const r = await get(url);
    trace.push(`ig page ${r.status}`);
    if (r.ok) { const d = meta(await r.text(), "og:description"); const cap = d.replace(/^[\d,.]+[KM]? likes?, [\d,.]+[KM]? comments? - [^:]+:\s*/i, "").replace(/^"|"\.?$/g, ""); if (cap) return { url, caption: cap, title: "" }; }
  } catch {}
  return null;
}

// Judge one reel from its caption/title. Shared with the Instagram DM bot (api/ig.js).
const DIG = `
You can search the web (2 searches at most). Use them to find what this reel didn't tell the viewer: the real tool/source and its official link, today's real price, whether the "free guide" or gated thing is already public, a free alternative, or proof that the claim is hype.
Then also fill "hidden": the single most useful thing you FOUND that the reel didn't say, max 30 words, plain and specific (a "huh, didn't know that"). Only state what the search results actually showed; if you found nothing useful, "hidden" is "".
Add "hidden" to the JSON object.`;

export async function judge(env, src, { dig = false } = {}) {
  const text = [src.title && `Title: ${src.title}`, src.caption && `Caption: ${src.caption.slice(0, 2000)}`,
    src.transcript && `Transcript of what's said in the video (times are minutes:seconds):\n${src.transcript.slice(0, 6000)}`].filter(Boolean).join("\n");
  const res = await askJSON(env, { system: SYSTEM + (dig ? DIG : ""), user: `The saved reel (${src.platform === "caption" ? "caption pasted by the user" : src.platform}):\n"""${text}"""`,
    maxTokens: dig ? 1500 : 600, need: "verdict", tag: dig ? "dig" : "link", tools: dig ? [{ type: "web_search_20250305", name: "web_search", max_uses: 2 }] : null });
  if (res.data) {
    if (!["worth_doing", "needs_video", "be_careful"].includes(res.data.verdict)) res.data.verdict = "needs_video";
    if (!TOPICS.includes(res.data.topic)) res.data.topic = "Everything else";
  }
  return res;
}

// Fetch a TikTok/YouTube/Instagram link's caption. Returns { platform, url, caption, title } or null.
export async function readLink(raw) {
  const link = parseLink(raw);
  if (!link) return null;
  try { const got = await ({ tiktok, youtube, instagram })[link.platform](link); return got ? { platform: link.platform, ...got } : null; } catch { return null; }
}

export async function onRequestPost({ request, env, ctx }) {
  let body; try { body = await request.json(); } catch { return json({ error: "Bad request" }, 400); }
  const input = String(body.input || "").trim().slice(0, 2200);
  if (!input) return json({ error: "Paste a reel link or its caption first." }, 400);
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (!await allowed(env.LINK_LIMIT, "ip:" + ip)) return json({ error: "Sorty needs a breather. Wait a minute and send the next one." }, 429);
  count(env, ctx, "link");

  trace = [];
  const debug = new URL(request.url).searchParams.has("debug");
  const looksLikeUrl = /^https?:\/\/\S+$/i.test(input);
  let src = { platform: "caption", url: "", caption: input, title: "" };
  if (looksLikeUrl) {
    const link = parseLink(input);
    if (!link) return json({ error: "That link isn't from TikTok, YouTube or Instagram. Paste a reel link from one of those, or paste the caption." }, 400);
    let got = null;
    try { got = await ({ tiktok, youtube, instagram })[link.platform](link); } catch (e) { trace.push(String(e)); console.log(`link: ${link.platform} fetch failed: ${e}`); }
    if (!got || !(got.caption || got.title)) {
      const where = { tiktok: "TikTok", youtube: "YouTube", instagram: "Instagram" }[link.platform];
      return json({ needCaption: true, platform: link.platform, error: `${where} didn't share this reel's caption with us (it may be private). Copy the caption and paste it here instead.`, ...(debug ? { trace } : {}) }, 422);
    }
    src = { platform: link.platform, ...got };
  }
  const res = await judge(env, src);
  if (res.error) return json({ error: res.error }, res.status || 502);
  const v = res.data;
  count(env, ctx, "link_ok");
  return json({ platform: src.platform, url: src.url, caption: (src.caption || src.title).slice(0, 1500),
    title: String(v.title || src.title || "Saved reel").slice(0, 80), topic: v.topic, verdict: v.verdict, locked: !!v.locked,
    move: String(v.move || "").slice(0, 160), why: String(v.why || "").slice(0, 200), dig: String(v.dig || "").slice(0, 140) });
}
