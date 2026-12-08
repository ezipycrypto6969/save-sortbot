// Sorty collections: a private list of the reels someone sent to Sorty (by Instagram DM or the website box).
// Opened with a secret link savesortai.com/?c=TOKEN. No usernames or Instagram IDs are stored: an Instagram sender's
// token is derived from their ID with our secret key, so the same person always lands in the same collection.
// Each collection is its own SQLite Durable Object. Max 500 reels; oldest drop off.
import { DurableObject } from "cloudflare:workers";
import { hmac } from "./_lib.js";

export class Collection extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS items (id TEXT PRIMARY KEY, at INTEGER NOT NULL, data TEXT NOT NULL)");
  }
  add(item) {
    this.sql.exec("INSERT OR REPLACE INTO items (id, at, data) VALUES (?, ?, ?)", item.id, item.at, JSON.stringify(item));
    this.sql.exec("DELETE FROM items WHERE id NOT IN (SELECT id FROM items ORDER BY at DESC LIMIT 500)");
    return item;
  }
  list() { return this.sql.exec("SELECT data FROM items ORDER BY at DESC").toArray().map(r => JSON.parse(r.data)); }
  get(id) { const r = this.sql.exec("SELECT data FROM items WHERE id = ?", id).toArray()[0]; return r ? JSON.parse(r.data) : null; }
  remove(id) { this.sql.exec("DELETE FROM items WHERE id = ?", id); }
  async clear() { await this.ctx.storage.deleteAll(); }
}

const b64url = s => s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const sig = async (env, id) => b64url((await hmac(env.TOKEN_SECRET, "collection:" + id)).replace(/[^A-Za-z0-9+/]/g, "")).slice(0, 12);

// A token is ID.SIGNATURE, so only tokens we issued open a collection.
export async function newToken(env, seed) {
  const id = seed ? b64url((await hmac(env.TOKEN_SECRET, "seed:" + seed)).replace(/[^A-Za-z0-9+/]/g, "")).slice(0, 14)
    : [...crypto.getRandomValues(new Uint8Array(10))].map(b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("").slice(0, 14);
  return `${id}.${await sig(env, id)}`;
}
export async function checkToken(env, token) {
  const m = String(token || "").match(/^([A-Za-z0-9_-]{8,20})\.([A-Za-z0-9_-]{12})$/);
  if (!m || !env.TOKEN_SECRET) return null;
  return (await sig(env, m[1])) === m[2] ? m[1] : null;
}
export const box = (env, id) => env.COLLECTION ? env.COLLECTION.get(env.COLLECTION.idFromName(id)) : null;

// Keep only the fields we show, trimmed.
export function cleanItem(x) {
  const t = (v, n) => String(v || "").slice(0, n);
  return {
    id: /^[a-z0-9]{6,16}$/.test(x.id || "") ? x.id : [...crypto.getRandomValues(new Uint8Array(8))].map(b => (b % 36).toString(36)).join(""),
    at: Number(x.at) || Date.now(),
    via: ["dm", "web"].includes(x.via) ? x.via : "web",
    platform: ["instagram", "tiktok", "youtube", "caption", "video"].includes(x.platform) ? x.platform : "caption",
    url: /^https:\/\/(www\.)?(instagram\.com|tiktok\.com|youtube\.com|youtu\.be)\//.test(x.url || "") ? t(x.url, 300) : "",
    title: t(x.title, 80), topic: t(x.topic, 40),
    verdict: ["worth_doing", "needs_video", "be_careful"].includes(x.verdict) ? x.verdict : "needs_video",
    locked: !!x.locked, move: t(x.move, 160), why: t(x.why, 200), hidden: t(x.hidden, 260), caption: t(x.caption, 1500),
    ...(x.full && typeof x.full === "object" && JSON.stringify(x.full).length < 12000 ? { full: x.full } : {}),
  };
}
