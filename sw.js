// Keeps a copy of the pages a visitor has opened, so they work without a connection.
// Pages always come from the network when there is one; files under _astro/ never change, so they come from the copy.
// "ed00b3737a09" is replaced at build time, which makes the browser notice a new version of the site.
const BUILD = "ed00b3737a09", PAGES = "qspace-pages", FILES = "qspace-files", META = "qspace-meta";
const ROOT = new URL("./", self.location).pathname, at = (p) => new URL(p, self.location).href;

self.addEventListener("install", (e) => { e.waitUntil(caches.open(PAGES).then((c) => c.addAll([at("./"), at("offline/")])).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); tidy(); });

const list = () => fetch(at("offline.json"), { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
/** After an update: drop files the new site no longer uses. If the whole site was saved, bring the saved copy up to date. */
async function tidy() {
  try {
    const meta = await caches.open(META), all = await meta.match(at("all")), all2 = all && !(self.navigator.connection && self.navigator.connection.saveData);
    const l = await list(), keep = new Set(l.map(at)), files = await caches.open(FILES), pages = await caches.open(PAGES);
    if (all2) await saveAll(l, () => {});
    else for (const q of await pages.keys()) if (q.url !== at("./") && q.url !== at("offline/")) await pages.delete(q);
    for (const q of await files.keys()) if (!keep.has(q.url)) await files.delete(q);
  } catch { /* offline just now: next time */ }
}
const isPage = (u) => u.endsWith("/") || u.endsWith(".html");
async function saveAll(l, tell) {
  const files = await caches.open(FILES), pages = await caches.open(PAGES); let n = 0, failed = 0; const queue = l.slice();
  const work = async () => { for (let u; (u = queue.shift()) !== undefined; ) { const url = at(u), c = isPage(url) || /\.json$/.test(url) ? pages : files; try { if (c === pages || !(await c.match(url))) { const r = await fetch(url, { cache: c === pages ? "no-cache" : "default" }); if (!r.ok) throw new Error(r.status); await c.put(url, r); } } catch { failed++; } n++; if (n % 10 === 0 || n === l.length) tell(n, l.length, failed); } };
  await Promise.all([work(), work(), work(), work()]);
  if (!failed) (await caches.open(META)).put(at("all"), new Response(BUILD));
  return failed;
}
self.addEventListener("message", (e) => {
  const port = e.ports[0]; if (!port) return;
  if (e.data === "save-all") e.waitUntil(list().then((l) => saveAll(l, (n, of, failed) => port.postMessage({ n, of, failed }))).then((failed) => port.postMessage({ done: true, failed })).catch((x) => port.postMessage({ done: true, error: String(x) })));
  if (e.data === "forget") e.waitUntil(Promise.all([PAGES, FILES, META].map((k) => caches.delete(k))).then(() => port.postMessage({ done: true })));
  if (e.data === "state") e.waitUntil(caches.open(META).then((c) => c.match(at("all"))).then((r) => port.postMessage({ all: !!r })));
});

self.addEventListener("fetch", (e) => {
  const q = e.request, url = new URL(q.url);
  if (q.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(ROOT)) return;
  url.hash = ""; url.search = ""; const key = url.href, rest = url.pathname.slice(ROOT.length);
  if (rest.startsWith("_astro/")) { e.respondWith(caches.open(FILES).then(async (c) => (await c.match(key)) || fetch(q).then((r) => { if (r.ok) c.put(key, r.clone()); return r; }))); return; }
  if (q.mode === "navigate" || rest.endsWith(".json")) {
    e.respondWith(fetch(q).then((r) => { if (r.ok && !rest.startsWith("offline.json")) { const k = r.clone(); caches.open(PAGES).then((c) => c.put(key, k)); } return r; })
      .catch(async () => { const c = await caches.open(PAGES); return (await c.match(key)) || (await c.match(key + "/")) || (q.mode === "navigate" ? (await c.match(at("offline/"))) : undefined) || Response.error(); }));
    return;
  }
  e.respondWith(fetch(q).then((r) => { if (r.ok && r.type === "basic" && !rest.startsWith("og/")) { const k = r.clone(); caches.open(FILES).then((c) => c.put(key, k)); } return r; }).catch(async () => (await caches.match(key)) || Response.error()));
});
