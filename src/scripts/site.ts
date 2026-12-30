// Runs on every page: theme, menu, search, reading progress, bookmarks, notes and keyboard shortcuts.
import { copy, escape, here, load, save, toast, u } from "./store";

// ------------------------------------------------------------------ theme
const root = document.documentElement;
const themeBtn = document.getElementById("theme-btn");
const isDark = () => root.dataset.theme === "dark";
const showTheme = () => { themeBtn?.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode"); themeBtn?.setAttribute("title", isDark() ? "Light mode" : "Dark mode"); };
themeBtn?.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("qspace.theme", root.dataset.theme); } catch { /* not remembered */ }
  showTheme();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => { if (!localStorage.getItem("qspace.theme")) { root.dataset.theme = e.matches ? "dark" : "light"; showTheme(); } });
showTheme();

// ------------------------------------------------------------------ phone menu
const menu = document.getElementById("menu") as HTMLDialogElement | null;
document.getElementById("menu-btn")?.addEventListener("click", () => menu?.showModal());
menu?.addEventListener("click", (e) => { if (e.target === menu || (e.target as HTMLElement).closest("a, .x")) menu.close(); });

// ------------------------------------------------------------------ search
interface Doc { k: string; t: string; s: string; u: string; p: string; h: string; w?: string }
interface Sec { d: number; a: string; h: string; x: string }
const dlg = document.getElementById("search") as HTMLDialogElement | null;
const box = document.getElementById("search-in") as HTMLInputElement | null, out = document.getElementById("search-out"), stat = document.getElementById("search-stat");
let docs: Doc[] | null = null, secs: Sec[] | null = null, asking = false, pick = 0;
const fold = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[‐-―−]/g, "-").replace(/[’']/g, "");
const words = (s: string) => fold(s).split(/[^\p{L}\p{N}+]+/u).filter(Boolean);

async function fetchIndex() {
  if (asking) return; asking = true;
  try {
    docs = await fetch(u("/search.json")).then((r) => r.json()); run();
    secs = await fetch(u("/search-text.json")).then((r) => r.json()); run();
  } catch { asking = false; if (stat) stat.textContent = docs ? "Searching titles only: the full text did not load." : "Search could not load. Check your connection and try again."; }
}
/** How well a query word matches a list of words: 1 exact, less for a beginning, a middle or a one-letter slip. */
function hit(q: string, ws: string[]): number {
  let best = 0;
  for (const w of ws) {
    if (w === q) return 1;
    if (w.startsWith(q)) best = Math.max(best, 0.55 + 0.4 * (q.length / w.length));
    else if (q.length > 3 && w.includes(q)) best = Math.max(best, 0.4);
    else if (q.length > 4 && best < 0.3 && Math.abs(w.length - q.length) < 2 && slip(q, w)) best = 0.3;
  }
  return best;
}
/** True when two words differ by one letter added, dropped, changed or swapped. */
function slip(a: string, b: string) {
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  const x = a.length - i - j, y = b.length - i - j;
  return (x <= 1 && y <= 1) || (x === 2 && y === 2 && a[i] === b[i + 1] && a[i + 1] === b[i]);
}
const cache = new Map<object, Record<string, string[]>>();
const wordsOf = (o: object, f: Record<string, string>) => { let c = cache.get(o); if (!c) { c = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, words(v)])); cache.set(o, c); } return c; };

