// POST /api/e      body: one event name, e.g. "visit:tt" or "sort"  → bumps that day's counter (sent by the page).
// GET  /api/stats  → owner login form. POST /api/stats (owner key) → the last 14 days as a table, or JSON for n8n.
import { json, same, allowed } from "../_lib.js";
import { count, report, notes, EVENTS, today } from "../_stats.js";

const CLIENT = new Set(["visit", "visit:ig", "visit:tt", "visit:yt", "visit:search", "visit:other", "visit:direct", "sample", "sort", "pro_click"]);

export async function onEvent({ request, env, ctx }) {
  const ev = (await request.text()).trim().slice(0, 30);
  if (CLIENT.has(ev)) {
    count(env, ctx, ev);
    if (ev.startsWith("visit:")) count(env, ctx, "visit");
  }
  return new Response(null, { status: 204 });
}

const page = body => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>SaveSort numbers</title>
<style>body{font:16px/1.45 system-ui,sans-serif;margin:24px auto;max-width:1100px;padding:0 16px;color:#0d1233}table{border-collapse:collapse;width:100%;font-size:14px}th,td{padding:7px 9px;border-bottom:1px solid #e3e5ef;text-align:right;white-space:nowrap}th:first-child,td:first-child{text-align:left;white-space:pre}tr.sub td{color:#5a6080}thead th{position:sticky;top:0;background:#fff}.wrap{overflow-x:auto}input,button{font:inherit;padding:10px 12px;border-radius:10px;border:1px solid #c9ccdc}button{background:#ff6a2b;color:#fff;border:0;font-weight:600;cursor:pointer}td.tot{font-weight:700}</style></head><body>${body}</body></html>`,
  { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });

const FORM = (msg = "") => page(`<h1>SaveSort numbers</h1>${msg ? `<p style="color:#b3261e">${msg}</p>` : ""}
<form method="post" action="/api/stats"><label>Owner key <input type="password" name="key" autocomplete="current-password" required></label> <button>Show numbers</button></form>`);

export async function onStats({ request, env }) {
  if (request.method === "GET") return FORM();
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const isJSON = (request.headers.get("content-type") || "").includes("json");
  let key = "";
  try { key = isJSON ? (await request.json()).key : (await request.formData()).get("key"); } catch {}
  if (!await allowed(env.OWNER_LIMIT, "stats:" + ip)) return isJSON ? json({ error: "Too many tries. Wait a minute." }, 429) : FORM("Too many tries. Wait a minute.");
  if (!env.OWNER_KEY || !same(String(key || ""), env.OWNER_KEY)) return isJSON ? json({ error: "Wrong key." }, 403) : FORM("That key didn't work.");
  const rows = await report(env, 14);
  if (!rows) return isJSON ? json({ error: "Counters aren't set up (COUNTER binding missing)." }, 503) : FORM("Counters aren't set up yet (COUNTER binding missing).");

  const days = [...Array(14)].map((_, i) => today(new Date(Date.now() - (13 - i) * 864e5)));
  const grid = {}; for (const r of rows) (grid[r.event] = grid[r.event] || {})[r.day] = r.n;
  const tot = (ev, list) => list.reduce((s, d) => s + ((grid[ev] || {})[d] || 0), 0);
  const last7 = days.slice(7), prev7 = days.slice(0, 7);
  const summary = Object.fromEntries(Object.keys(EVENTS).map(ev => [ev, { last7: tot(ev, last7), prev7: tot(ev, prev7) }]));
  const log = await notes(env).catch(() => []);
  if (isJSON) return json({ notes: log, updated: new Date().toISOString(), timezone: "Australia/Perth", summary, days: grid });

  const head = `<tr><th>Counter</th><th>Prev 7 days</th><th>Last 7 days</th>${days.slice(7).map(d => `<th>${d.slice(5)}</th>`).join("")}</tr>`;
  const body = Object.entries(EVENTS).map(([ev, name]) => `<tr${name.startsWith(" ") ? ' class="sub"' : ""}><td>${name}</td><td>${summary[ev].prev7}</td><td class="tot">${summary[ev].last7}</td>${last7.map(d => `<td>${(grid[ev] || {})[d] || 0}</td>`).join("")}</tr>`).join("");
  const v = summary.visit.last7, s = summary.sort.last7 + summary.link_ok.last7, p = summary.pro_on.last7;
  const rate = (a, b) => b ? Math.round(a / b * 1000) / 10 + "%" : "–";
  return page(`<h1>SaveSort numbers</h1><p>Perth days. Last 7 days: <b>${v}</b> visits → <b>${s}</b> sorted something (${rate(s, v)}) → <b>${p}</b> new Pro (${rate(p, v)} of visits).</p>
<div class="wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>
<h2 style="font-size:18px;margin-top:28px">Instagram DM bot: last checks</h2>${log.length ? `<ul style="font:13px/1.5 ui-monospace,monospace">${log.map(n => `<li>${n.at.slice(5, 16).replace("T", " ")} UTC · ${n.text.replace(/[<>&]/g, "")}</li>`).join("")}</ul>` : "<p>None yet.</p>"}
<p style="color:#5a6080;font-size:14px">Counts only: no IPs, IDs, links or captions are stored. Counting started 8 Dec 2026, so earlier days show 0.</p>`);
}
