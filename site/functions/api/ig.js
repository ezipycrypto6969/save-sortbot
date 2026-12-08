// Instagram DM bot: someone shares a reel to SaveSort's Instagram in a DM → Sorty replies with the verdict.
// Meta's official Instagram Messaging webhooks send shared reels as an "ig_reel" attachment with the caption ("title").
// GET  /api/ig → Meta's webhook check (hub.challenge).   POST /api/ig → message events (signed with the app secret).
// Cloudflare secrets needed (all three, or this stays switched off):
//   IG_VERIFY_TOKEN  any random string; type the same one into Meta's webhook setup
//   IG_APP_SECRET    the "Instagram app secret" (checks the webhook really came from Meta); optional META_APP_SECRET = App settings → Basic → App secret
//   IG_DM_TOKEN      Instagram user access token for the SaveSort account with instagram_business_manage_messages
// Optional OPENAI_API_KEY: Sorty also listens to the reel (downloads the video from Meta's link, turns speech into text
//   with OpenAI's transcription, judges caption + transcript). Without it, DM verdicts use the caption only.
// Nothing is stored: the reel's caption passes through to Claude and the reply goes back to the sender.
import { allowed } from "../_lib.js";
import { judge, readLink } from "./link.js";
import { count, note } from "../_stats.js";

const enc = new TextEncoder();
const LABEL = { worth_doing: "✅ Do it", needs_video: "▶️ Watch it", be_careful: "❌ Skip it" };

