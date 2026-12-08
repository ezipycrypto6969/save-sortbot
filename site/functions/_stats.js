// Site counters: how many visits, sorts, pasted links, breakdowns and Pro clicks per day.
// Privacy: we only add 1 to a named counter for the day. No IPs, no IDs, no links or captions are stored.
// Storage: one SQLite-backed Durable Object ("Counter"), so the numbers live inside our own Cloudflare account.
import { DurableObject } from "cloudflare:workers";

// Every counter the site may bump. Anything else is ignored, so nobody can fill the table with junk.
export const EVENTS = {
  visit: "Visits",
  "visit:ig": "  from Instagram", "visit:tt": "  from TikTok", "visit:yt": "  from YouTube",
  "visit:search": "  from Google/Bing", "visit:other": "  from other sites", "visit:direct": "  typed in / bio link",
  sample: "Loaded the sample",
  sort: "Sorted their own file",
  link: "Pasted a link or caption",
  link_ok: "  got a verdict",
  breakdown: "Pro breakdowns written",
  pro_click: "Clicked Get Pro",
  pro_on: "Pro turned on (new)",
};

export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS hits (day TEXT NOT NULL, event TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, event))");
  }
  add(day, event) {
    this.sql.exec("INSERT INTO hits (day, event, n) VALUES (?, ?, 1) ON CONFLICT(day, event) DO UPDATE SET n = n + 1", day, event);
  }
  report(since) {
    return this.sql.exec("SELECT day, event, n FROM hits WHERE day >= ? ORDER BY day", since).toArray();
  }
}

// Days are counted in Perth time (UTC+8, no daylight saving) so they line up with the owner's week.
export const today = (d = new Date()) => new Date(d.getTime() + 8 * 3600e3).toISOString().slice(0, 10);
const counter = env => env.COUNTER ? env.COUNTER.get(env.COUNTER.idFromName("all")) : null;

// Bump a counter without slowing the response down. Never throws.
export function count(env, ctx, event) {
  const c = counter(env);
  if (!c || !EVENTS[event]) return;
  const p = c.add(today(), event).catch(e => console.log("count failed: " + e));
  if (ctx && ctx.waitUntil) ctx.waitUntil(p);
}

export async function report(env, days = 14) {
  const c = counter(env);
  if (!c) return null;
  const since = today(new Date(Date.now() - (days - 1) * 864e5));
  return c.report(since);
}
