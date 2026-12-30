// What a visitor keeps on this device: theme, reading progress, bookmarks, notes, quiz scores, flashcards, lab goals.
// Everything stays in this browser (localStorage). Nothing is sent anywhere.
const B = import.meta.env.BASE_URL.replace(/\/+$/, "");
/** The address of a page of this site, wherever the site is served from. */
export const u = (path: string) => B + path;
/** The current page as a path from the top of the site, e.g. "/qft/tree-level-qed/". */
export const here = () => { const p = location.pathname; const s = B && p.startsWith(B) ? p.slice(B.length) : p; return s.endsWith("/") ? s : `${s.replace(/\/index\.html$/, "")}/`; };

export interface Read { p: number; t: number; done?: boolean; b?: number }
export interface Card { box: number; due: number }
export interface Store {
  read: Record<string, Read>;
  marks: { url: string; title: string; t: number }[];
  notes: Record<string, string>;
  quiz: Record<string, { best: number; of: number; t: number }>;
  cards: Record<string, Card>;
  goals: Record<string, number[]>;
  last?: { url: string; title: string; t: number };
  level?: "simple" | "standard" | "advanced";
  name?: string;
}
const KEY = "qspace.v1";
const empty = (): Store => ({ read: {}, marks: [], notes: {}, quiz: {}, cards: {}, goals: {} });
export function load(): Store {
  try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return empty(); }
}
/** Change the saved data: read it afresh, edit it, write it back. Other parts of the page hear about it through "qspace:saved". */
export function save(edit: (s: Store) => void): Store {
  const s = load(); edit(s);
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage is full or switched off: the page still works, it just forgets */ }
  dispatchEvent(new CustomEvent("qspace:saved"));
  return s;
}
export function replaceAll(raw: string) {
  const s = JSON.parse(raw);
  if (!s || typeof s !== "object" || typeof s.read !== "object") throw new Error("This is not a QSpace progress file.");
  const e = empty() as any, out: any = {};
  for (const k of ["read", "marks", "notes", "quiz", "cards", "goals", "last", "level", "name"]) if (s[k] !== undefined && (e[k] === undefined || Array.isArray(s[k]) === Array.isArray(e[k]))) out[k] = s[k];
  localStorage.setItem(KEY, JSON.stringify({ ...e, ...out }));
  dispatchEvent(new CustomEvent("qspace:saved"));
}
export const wipe = () => { localStorage.removeItem(KEY); dispatchEvent(new CustomEvent("qspace:saved")); };

/** Offer text or bytes as a file to save. */
export function download(name: string, data: BlobPart, type = "text/plain") {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
/** A short message at the foot of the window. */
export function toast(text: string) {
  let t = document.querySelector<HTMLElement>(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = text; t.classList.add("on");
  clearTimeout(+(t.dataset.h || 0)); t.dataset.h = String(setTimeout(() => t!.classList.remove("on"), 2600));
}
export async function copy(text: string, said = "Copied") {
  try { await navigator.clipboard.writeText(text); toast(said); return true; }
  catch { prompt("Copy this:", text); return false; }
}
export const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