async function validSignature(env, raw, header) {
  if (!header || !header.startsWith("sha256=")) return false;
  const hex = header.slice(7);
  if (!/^[0-9a-f]{64}$/i.test(hex)) return false;
  const sig = new Uint8Array(hex.match(/../g).map(h => parseInt(h, 16)));
  // Meta may sign with the Instagram app secret or the main app secret, so accept either (IG_APP_SECRET, META_APP_SECRET).
  for (const secret of [env.IG_APP_SECRET, env.META_APP_SECRET].filter(Boolean)) {
    const key = await crypto.subtle.importKey("raw", enc.encode(secret.trim()), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    if (await crypto.subtle.verify("HMAC", key, sig, enc.encode(raw))) return true;
  }
  console.log("ig: webhook signature didn't match IG_APP_SECRET or META_APP_SECRET");
  return false;
}

async function reply(env, to, text) {
  const v = env.IG_API_VERSION || "v24.0";
  const r = await fetch(`https://graph.instagram.com/${v}/me/messages`, {
    method: "POST",
    headers: { authorization: `Bearer ${env.IG_DM_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify({ recipient: { id: to }, message: { text: text.slice(0, 990) } }),
  });
  if (!r.ok) console.log(`ig: send failed ${r.status} ${(await r.text()).slice(0, 300)}`);
}

// Download the shared reel from Meta's link and transcribe what's said, with times. Returns "" if anything fails.
// The video goes straight from Meta to OpenAI as a stream-like Blob (no re-encoding here, so it stays cheap on Cloudflare).
async function listen(env, ctx, url) {
  const log = t => { console.log("ig listen: " + t); note(env, ctx, "listen: " + t); };
  if (!env.OPENAI_API_KEY) { log("no OPENAI_API_KEY"); return ""; }
  if (!/^https:\/\//.test(url || "")) { log("no video link in the DM (attachment had no https url)"); return ""; }
  try {
    const v = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const size = Number(v.headers.get("content-length") || 0), type = v.headers.get("content-type") || "?";
    if (!v.ok || size > 24e6) { log(`video download ${v.status}, ${type}, ${Math.round(size / 1e5) / 10} MB`); return ""; }
    const blob = await v.blob();
    if (blob.size > 24e6) { log(`video too big (${Math.round(blob.size / 1e5) / 10} MB)`); return ""; }  // OpenAI's file limit is 25 MB
    if (!/video|audio|octet/.test(type)) { log(`video link gave ${type} (${blob.size} bytes), not a video`); return ""; }
    const form = new FormData();
    form.append("file", new File([blob], "reel.mp4", { type: blob.type || "video/mp4" }));
    form.append("model", "whisper-1");
    form.append("response_format", "verbose_json");
    const r = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST", headers: { authorization: `Bearer ${env.OPENAI_API_KEY}` }, body: form, signal: AbortSignal.timeout(15000) });
    if (!r.ok) { log(`OpenAI transcribe ${r.status}: ${(await r.text()).replace(/sk-[\w-]+/g, "sk-…").slice(0, 160)}`); return ""; }
    const t = await r.json();
    const mmss = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
    const lines = (t.segments || []).map(seg => `${mmss(seg.start || 0)} ${String(seg.text || "").trim()}`).filter(l => l.length > 5);
    const out = (lines.length ? lines.join("\n") : String(t.text || "")).slice(0, 6000);
    log(`ok: ${type}, ${Math.round(blob.size / 1e5) / 10} MB, ${Math.round(t.duration || 0)} s, heard ${out.length} characters`);
    return out;
  } catch (e) { log("failed: " + e); return ""; }
}

// Ask Instagram's official API for the reel's video file by its media ID. Usually only works for media the account can access.
async function officialVideoUrl(env, ctx, id) {
  if (!id || !/^\d+$/.test(String(id))) return "";
  try {
    const v = env.IG_API_VERSION || "v24.0";
    const r = await fetch(`https://graph.instagram.com/${v}/${id}?fields=media_type,media_url`, { headers: { authorization: `Bearer ${env.IG_DM_TOKEN}` }, signal: AbortSignal.timeout(6000) });
    const d = await r.json().catch(() => ({}));
    note(env, ctx, `media lookup ${r.status}: ${d.media_url ? "got video file" : (d.error && d.error.message || "no media_url").slice(0, 120)}`);
    return d.media_url || "";
  } catch (e) { note(env, ctx, "media lookup failed: " + e); return ""; }
}

async function handle(env, ctx, ev) {
  const from = ev.sender && ev.sender.id, m = ev.message;
  if (!from || !m || m.is_echo || m.is_deleted) return;
  if (!await allowed(env.LINK_LIMIT, "ig:" + from)) return reply(env, from, "Sorty needs a breather 😮‍💨 Send the next one in a minute.");
  let src = null;
  const reel = (m.attachments || []).find(a => a && ["ig_reel", "reel", "ig_post", "share"].includes(a.type) && a.payload);
  const upload = !reel && (m.attachments || []).find(a => a && a.type === "video" && a.payload && a.payload.url);
  if (upload) {  // a screen recording or video file sent in the DM: Meta gives us the real file
    if (env.OPENAI_API_KEY) await reply(env, from, "👀 Sorty's watching it…");
    const transcript = await listen(env, ctx, upload.payload.url);
    if (transcript) src = { platform: "instagram", caption: m.text || "", title: "", transcript };
    else return reply(env, from, "Sorty couldn't hear any talking in that video. Send the reel itself (➤ Share) so Sorty can read its caption.");
  }
  if (reel) {
    const isVideo = ["ig_reel", "reel"].includes(reel.type);
    note(env, ctx, `dm: ${reel.type} with ${Object.keys(reel.payload).join(", ")}; link host ${(() => { try { return new URL(reel.payload.url).hostname; } catch { return "none"; } })()}`);
    if (isVideo && env.OPENAI_API_KEY) await reply(env, from, "👀 Sorty's watching it…");
    let videoUrl = reel.payload.url || "";
    if (isVideo && env.OPENAI_API_KEY && !/(cdn|fbsbx|fbcdn)/i.test((() => { try { return new URL(videoUrl).hostname; } catch { return ""; } })()))
      videoUrl = await officialVideoUrl(env, ctx, reel.payload.reel_video_id);  // a page link isn't the video: try the official API
    const transcript = isVideo && videoUrl ? await listen(env, ctx, videoUrl) : "";
    if ((reel.payload.title || "").trim() || transcript) src = { platform: "instagram", caption: reel.payload.title || "", title: "", transcript };
  }
  else if (m.text) {
    const url = (m.text.match(/https?:\/\/\S+/) || [])[0];
    if (url) src = await readLink(url);
    else if (m.text.trim().length > 40) src = { platform: "caption", caption: m.text.trim(), title: "" };
  }
  if (!src) {
    if (reel) return reply(env, from, "Sorty couldn't read anything in that one (no caption and no speech). Watch it and decide yourself 👀");
    return reply(env, from, "Send me a reel (tap ➤ Share on any reel, then pick SaveSort) or paste a TikTok/YouTube link, and I'll tell you if it's worth your time.");
  }
  count(env, ctx, "link");
  const res = await judge(env, src);
  if (res.error) return reply(env, from, "Sorty's brain is offline for a sec. Try again in a few minutes.");
  count(env, ctx, "link_ok");
  const v = res.data;
  // Instagram turns anything like "HANDOFF.md" or "notes.ai" into a link. Swap the dot for a look-alike so only savesortai.com links.
  const noLink = t => String(t || "").replace(/([\w-])\.([a-z]{2,6})\b/gi, (m, a, ext) => /^savesortai\.com$/i.test(m) ? m : `${a}\u2024${ext}`);
  for (const k of ["title", "move", "why", "heard", "dig"]) v[k] = noLink(v[k]);
  const lines = [
    `${LABEL[v.verdict] || "▶️ Watch it"}${v.locked ? " · 🔒 Locked" : ""} · ${v.topic}`,
    v.title,
    v.move ? `\nYour move: ${v.move}` : "",
    v.why ? `Why: ${v.why}` : "",
    v.heard ? `\n👂 What they actually said: ${v.heard}` : "",
    v.dig ? `\nSorty can dig into: ${v.dig}\nFull breakdown → savesortai.com` : "\nSort your whole saved tab free → savesortai.com",
  ].filter(Boolean);
  return reply(env, from, lines.join("\n"));
}

export async function onIG({ request, env, ctx }) {
  const url = new URL(request.url);
  if (request.method === "GET") {
    const ok = env.IG_VERIFY_TOKEN && url.searchParams.get("hub.mode") === "subscribe" && url.searchParams.get("hub.verify_token") === env.IG_VERIFY_TOKEN;
    return ok ? new Response(url.searchParams.get("hub.challenge") || "", { status: 200 }) : new Response("Forbidden", { status: 403 });
  }
  const raw = await request.text();
  if (!await validSignature(env, raw, request.headers.get("x-hub-signature-256"))) return new Response("Bad signature", { status: 401 });
  if (!env.IG_DM_TOKEN) return new Response("OK");  // not switched on yet
  let body; try { body = JSON.parse(raw); } catch { return new Response("OK"); }
  const events = (body.entry || []).flatMap(e => e.messaging || []);
  // Answer Meta straight away (it retries slow webhooks) and do the work in the background.
  ctx.waitUntil(Promise.all(events.map(ev => handle(env, ctx, ev).catch(e => console.log("ig: " + e)))));
  return new Response("OK");
}