function find(q: string) {
  const qs = [...new Set(words(q))]; if (!qs.length || !docs) return { hits: [] as { d: Doc; s: number }[], text: [] as { d: Doc; sec: Sec; s: number }[] };
  const whole = fold(q).trim();
  const hits = docs.map((d) => {
    const w = wordsOf(d, { t: d.t, h: d.h, s: `${d.s} ${d.w ?? ""}` });
    let s = 0; for (const x of qs) { const m = Math.max(3 * hit(x, w.t), 1.4 * hit(x, w.h), 1 * hit(x, w.s)); if (m < 0.29) return { d, s: 0 }; s += m; }
    s /= qs.length; const t = fold(d.t); if (t === whole) s += 3; else if (t.startsWith(whole)) s += 1.2; else if (t.includes(whole)) s += 0.6;
    return { d, s: s * (d.k === "chapter" ? 1.08 : 1) };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  const text = !secs || whole.length < 3 ? [] : secs.map((sec) => {
    const w = wordsOf(sec, { h: sec.h, x: sec.x }); let s = 0;
    for (const x of qs) { let n = 0; for (const y of w.x) if (y === x || (x.length > 3 && y.startsWith(x))) n++; const m = 2 * hit(x, w.h) + Math.log1p(n); if (!n && m < 1.6) return { sec, d: docs![sec.d], s: 0 }; s += m; }
    if (qs.length > 1 && fold(sec.x).includes(whole)) s += 3;
    return { sec, d: docs![sec.d], s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 12);
  return { hits, text };
}
const mark = (s: string, qs: string[]) => { let h = escape(s); for (const q of qs) if (q.length > 1) h = h.replace(new RegExp(`(^|[^\\p{L}&])(${q.replace(/[^\p{L}\p{N}]/gu, "\\$&")}[\\p{L}]*)`, "giu"), "$1\u0001$2\u0002"); return h.replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>"); };
const around = (x: string, qs: string[]) => { const f = x.toLowerCase(); let at = -1; for (const q of qs) { at = f.indexOf(q); if (at >= 0) break; } const a = Math.max(0, at - 60); return (a ? "…" : "") + x.slice(a, a + 170).replace(/^\S*\s/, a ? "" : "$&") + (a + 170 < x.length ? "…" : ""); };
const NAMES: Record<string, string> = { chapter: "Chapter", lab: "Lab", term: "Meaning", page: "Page", formula: "Formula" };

function run() {
  if (!box || !out || !stat) return;
  const q = box.value.trim(), qs = words(q);
  if (!q) { stat.textContent = "Try: tunnelling, entropy, band gap, Bell"; const last = load().marks.slice(-5).reverse(); out.innerHTML = last.length ? `<h6>Your bookmarks</h6>${last.map((m) => `<a href="${u(m.url)}"><b>${escape(m.title)}</b></a>`).join("")}` : ""; pick = 0; return; }
  if (!docs) { stat.textContent = "Loading the index…"; return; }
  const { hits, text } = find(q), top = hits.slice(0, 14);
  out.innerHTML = top.map(({ d }) => `<a href="${u(d.u)}"><span class="k k-${d.k}">${NAMES[d.k] ?? d.k}</span><b>${mark(d.t, qs)}</b><small>${d.p ? `${escape(d.p)} · ` : ""}${mark(d.s, qs)}</small></a>`).join("")
    + (text.length ? `<h6>In the text</h6>${text.map(({ d, sec }) => `<a href="${u(d.u)}${sec.a ? `#${sec.a}` : ""}"><b>${escape(d.t)}${sec.h ? ` › ${mark(sec.h, qs)}` : ""}</b><small>${mark(around(sec.x, qs), qs)}</small></a>`).join("")}` : "");
  const n = hits.length + text.length; stat.textContent = n ? `${hits.length} ${hits.length === 1 ? "match" : "matches"} by name${secs ? "" : " · loading the full text…"}` : secs ? `Nothing found for “${q}”. Try a shorter word.` : "Looking in the full text…";
  pick = 0; choose(0);
}
const rows = () => [...(out?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
function choose(i: number) { const r = rows(); if (!r.length) return; pick = (i + r.length) % r.length; r.forEach((a, k) => a.classList.toggle("on", k === pick)); r[pick].scrollIntoView({ block: "nearest" }); }
function openSearch() { if (!dlg || dlg.open) return; menu?.close(); dlg.showModal(); box?.select(); run(); fetchIndex(); }
document.querySelectorAll("[data-search]").forEach((b) => b.addEventListener("click", openSearch));
let wait = 0; box?.addEventListener("input", () => { clearTimeout(wait); wait = window.setTimeout(run, 60); });
dlg?.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); choose(pick + 1); } else if (e.key === "ArrowUp") { e.preventDefault(); choose(pick - 1); }
  else if (e.key === "Enter") { clearTimeout(wait); run(); const a = rows()[pick]; if (a) { e.preventDefault(); a.click(); } }
});
dlg?.addEventListener("click", (e) => { if (e.target === dlg || (e.target as HTMLElement).closest("a, .x")) dlg.close(); });
addEventListener("keydown", (e) => {
  const t = e.target as HTMLElement, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable;
  if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing && !e.ctrlKey && !e.altKey)) { e.preventDefault(); openSearch(); }
});

// ------------------------------------------------------------------ chapters: progress, bookmarks, notes, levels
const page = document.querySelector<HTMLElement>("main[data-chapter]");
if (page) {
  const url = here(), title = page.dataset.title!, art = page.querySelector<HTMLElement>("article.prose")!;
  const markBtn = document.getElementById("b-mark"), doneBtn = document.getElementById("b-done"), note = document.getElementById("note") as HTMLTextAreaElement | null;
  const show = () => {
    const s = load(), m = s.marks.some((x) => x.url === url), d = !!s.read[url]?.done;
    markBtn?.setAttribute("aria-pressed", String(m)); if (markBtn) markBtn.querySelector("span")!.textContent = m ? "Bookmarked" : "Bookmark";
    doneBtn?.setAttribute("aria-pressed", String(d)); if (doneBtn) doneBtn.querySelector("span")!.textContent = d ? "Read" : "Mark as read";
  };
  markBtn?.addEventListener("click", () => { save((s) => { const i = s.marks.findIndex((x) => x.url === url); if (i >= 0) s.marks.splice(i, 1); else s.marks.push({ url, title, t: Date.now() }); }); show(); });
  doneBtn?.addEventListener("click", () => { save((s) => { const r = (s.read[url] ??= { p: 0, t: 0 }); r.done = !r.done; r.t = Date.now(); if (r.done) r.p = 100; }); show(); });
  document.getElementById("b-print")?.addEventListener("click", () => print());
  document.getElementById("b-share")?.addEventListener("click", async () => {
    const link = location.origin + u(url);
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: `${title} · QSpace`, url: link }); } catch { /* closed */ } } else copy(link, "Link copied");
  });
  // how much of the text the reader has had in front of them: twenty strips, each ticked after a second in view
  let bits = load().read[url]?.b ?? 0; const N = 20;
  setInterval(() => {
    if (document.hidden || art.offsetParent === null) return;
    const r = art.getBoundingClientRect(), h = r.height / N; let now = bits;
    for (let i = 0; i < N; i++) { const mid = r.top + (i + 0.5) * h; if (mid > 60 && mid < innerHeight) now |= 1 << i; }
    if (now === bits) return;
    bits = now; let n = 0; for (let i = 0; i < N; i++) n += (bits >> i) & 1;
    save((s) => { const o = (s.read[url] ??= { p: 0, t: 0 }); o.b = bits; o.p = Math.max(o.p, Math.round((100 * n) / N)); o.t = Date.now(); if (n >= N - 1) o.done = true; }); show();
  }, 1000);
  save((s) => { s.last = { url, title, t: Date.now() }; });
  if (note) {
    note.value = load().notes[url] ?? ""; let h = 0;
    const grow = () => { note.style.height = "auto"; note.style.height = `${Math.max(96, note.scrollHeight + 2)}px`; }; if (note.value) { (note.closest("details") as HTMLDetailsElement).open = true; grow(); }
    note.addEventListener("input", () => { grow(); clearTimeout(h); h = window.setTimeout(() => { save((s) => { const v = note.value.trim(); if (v) s.notes[url] = note.value; else delete s.notes[url]; }); document.getElementById("note-said")!.textContent = "Saved on this device"; }, 400); });
  }
  const lv = document.getElementById("level");
  const setLevel = (v: string) => { page.dataset.level = v; lv?.querySelectorAll<HTMLButtonElement>("button").forEach((b) => { b.classList.toggle("on", b.dataset.v === v); b.setAttribute("aria-pressed", String(b.dataset.v === v)); }); };
  lv?.addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-v]"); if (!b) return; setLevel(b.dataset.v!); save((s) => { s.level = b.dataset.v as "simple"; }); dispatchEvent(new Event("resize")); });
  setLevel(location.hash.length > 1 ? "standard" : load().level ?? "standard");
  show();
}

