// Shared Claude call for breakdowns and link verdicts: tries the configured model then a fallback,
// retries once on overload, and asks again more strictly if the reply isn't valid JSON.
const STRICT = `\nYour last reply couldn't be parsed. Reply with ONE JSON object only: no code fences, no comments, no text before or after it, double quotes only, no trailing commas. Keep every field short.`;

export async function askJSON(env, { system, user, maxTokens = 1200, need = "verdict", tag = "claude", tools = null, models: prefer = null }) {
  if (!env.ANTHROPIC_API_KEY) return { error: "AI checks aren't switched on yet (the site's Claude API key is missing).", status: 503 };
  const models = [...new Set([...(prefer || []), env.MODEL || "claude-haiku-5-5", "claude-haiku-4-5"])];
  let useTools = tools;
  const call = async (model, messages, strict) => fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model, max_tokens: maxTokens, system: system + (strict ? STRICT : ""), messages, ...(useTools ? { tools: useTools } : {}) }),
  });
  const ask = async (strict) => {
    let r, detail = "";
    for (const model of models) {
      for (let attempt = 0; attempt < 3; attempt++) {
        const messages = [{ role: "user", content: user }];
        r = await call(model, messages, strict);
        // a web search can pause a long turn: hand the partial answer back so Claude finishes it (at most twice)
        for (let k = 0; r.ok && k < 2; k++) {
          const out = await r.clone().json();
          if (out.stop_reason !== "pause_turn") break;
          messages.push({ role: "assistant", content: out.content });
          r = await call(model, messages, strict);
        }
        if (r.ok) return { r };
        detail = (await r.text()).slice(0, 300);
        console.log(`${tag}: Anthropic API ${r.status} on ${model}: ${detail}`);  // Cloudflare → Workers → save-sortbot → Logs
        if (r.status === 400 && useTools && /web.?search|tool/i.test(detail)) { useTools = null; continue; }  // search not available: answer without it
        if (![429, 500, 529].includes(r.status)) break;
        await new Promise(res => setTimeout(res, 1500));
      }
      if (r.status !== 404) break;  // 404 = model not available: try the next one
    }
    return { r, detail };
  };
  for (const strict of [false, true]) {
    const { r, detail } = await ask(strict);
    if (!r.ok) {
      const s = r.status, low = (detail || "").toLowerCase();
      const msg = s === 401 || s === 403 ? "The AI check is down: the site's Claude API key was rejected. We're on it."
        : low.includes("credit") ? "The AI check is paused: the site's Claude API account is out of credit. We're on it."
        : s === 429 || s === 529 || s >= 500 ? "The AI check is busy. Try again in a minute."
        : "The AI check hit an error. Try again later.";
      return { error: `${msg} (code ${s})`, status: 502 };
    }
    const out = await r.json();
    const blocks = out.content || [];
    // with web search, the answer is in the text after the last search result; keep the pages it read as sources
    const lastSearch = blocks.map(b => b.type).lastIndexOf("web_search_tool_result");
    const text = blocks.slice(lastSearch + 1).filter(c => c.type === "text").map(c => c.text || "").join("");
    const o = parseJSON(text, need) || parseJSON(blocks.filter(c => c.type === "text").map(c => c.text || "").join(""), need);
    if (o) {
      const seen = new Set();
      o._sources = blocks.filter(b => b.type === "web_search_tool_result" && Array.isArray(b.content)).flatMap(b => b.content)
        .filter(x => x && x.url && !seen.has(x.url) && seen.add(x.url)).slice(0, 8).map(x => ({ title: x.title || x.url, url: x.url }));
      o._searched = blocks.filter(b => b.type === "server_tool_use").length;
      return { data: o };
    }
    console.log(`${tag}: unreadable reply (stop_reason ${out.stop_reason}): ${text.slice(0, 400)}`);
  }
  return { error: "Couldn't read the AI's answer. Try again.", status: 502 };
}

// Pull the JSON object out of the reply, tolerating code fences, smart quotes and trailing commas.
export function parseJSON(text, need) {
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  const t = text.slice(a, b + 1);
  for (const fix of [x => x, x => x.replace(/,\s*([}\]])/g, "$1"), x => x.replace(/[“”]/g, '"').replace(/,\s*([}\]])/g, "$1")]) {
    try { const o = JSON.parse(fix(t)); if (o && typeof o === "object" && (!need || o[need])) return o; } catch {}
  }
  return null;
}

// The judging rules both the free verdict and the Pro breakdown follow, so a reel gets the same label everywhere.
export const JUDGE_RULES = `How to judge a saved reel from its caption (and title, if given):
- "worth_doing" (shown as Do it): there's a concrete, real thing a normal person could actually do or use, and it isn't hype.
- "needs_video" (Watch it): the caption doesn't say enough to act on (a teaser, a vibe, a one-liner, a title only). Say what it's probably about.
- "be_careful" (Skip it): hype, invented "secret features", get-rich-quick numbers, fake urgency, grey-area or risky schemes, or claims you can't trust.
- "locked" is separate: true if the reel hides the real info behind "comment X", "DM me", "link in bio for the guide" or similar.
- Judge the idea, not the creator. Be honest and plain; no hype words. Worldwide audience.
- Think like a sharp friend who has already tried it: what's the real mechanism behind the claim, what does it actually take (time, money, skill), and what did the creator leave out on purpose?
- Be specific. "Use an AI tool" is useless; "Vapi's free trial, then connect a Google Calendar" is useful. Never pad, never repeat the caption back.
- Only name real tools, websites and services you are confident exist. Prices: rough USD with "about", or "Check current pricing".
- No legal, tax or financial advice; for anything regulated say "check the rules where you live".
- Never include the creator's name or handle. Never copy the caption.`;

export const TOPICS = ["AI & tools", "Business & side hustles", "Money & finance", "Marketing & ads", "Ecommerce", "Tech & privacy", "Learning", "Health & fitness", "Food & cooking", "Mindset & motivation", "Home & life", "Travel", "Entertainment", "Everything else"];
