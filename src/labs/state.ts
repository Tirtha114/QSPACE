// Reads and moves the controls of any lab through its page elements, so that tours, challenges, the notebook and
// shared links work for every lab without the lab knowing about them.
export type Val = number | string | boolean;
export interface Knob { key: string; kind: "range" | "select" | "check" | "seg"; el: HTMLElement; get(): Val; set(v: Val): boolean }
export interface Reading { key: string; text: string; value: number }

/** The option with this text, or the only one that begins with it. */
const pick = <T,>(all: T[], text: (x: T) => string, v: Val): T | undefined => { const w = String(v), b = all.filter((x) => text(x).startsWith(w)); return all.find((x) => text(x) === w) ?? (w && b.length === 1 ? b[0] : undefined); };
const clean = (s: string) => s.replace(/\s+/g, " ").replace(/[:：]\s*$/, "").trim();
const shown = (e: HTMLElement) => e.offsetParent !== null || getComputedStyle(e).position === "fixed";
const own = (e: Element) => { const c = e.cloneNode(true) as Element; c.querySelectorAll("b, .katex-mathml").forEach((x) => { if (x.tagName === "B" && e.classList.contains("ctl-l")) x.remove(); else if (x.classList.contains("katex-mathml")) x.remove(); }); return clean(c.textContent || ""); };

