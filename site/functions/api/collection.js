// GET  /api/collection?c=TOKEN            → { items }
// POST /api/collection { c: TOKEN|"new", action: "add"|"remove"|"clear", item?, id? }
import { json, allowed } from "../_lib.js";
import { newToken, checkToken, box, cleanItem } from "../_collection.js";

export async function onCollection({ request, env }) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (!await allowed(env.LINK_LIMIT, "col:" + ip)) return json({ error: "Slow down a little and try again." }, 429);
  if (!env.COLLECTION) return json({ error: "Collections aren't switched on." }, 503);
  if (request.method === "GET") {
    const id = await checkToken(env, new URL(request.url).searchParams.get("c"));
    if (!id) return json({ error: "That collection link isn't valid." }, 404);
    return json({ items: await box(env, id).list() });
  }
  let b; try { b = await request.json(); } catch { return json({ error: "Bad request" }, 400); }
  let token = b.c, id;
  if (token === "new" && b.action === "add") { token = await newToken(env); id = await checkToken(env, token); }
  else id = await checkToken(env, token);
  if (!id) return json({ error: "That collection link isn't valid." }, 404);
  const c = box(env, id);
  if (b.action === "add") return json({ c: token, item: await c.add(cleanItem({ ...(b.item || {}), via: "web" })) });
  if (b.action === "remove") { await c.remove(String(b.id || "")); return json({ ok: true }); }
  if (b.action === "clear") { await c.clear(); return json({ ok: true }); }
  return json({ error: "Unknown action" }, 400);
}