// ------------------------------------------------------------------ ticks and bars wherever chapters are listed
function ticks() {
  const s = load();
  document.querySelectorAll<HTMLElement>("[data-ch]").forEach((e) => { const r = s.read[e.dataset.ch!]; e.classList.toggle("read", !!r?.done); e.classList.toggle("begun", !!r && !r.done && r.p > 5); });
  document.querySelectorAll<HTMLElement>("[data-chs]").forEach((e) => {
    const all = e.dataset.chs!.split(" "), n = all.filter((x) => s.read[x]?.done).length;
    e.hidden = !n; e.innerHTML = `<i style="width:${(100 * n) / all.length}%"></i><span>${n} of ${all.length} read</span>`;
  });
  const c = document.getElementById("continue");
  if (c && s.last) { c.hidden = false; const p = s.read[s.last.url]; c.innerHTML = `<small>Continue where you stopped</small><b>${escape(s.last.title)}</b><span>${p?.done ? "Finished" : `${p?.p ?? 0}% read`} →</span>`; (c as HTMLAnchorElement).href = u(s.last.url); }
}
ticks(); addEventListener("qspace:saved", ticks);

// ------------------------------------------------------------------ offline copy
if ("serviceWorker" in navigator && import.meta.env.PROD) addEventListener("load", () => { navigator.serviceWorker.register(u("/sw.js"), { scope: u("/") }).catch(() => { /* the site works without it */ }); });
export { toast };