/** The controls a visitor can see now, in page order. Equal names get " (2)", " (3)" and so on. */
export function knobs(root: HTMLElement): Knob[] {
  const out: Knob[] = [], used = new Map<string, number>();
  const name = (k: string) => { const n = (used.get(k) ?? 0) + 1; used.set(k, n); return n > 1 ? `${k} (${n})` : k; };
  const segment = (box: HTMLElement, label: string) => {
    const btns = () => [...box.querySelectorAll<HTMLButtonElement>("button")], cur = () => { const b = btns().find((x) => x.classList.contains("on")); return b ? clean(b.textContent || "") : ""; };
    out.push({ key: name(label), kind: "seg", el: box, get: cur, set: (v) => { const b = pick(btns(), (x) => clean(x.textContent || ""), v); if (!b || b.disabled) return false; if (!b.classList.contains("on")) b.click(); return true; } });
  };
  for (const e of root.querySelectorAll<HTMLElement>(".ctl, .ctrl h6, .ctrl label")) {
    if (!shown(e)) continue;
    if (e.tagName === "H6") { const s = e.nextElementSibling as HTMLElement | null; if (s?.matches(".seg, .chipset")) segment(s, own(e)); continue; }
    const range = e.querySelector<HTMLInputElement>('input[type="range"]'), sel = e.querySelector("select"), box = e.querySelector<HTMLInputElement>('input[type="checkbox"]'), sg = e.querySelector<HTMLElement>(".seg, .chipset"), lab = e.querySelector(".ctl-l");
    const fire = (i: HTMLElement) => { i.dispatchEvent(new Event("input", { bubbles: true })); i.dispatchEvent(new Event("change", { bubbles: true })); };
    if (box) out.push({ key: name(own(e)), kind: "check", el: e, get: () => box.checked, set: (v) => { if (box.checked !== !!v) { box.checked = !!v; fire(box); } return true; } });
    else if (range) out.push({ key: name(lab ? own(lab) : own(e)), kind: "range", el: e, get: () => +range.value, set: (v) => { if (typeof v !== "number") return false; if (Math.abs(+range.value - v) > 1e-12) { range.value = String(v); fire(range); } return Math.abs(+range.value - v) <= (+range.step || 1e-9) * 0.51 + 1e-12; } });
    else if (sel) out.push({ key: name(lab ? own(lab) : own(e)), kind: "select", el: e, get: () => sel.value, set: (v) => { const o = pick([...sel.options], (x) => x.value, v); if (!o) return false; if (sel.value !== o.value) { sel.value = o.value; fire(sel); } return true; } });
    else if (sg) segment(sg, lab ? own(lab) : "");
  }
  return out;
}
/** A control by its name: the whole name, or an unmistakable beginning of it. */
export function knob(root: HTMLElement, key: string): Knob | undefined {
  const all = knobs(root), k = key.toLowerCase();
  return all.find((x) => x.key.toLowerCase() === k) ?? all.find((x) => x.key.toLowerCase().startsWith(k));
}
const SUP: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "" };
/** The first number in a readout: "−3.2 × 10⁻⁵ eV" → −3.2e−5. NaN when there is none. */
export function num(text: string): number {
  const t = text.replace(/[−–]/g, "-").replace(/(\d)[,\u202f\u2009 ](?=\d{3}(\D|$))/g, "$1");
  const m = t.match(/([+-]?\s?\d*\.?\d+(?:e[+-]?\d+)?)(?:\s*[×x·]\s*10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|\^?-?\d+))?/i);
  if (!m) { if (/∞|infinit/i.test(t)) return Infinity; const p = t.match(/10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/); return p ? 10 ** +[...p[1]].map((c) => SUP[c]).join("") : NaN; }
  const e = m[2] ? +[...m[2].replace("^", "")].map((c) => SUP[c] ?? c).join("") : 0;
  // "10⁻⁹" alone: the 10 was read as the number
  const alone = !m[2] && m[1].trim() === "10" ? t.slice(m.index! + m[0].length).match(/^([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/) : null;
  return alone ? 10 ** +[...alone[1]].map((c) => SUP[c]).join("") : +m[1].replace(/\s/g, "") * 10 ** e;
}
/** The readouts a visitor can see now. */
export function readings(root: HTMLElement): Reading[] {
  const used = new Map<string, number>();
  return [...root.querySelectorAll<HTMLElement>(".stat")].filter(shown).map((e) => {
    let key = own(e.querySelector("b")!); const n = (used.get(key) ?? 0) + 1; used.set(key, n); if (n > 1) key = `${key} (${n})`;
    const text = own(e.querySelector("span")!); return { key, text, value: num(text) };
  });
}
export function reading(root: HTMLElement, key: string): Reading | undefined { const all = readings(root), k = key.toLowerCase(); return all.find((x) => x.key.toLowerCase() === k) ?? all.find((x) => x.key.toLowerCase().startsWith(k)); }

export const tabsOf = (root: HTMLElement) => [...root.querySelectorAll<HTMLButtonElement>(".lab-tabs button")];
export const openTab = (root: HTMLElement) => Math.max(0, tabsOf(root).findIndex((b) => b.classList.contains("on")));
export function goTab(root: HTMLElement, which: number | string): boolean {
  const t = tabsOf(root), b = typeof which === "number" ? t[which] : t.find((x) => clean(x.textContent || "").toLowerCase().startsWith(which.toLowerCase()));
  if (!b) return false; if (!b.classList.contains("on")) b.click(); return true;
}
/** Everything needed to set a lab up again: the open tab and the visible controls. */
export interface Setup { t: number; k: [string, Val][] }
export const setup = (root: HTMLElement): Setup => ({ t: openTab(root), k: knobs(root).map((x) => [x.key, x.get()]) });
/** Put a lab into a given state. Moving one control may replace others, so it goes over the list again until nothing changes. */
export function restore(root: HTMLElement, s: Setup) {
  goTab(root, s.t);
  for (let pass = 0; pass < 3; pass++) { let moved = false; for (const [k, v] of s.k) { const c = knob(root, k); if (c && c.get() !== v) { c.set(v); moved = true; } } if (!moved) return; }
}
const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const un64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));
/** A setup as text for a link. Only the controls that were moved are written, which keeps the link short. */
export const pack = (s: Setup, base?: Setup) => { const was = new Map(base && base.t === s.t ? base.k : []); return b64(JSON.stringify([s.t, ...s.k.filter(([k, v]) => was.get(k) !== v)])); };
export function unpack(code: string): Setup | null {
  try { const [t, ...k] = JSON.parse(un64(code)); if (typeof t !== "number") return null; return { t, k: k.filter((x: unknown) => Array.isArray(x) && x.length === 2 && typeof x[0] === "string" && ["number", "string", "boolean"].includes(typeof x[1])).slice(0, 60) }; } catch { return null; }
}
