// POST /api/breakdown { code, caption, url } → { breakdown, code } for Pro members.
// The breakdown is a 5-second card: the one move, up to 3 steps, rough cost, the catch.
import { json, checkCode, allowed } from "../_lib.js";
import { askJSON, JUDGE_RULES } from "../_claude.js";
import { count } from "../_stats.js";

const SYSTEM = `You write SaveSort Pro breakdowns of saved reels. The user gives you a reel's caption.
The goal: the reader feels they found something the reel never showed them. Not a summary of the reel: the stuff behind it.
You can search the web (a few searches at most). Use it to:
- find the real tool, repo, product, study or source the reel is about, and its official link;
- if the reel is Locked ("comment X for the guide", "DM me"), find whether the same thing is publicly available, so they don't have to comment;
- check today's price and whether a claimed feature really exists;
- find a cheaper, free or better alternative if there is one.
Never invent a link: only use URLs you actually saw in search results or are sure are official homepages.
${JUDGE_RULES}
Field rules (short, concrete, plain words):
- "hidden": the single most useful thing the reel didn't tell you (the real source, the real cost, the trick behind it, the free version, or why it's hype). Max 30 words. This is the headline: make it a genuine "huh, didn't know that".
- "move": the ONE thing to do next, as an instruction, max 14 words.
- "unlocked": only if the reel is Locked: where the gated thing (or an equal free version) actually is, with a link, max 25 words. Else "".
- "what": one sentence, max 25 words, what the reel is really about.
- "steps": at most 3 steps to get a first result, each max 18 words. Empty if it's hype.
- "tools": at most 3 real tools: name, url (only if seen or certain), note (max 10 words), price (e.g. "Free", "about US$20/mo", "Check current pricing").
- "time": how long until a first real result, e.g. "1 evening", "2–4 weeks".
- "cost": total to try it, max 12 words.
- "better": a cheaper/free/better alternative if one exists, max 20 words, else "".
- "catch": the real downside or risk, max 20 words.
Reply with ONE JSON object only, no prose before or after, no code fences:
{"hidden": "", "move": "", "unlocked": "", "what": "", "verdict": "worth_doing|needs_video|be_careful", "locked": false, "steps": [""], "tools": [{"name": "", "url": "", "note": "", "price": ""}], "time": "", "cost": "", "better": "", "catch": ""}`;

const SEARCH = [{ type: "web_search_20250305", name: "web_search", max_uses: 3 }];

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
  const res = await askJSON(env, { system: SYSTEM, user: `Caption of the saved reel:\n"""${caption}"""`, maxTokens: 2500, need: "move", tag: "breakdown", tools: SEARCH });
  if (res.error) return json({ error: res.error }, res.status || 502);
  count(env, ctx, "breakdown");
  return json({ breakdown: res.data, code: who.code });
}
