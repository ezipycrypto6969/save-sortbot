// SaveSort service worker: only handles things shared to SaveSort from the Android share menu.
// A shared video is kept for a moment in this phone's cache and opened for a Full check; a shared link opens a light check.
// It caches nothing else, so the site always loads fresh.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "POST" || url.pathname !== "/share-target") return;
  e.respondWith((async () => {
    const form = await e.request.formData();
    const video = form.get("video");
    if (video && video.size) {
      const cache = await caches.open("savesort-share");
      await cache.put("/shared-video", new Response(video, { headers: { "content-type": video.type || "video/mp4", "x-name": encodeURIComponent(video.name || "video.mp4") } }));
      return Response.redirect("/?shared=video#try", 303);
    }
    const text = [form.get("url"), form.get("text"), form.get("title")].filter(Boolean).join(" ");
    return Response.redirect("/?u=" + encodeURIComponent(text.slice(0, 2000)) + "#try", 303);
  })());
});
