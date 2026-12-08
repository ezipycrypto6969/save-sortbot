// POST /api/fullcheck (Pro) — multipart form from the website's "Full check" button:
//   code      the Pro code
//   audio     the video's sound (16 kHz mono WAV made in the browser), or the video itself if the browser couldn't
//   frames    JSON [{ t: seconds, data: base64 JPEG }] stills grabbed in the user's browser (max 10)
//   caption, url, platform, duration (optional)
// → { full } : Sorty watched (frames) and listened (OpenAI speech-to-text), searched the web, and wrote the deep breakdown.
// The user supplies the video themselves (Instagram "Download", TikTok "Save video"). Nothing is stored here.
import { json, checkCode, allowed } from "../_lib.js";
import { askJSON, JUDGE_RULES, TOPICS } from "../_claude.js";
import { count } from "../_stats.js";

const SYSTEM = `You are Sorty doing a SaveSort Pro FULL CHECK of one saved reel. You have stills from the video (with their times), a transcript of what's said (with times) and maybe the caption.
You actually watched and listened, so use it: quote what's said, read what's shown on screen (websites, app names, prices, ingredient amounts, sets and reps).
You can also search the web (3 searches at most) to check the real tool/source, today's price, whether a "free guide" is public, and cheaper or better options.
Goal: the reader feels they got everything useful out of the reel without rewatching it, plus what the reel didn't tell them.
${JUDGE_RULES}
Fit the breakdown to what the reel is:
- recipe: "tutorial" = the method in order with amounts; "tools" = ingredients they may need to buy (name + rough price), include anything the reel skipped.
- workout: "tutorial" = the session (exercise, sets x reps, rest), with form cues said in the video.
- product: real price, what reviews complain about, cheaper alternative.
- side hustle / money: is it legit, real costs, the free version; never promise income.
- AI tool / tech: exact setup steps that work today, with official links you actually saw.
- travel/place: where, rough cost, best time.
- pure entertainment: say so honestly, keep it short.
Never invent a link: only URLs you saw in search results or are sure are official homepages.
Field rules (plain words, specific):
- "title": 3-7 words. "topic": one of: ${TOPICS.join(", ")}.
- "hidden": the most useful thing the reel didn't tell you (found by watching closely or searching), max 30 words.
- "move": the ONE thing to do next, max 14 words.
- "what": one sentence, max 25 words.
- "heard": up to 4 key lines that were said, each {"t": "0:18", "said": "..."} (short, paraphrase is fine).
- "shown": up to 4 useful things shown on screen, short (e.g. "Website on screen at 0:07: vapi.ai").
- "tutorial": up to 8 steps, each {"step": "short instruction", "detail": "the specifics (amounts, settings, where to click), max 30 words"}.
- "tools": up to 5 {"name","url","note","price"}.
- "time", "cost", "better", "catch": short, as in a normal breakdown.
Reply with ONE JSON object only, no prose, no code fences:
{"title":"","topic":"","verdict":"worth_doing|needs_video|be_careful","locked":false,"hidden":"","move":"","what":"","heard":[{"t":"","said":""}],"shown":[""],"tutorial":[{"step":"","detail":""}],"tools":[{"name":"","url":"","note":"","price":""}],"time":"","cost":"","better":"","catch":""}`;

const mmss = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;

async function transcribe(env, file) {
  if (!env.OPENAI_API_KEY || !file || !file.size) return { text: "", note: "no audio" };
  if (file.size > 24e6) return { text: "", note: "audio too big" };
  const form = new FormData();
  form.append("file", file, file.name || "audio.wav");
  form.append("model", "whisper-1");
  form.append("response_format", "verbose_json");
  const r = await fetch("https://api.openai.com/v1/audio/transcriptions", { method: "POST", headers: { authorization: `Bearer ${env.OPENAI_API_KEY}` }, body: form, signal: AbortSignal.timeout(45000) });
  if (!r.ok) { console.log(`fullcheck: transcribe ${r.status} ${(await r.text()).slice(0, 200)}`); return { text: "", note: `speech-to-text error ${r.status}` }; }
  const t = await r.json();
  const lines = (t.segments || []).map(s => `${mmss(s.start || 0)} ${String(s.text || "").trim()}`).filter(l => l.length > 5);
  return { text: (lines.length ? lines.join("\n") : String(t.text || "")).slice(0, 12000), note: "" };
}

export async function onFullCheck({ request, env, ctx }) {
  let form; try { form = await request.formData(); } catch { return json({ error: "Couldn't read that upload. Try again." }, 400); }
  let who; try { who = await checkCode(env, form.get("code")); } catch { return json({ error: "Couldn't check your Pro status. Try again." }, 502); }
  if (!who) return json({ error: "Full checks are part of Pro. Your Pro code isn't valid or the subscription has ended." }, 403);
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (!await allowed(env.BD_LIMIT, "sub:" + who.sub) || !await allowed(env.BD_LIMIT, "ip:" + ip))
    return json({ error: "That's a lot of checks in a row. Wait a minute and try again." }, 429);

  let frames = []; try { frames = JSON.parse(form.get("frames") || "[]"); } catch {}
  frames = (Array.isArray(frames) ? frames : []).filter(f => f && typeof f.data === "string" && f.data.length < 400000 && /^[A-Za-z0-9+/=]+$/.test(f.data.slice(0, 200))).slice(0, 10);
  const heard = await transcribe(env, form.get("audio"));
  if (!frames.length && !heard.text) return json({ error: `Sorty couldn't see or hear anything in that file (${heard.note || "no frames"}). Try another video.` }, 422);

  const caption = String(form.get("caption") || "").slice(0, 2000), platform = String(form.get("platform") || "").slice(0, 20);
  const content = [];
  for (const f of frames) {
    content.push({ type: "text", text: `Frame at ${mmss(Number(f.t) || 0)}:` });
    content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: f.data } });
  }
  content.push({ type: "text", text: [
    platform && `Platform: ${platform}`, caption && `Caption:\n"""${caption}"""`,
    heard.text ? `Transcript of what's said (minutes:seconds):\n"""${heard.text}"""` : `No speech could be transcribed (${heard.note || "silent or music only"}). Judge from the frames${caption ? " and caption" : ""}.`,
  ].filter(Boolean).join("\n\n") });

  const res = await askJSON(env, { system: SYSTEM, user: content, maxTokens: 3500, need: "move", tag: "fullcheck",
    tools: [{ type: "web_search_20250305", name: "web_search", max_uses: 3 }], models: [env.FULL_MODEL || "claude-sonnet-5-5", "claude-sonnet-4-5"] });
  if (res.error) return json({ error: res.error }, res.status || 502);
  const v = res.data;
  if (!["worth_doing", "needs_video", "be_careful"].includes(v.verdict)) v.verdict = "needs_video";
  if (!TOPICS.includes(v.topic)) v.topic = "Everything else";
  v._watched = { frames: frames.length, heard: !!heard.text };
  count(env, ctx, "fullcheck");
  return json({ full: v, code: who.code });
}
