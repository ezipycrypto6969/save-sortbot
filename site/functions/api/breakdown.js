// POST /api/breakdown { code, caption, url } → { breakdown, code } for Pro members.
// The breakdown is a 5-second card: the one move, up to 3 steps, rough cost, the catch.
import { json, checkCode, allowed } from "../_lib.js";
import { askJSON, JUDGE_RULES } from "../_claude.js";
import { count } from "../_stats.js";

const SYSTEM = `You write SaveSort Pro breakdowns of saved reels. The user gives you a reel's caption.
The reader wants to know in 5 seconds whether to bother and exactly what to do. Be short, concrete and honest.
${JUDGE_RULES}
Field rules:
- "move": the ONE thing to actually do, as an instruction, max 14 words (e.g. "Set up a free Vapi agent and test it on your own phone"). If it's hype, the move is what to do instead.
- "what": one sentence, max 25 words, on what the reel is really about.
- "steps": at most 3 short steps, each max 18 words. Empty if there's nothing to do.
- "tools": at most 2 real tools, url only if you're sure it's the official homepage, else "".
- "cost": max 12 words. "catch": max 20 words, the real downside or risk.
Reply with JSON only, no prose, no code fences:
{"move": "", "what": "", "verdict": "worth_doing|needs_video|be_careful", "locked": false, "steps": [""], "tools": [{"name": "", "url": "", "note": ""}], "cost": "", "catch": ""}`;

export async function onRequestPost({ request, env, ctx }) {
  let body; try { body = await request.json(); } catch { return json({ error: "Bad request" }, 400); }
  const caption = String(body.caption || "").slice(0, 2200).trim();
  if (!caption) return json({ error: "This save has no caption in your file, so there's nothing to break down." }, 400);
  let who; try { who = await checkCode(env, body.code); } catch { return json({ error: "Couldn't check your Pro status. Try again." }, 502); }
  if (!who) return json({ error: "Your Pro code isn't valid or the subscription has ended." }, 403);
  // Cap each Pro member (and each IP) so one account or script can't burn through the Claude API credit.
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (!await allowed(env.BD_LIMIT, "sub:" + who.sub) || !await allowed(env.BD_LIMIT, "ip:" + ip))
    return json({ error: "That's a lot of breakdowns in a row. Wait a minute and try again." }, 429);
  const res = await askJSON(env, { system: SYSTEM, user: `Caption of the saved reel:\n"""${caption}"""`, maxTokens: 900, need: "move", tag: "breakdown" });
  if (res.error) return json({ error: res.error }, res.status || 502);
  count(env, ctx, "breakdown");
  return json({ breakdown: res.data, code: who.code });
}
