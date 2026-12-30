// QSpace lab kit: small, dependency-free building blocks for in-browser labs.
// Controls (sliders, segmented buttons, selects, toggles), result cards, KaTeX, and an SVG plot.
import katex from "katex";

export const C = {
  cyan: "#1f6fa8", violet: "#7a4fb0", pink: "#d1495b", green: "#2a8f66", amber: "#d98e2b", red: "#c0392b",
  muted: "#7d838c", text: "#1b1f24", ink2: "#4a5059", line: "#e6e2d8", paper: "#fbfaf6", grey: "#c9c3b4",
};

// ------------------------------------------------------------------ dark-screen colours
/**
 * Charts and 3D views are dark instrument screens, while labs name their colours for paper. The named palette has its own
 * steps for the screen, chosen so that every pair stays apart for colour-blind readers too (worst pair 9.6 ΔE; 8 is the
 * target). Anything else keeps its hue: greys swap light for dark, and colours too dark to glow are lifted.
 */
const SCREEN: Record<string, string> = {
  [C.cyan]: "#338fc7", [C.violet]: "#8a5ee0", [C.pink]: "#e8455c", [C.green]: "#35b689", [C.amber]: "#d9922a", [C.red]: "#f0603f",
  [C.muted]: "#8e9aa3", [C.text]: "#eef3f6", [C.ink2]: "#b6c1c9", [C.line]: "#24303a", [C.paper]: "#0f171d", [C.grey]: "#5a6670", "#ffffff": "#0f171d", "#fff": "#0f171d",
};
const seen = new Map<string, string>();
const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), gam = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
/** The colour to use on a dark screen for a colour chosen for paper. */
export function scr(css: string): string {
  const k = css.toLowerCase(), hit = SCREEN[k] ?? seen.get(k);
  if (hit) return hit;
  let r = 0, g = 0, b = 0, a = 1;
  const hex = k.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/), fn = k.match(/^(rgba?|hsla?)\(([^)]+)\)$/);
  if (hex) { const h = hex[1].length === 3 ? hex[1].replace(/./g, "$&$&") : hex[1]; [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); }
  else if (fn) {
    const v = fn[2].split(/[\s,/]+/).filter(Boolean).map((x) => parseFloat(x)); a = v[3] ?? 1;
    if (fn[1][0] === "r") [r, g, b] = v.map((x) => x / 255);
    else { const [H, S, L] = [v[0], v[1] / 100, v[2] / 100], f = (n: number) => { const q = (n + H / 30) % 12; return L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(q - 3, 9 - q, 1)); }; [r, g, b] = [f(0), f(8), f(4)]; }
  } else return css;                       // "none", "transparent", url(#…)
  const named = SCREEN["#" + [r, g, b].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")];
  let out: string;
  if (named) { const n = parseInt(named.slice(1), 16); out = `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${+Math.min(1, a < 1 ? a * 1.5 : 1).toFixed(3)})`; }
  else {
    const [R, G, B] = [lin(r), lin(g), lin(b)];
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B), m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B), q = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    let L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * q, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * q, D = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * q;
    const ch = Math.hypot(A, D);
    if (ch < 0.035) L = 0.2 + 0.78 * (1 - L) ** 0.72;                                        // greys: ink ↔ paper
    else if (L > 0.86) { L = 0.3; A *= 1.3; D *= 1.3; }                                       // pale tints become deep ones
    else L = Math.max(0.6, L);                                                               // too dark to glow
    const back = () => { const u = (L + 0.3963377774 * A + 0.2158037573 * D) ** 3, v = (L - 0.1055613458 * A - 0.0638541728 * D) ** 3, w = (L - 0.0894841775 * A - 1.291485548 * D) ** 3; return [4.0767416621 * u - 3.3077115913 * v + 0.2309699292 * w, -1.2684380046 * u + 2.6097574011 * v - 0.3413193965 * w, -0.0041960863 * u - 0.7034186147 * v + 1.707614701 * w]; };
    let o = back(); for (let i = 0; i < 12 && o.some((v) => v < -0.002 || v > 1.002); i++) { A *= 0.92; D *= 0.92; o = back(); }
    out = `rgba(${o.map((v) => Math.round(255 * gam(Math.max(0, Math.min(1, v))))).join(",")},${+(a < 1 ? Math.min(1, a * 1.5) : 1).toFixed(3)})`;
  }
  seen.set(k, out);
  return out;
}

// ------------------------------------------------------------------ DOM
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", parent?: HTMLElement, html?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  parent?.appendChild(e);
  return e;
}

/** Tabs across the top of a lab. Returns one panel per label; `onShow(i)` fires when a tab opens. */
export function tabs(root: HTMLElement, labels: string[], onShow?: (i: number) => void): HTMLElement[] {
  if (labels.length < 2) return [el("div", "lab-panel on", root)];
  const bar = el("div", "lab-tabs", root); bar.setAttribute("role", "tablist");
  const panels = labels.map(() => { const p = el("div", "lab-panel", root); p.setAttribute("role", "tabpanel"); return p; });
  labels.forEach((label, i) => {
    const b = el("button", i ? "" : "on", bar, label); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(!i)); b.tabIndex = i ? -1 : 0;
    b.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const t = bar.children[(i + d + labels.length) % labels.length] as HTMLElement; t.focus(); t.click(); });
    b.addEventListener("click", () => {
      bar.querySelectorAll("button").forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-selected", String(j === i)); x.tabIndex = j === i ? 0 : -1; });
      panels.forEach((p, j) => p.classList.toggle("on", j === i));
      onShow?.(i);
    });
  });
  panels[0].classList.add("on");
  return panels;
}

/** A responsive row of controls. */
export const controls = (parent: HTMLElement) => el("div", "ctl-row", parent);

/** Two or more columns, e.g. cols(p, [1.3, 1]). */
export function cols(parent: HTMLElement, ratios: number[] = [1, 1], keep = false): HTMLElement[] {
  const g = el("div", keep ? "ctl-cols keep" : "ctl-cols", parent);
  g.style.gridTemplateColumns = ratios.map((r) => `minmax(0, ${r}fr)`).join(" ");
  return ratios.map(() => el("div", "", g));
}

export interface Ctl<T> { get: () => T; set: (v: T, fire?: boolean) => void; el: HTMLElement }

export function slider(parent: HTMLElement, label: string, min: number, max: number, step: number, value: number,
  onInput: (v: number) => void, fmt: (v: number) => string = (v) => String(+v.toFixed(4)), lazy = false): Ctl<number> {
  const w = el("label", "ctl", parent);
  const top = el("span", "ctl-l", w);
  top.innerHTML = `${label}<b></b>`;
  const out = top.querySelector("b")!;
  const inp = el("input", "", w) as HTMLInputElement;
  Object.assign(inp, { type: "range", min: String(min), max: String(max), step: String(step), value: String(value) });
  const show = () => (out.textContent = fmt(+inp.value));
  // lazy sliders recompute only when released (for heavy simulations); the number still follows the thumb
  inp.addEventListener("input", () => { show(); if (!lazy) onInput(+inp.value); });
  if (lazy) inp.addEventListener("change", () => onInput(+inp.value));
  show();
  return { el: w, get: () => +inp.value, set: (v, fire = false) => { inp.value = String(v); show(); if (fire) onInput(v); } };
}

export function seg<T extends string | number>(parent: HTMLElement, label: string, options: (T | [T, string])[], value: T,
  onChange: (v: T) => void): Ctl<T> {
  const w = el("div", "ctl", parent);
  if (label) el("span", "ctl-l", w, label);
  const s = el("div", "seg", w); s.setAttribute("role", "group"); if (label) s.setAttribute("aria-label", label.replace(/<[^>]+>/g, ""));
  let cur = value;
  const opts = options.map((o) => (Array.isArray(o) ? o : ([o, String(o)] as [T, string])));
  const btns = opts.map(([v, l]) => {
    const b = el("button", v === value ? "on" : "", s, l);
    b.type = "button"; b.setAttribute("aria-pressed", String(v === value));
    b.addEventListener("click", () => { set(v, true); });
    return b;
  });
  function set(v: T, fire = false) {
    cur = v;
    btns.forEach((b, i) => { b.classList.toggle("on", opts[i][0] === v); b.setAttribute("aria-pressed", String(opts[i][0] === v)); });
    if (fire) onChange(v);
  }
  return { el: w, get: () => cur, set };
}

export function select(parent: HTMLElement, label: string, options: string[], value: string, onChange: (v: string) => void): Ctl<string> {
  const w = el("label", "ctl", parent);
  el("span", "ctl-l", w, label);
  const s = el("select", "", w);
  for (const o of options) { const op = el("option", "", s, o); op.value = o; if (o === value) op.selected = true; }
  s.addEventListener("change", () => onChange(s.value));
  return { el: w, get: () => s.value, set: (v, fire = false) => { s.value = v; if (fire) onChange(v); } };
}

export function toggle(parent: HTMLElement, label: string, value: boolean, onChange: (v: boolean) => void): Ctl<boolean> {
  const w = el("label", "ctl tg", parent);
  const inp = el("input", "", w) as HTMLInputElement;
  inp.type = "checkbox";
  inp.checked = value;
  el("span", "", w, label);
  inp.addEventListener("change", () => onChange(inp.checked));
  return { el: w, get: () => inp.checked, set: (v, fire = false) => { inp.checked = v; if (fire) onChange(v); } };
}

export function button(parent: HTMLElement, label: string, onClick: () => void, primary = false): HTMLButtonElement {
  const b = el("button", primary ? "lbtn primary" : "lbtn", parent, label);
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

/** Result cards: [label, value, small print]. */
export function stats(target: HTMLElement, items: [string, string, string?][]) {
  target.className = "stats";
  target.innerHTML = items.map(([a, b, c]) => `<div class="stat"><b>${a}</b><span>${b}</span>${c ? `<small>${c}</small>` : ""}</div>`).join("").replace(/#[0-9a-f]{6}\b/gi, scr);
}
export function verdict(target: HTMLElement, kind: "win" | "lose" | "info" | "", html: string) {
  target.className = kind ? `verdict ${kind}` : "";
  target.innerHTML = kind ? html : "";
}
export const note = (parent: HTMLElement, html: string) => el("p", "labnote", parent, html);
export function tex(target: HTMLElement, src: string, display = true) {
  try { katex.render(src, target, { displayMode: display, throwOnError: false }); } catch { target.textContent = src; }
}

// ------------------------------------------------------------------ numbers
export const deg = (d: number) => (d * Math.PI) / 180;
export const fmt = (v: number, d = 3) => (Math.abs(v) < 0.5 * 10 ** -d ? (0).toFixed(d) : v.toFixed(d));
export const sfmt = (v: number, d = 3) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(d);
export const linspace = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));

export type Cx = { re: number; im: number };
export const cx = (re: number, im = 0): Cx => ({ re, im });
export const cpolar = (r: number, th: number): Cx => ({ re: r * Math.cos(th), im: r * Math.sin(th) });
export const cadd = (a: Cx, b: Cx): Cx => ({ re: a.re + b.re, im: a.im + b.im });
export const csub = (a: Cx, b: Cx): Cx => ({ re: a.re - b.re, im: a.im - b.im });
export const cmul = (a: Cx, b: Cx): Cx => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
export const cconj = (a: Cx): Cx => ({ re: a.re, im: -a.im });
export const cabs2 = (a: Cx) => a.re * a.re + a.im * a.im;
export const cabs = (a: Cx) => Math.hypot(a.re, a.im);
export const carg = (a: Cx) => Math.atan2(a.im, a.re);
export const cscale = (a: Cx, s: number): Cx => ({ re: a.re * s, im: a.im * s });
export function cfmt(z: Cx, d = 3) {
  if (Math.abs(z.im) < 5e-4) return sfmt(z.re, d);
  if (Math.abs(z.re) < 5e-4) return `${sfmt(z.im, d)}i`;
  return `${sfmt(z.re, d)}${sfmt(z.im, d)}i`;
}

// ------------------------------------------------------------------ SVG plot
const NS = "http://www.w3.org/2000/svg";
let plotSeq = 0;
function niceStep(span: number, target = 6) {
  const raw = span / target, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
}
type Tick = { v: number; label: string };
export interface PlotOpts {
  w?: number; h?: number; x: [number, number]; y: [number, number]; title?: string; xLabel?: string; yLabel?: string;
  grid?: boolean; xTicks?: Tick[] | number | false; yTicks?: Tick[] | number | false; zero?: boolean;
  margin?: { l: number; r: number; t: number; b: number };
  /** logarithmic axes: give ranges in data units (e.g. [1, 1e27]); ticks fall on powers of ten */
  xLog?: boolean; yLog?: boolean;
}
const sup = (n: number) => String(n).replace(/-/g, "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);
export interface Style { color?: string; width?: number; dash?: string; fill?: string; opacity?: number; size?: number; anchor?: string; weight?: number; italic?: boolean; stroke?: string }

/** One drawn thing: a line, filled shape, arrow, point, set of bars or colour map, in data units. */
export interface Rec { k: "line" | "poly" | "arrow" | "pt" | "bars" | "heat"; x: number[]; y: number[]; color: string; w?: number; dash?: boolean; soft?: boolean; fill?: boolean; label?: string; colors?: string[]; z?: number[][]; map?: (v: number) => [number, number, number]; top?: number }
export class Plot {
  svg: SVGSVGElement; g!: SVGGElement; o: PlotOpts; W: number; H: number; m: { l: number; r: number; t: number; b: number };
  private clipId: string;
  private traces: { x: number[]; y: number[]; color: string }[] = [];
  private marks: { x: number; y: number }[] = [];
  /** What has been drawn since the last `clear`, for the projection table (holo.ts). */
  rec: Rec[] = []; onDraw: (() => void) | null = null;
  private log(r: Rec) { this.rec.push(r); this.onDraw?.(); }
  constructor(parent: HTMLElement, o: PlotOpts) {
    this.o = { grid: true, zero: true, ...o };
    this.W = o.w ?? 640; this.H = o.h ?? 380;
    this.m = o.margin ?? { l: 52, r: 16, t: o.title ? 34 : 14, b: o.xLabel ? 46 : 28 };
    this.clipId = `clip${++plotSeq}`;
    this.svg = document.createElementNS(NS, "svg");
    this.svg.setAttribute("viewBox", `0 0 ${this.W} ${this.H}`);
    this.svg.setAttribute("class", "chart lplot"); this.svg.setAttribute("role", "img");
    this.svg.setAttribute("aria-label", `Chart: ${o.title ?? [o.yLabel, o.xLabel].filter(Boolean).join(" against ")}`);
    parent.appendChild(this.svg); (this.svg as any).plot = this;
    this.clear();
    this.svg.addEventListener("pointermove", (e) => this.probe(e));
    this.svg.addEventListener("pointerdown", (e) => this.probe(e));
    this.svg.addEventListener("pointerleave", () => this.svg.querySelector(".probe")?.remove());
    this.svg.addEventListener("click", (e) => { const k = (e.target as Element).closest?.("[data-save]")?.getAttribute("data-save"); if (k === "csv") this.csv(); else if (k === "png") this.png(); });
  }
  private file(ext: string) { return `qspace ${(this.o.title ?? "chart").replace(/[^\p{L}\p{N}]+/gu, " ").trim().slice(0, 60)}.${ext}`; }
  private give(name: string, b: Blob) { const a = el("a", "", document.body); a.href = URL.createObjectURL(b); a.download = name; a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  /** The numbers behind the curves, one row per point. */
  csv() {
    const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v), rows = [`series,${q(this.o.xLabel ?? "x")},${q(this.o.yLabel ?? "y")}`];
    this.traces.forEach((t, i) => t.x.forEach((x, j) => { if (isFinite(x) && isFinite(t.y[j])) rows.push(`curve ${i + 1},${+x.toPrecision(8)},${+t.y[j].toPrecision(8)}`); }));
    for (const m of this.marks) rows.push(`point,${+m.x.toPrecision(8)},${+m.y.toPrecision(8)}`);
    this.give(this.file("csv"), new Blob(["\ufeff" + rows.join("\n")], { type: "text/csv" }));
  }
  /** The chart as a picture, on its dark screen. */
  png() {
    const c = this.svg.cloneNode(true) as SVGSVGElement; c.querySelectorAll(".saver, .probe").forEach((x) => x.remove()); c.setAttribute("xmlns", NS); c.setAttribute("width", String(this.W * 2)); c.setAttribute("height", String(this.H * 2)); c.setAttribute("style", "font-family:'Segoe UI',system-ui,sans-serif");
    const im = new Image(); im.onload = () => { const v = document.createElement("canvas"); v.width = this.W * 2; v.height = this.H * 2; const g = v.getContext("2d")!; g.fillStyle = "#0e151a"; g.fillRect(0, 0, v.width, v.height); g.drawImage(im, 0, 0, v.width, v.height); g.fillStyle = "#64717b"; g.font = "600 18px sans-serif"; g.textAlign = "right"; g.fillText("QSpace", v.width - 14, v.height - 12); v.toBlob((b) => b && this.give(this.file("png"), b)); };
    im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(c))}`;
  }
  /** The measuring cursor: a hairline, a mark on each trace, and the reading of the trace nearest the pointer. */
  private probe(e: PointerEvent) {
    this.svg.querySelector(".probe")?.remove();
    if (!this.traces.length || e.buttons > 1) return;
    const bx = this.svg.getBoundingClientRect(), mx = ((e.clientX - bx.left) / bx.width) * this.W, my = ((e.clientY - bx.top) / bx.height) * this.H;
    const { l, r, t, b } = this.m;
    if (mx < l || mx > this.W - r || my < t || my > this.H - b) return;
    let best: { px: number; py: number; x: number; y: number; color: string; d: number } | null = null;
    for (const T of this.traces) {
      // points of this trace under the pointer (to within 6 units), and the closest of them
      for (let i = 0; i < T.x.length; i++) {
        const px = this.X(T.x[i]); if (Math.abs(px - mx) > 6 || !isFinite(T.y[i])) continue;
        const py = this.Y(T.y[i]); if (py < t - 1 || py > this.H - b + 1) continue;
        const d = Math.hypot((px - mx) * 0.6, py - my);
        if (!best || d < best.d) best = { px, py, x: T.x[i], y: T.y[i], color: T.color, d };
      }
    }
    if (!best) return;
    const g = this.node("g", { class: "probe", "pointer-events": "none" }, this.svg);
    this.node("line", { x1: best.px, x2: best.px, y1: t, y2: this.H - b, stroke: C.muted, "stroke-width": 1, "stroke-dasharray": "2 3" }, g);
    this.node("line", { x1: l, x2: this.W - r, y1: best.py, y2: best.py, stroke: C.muted, "stroke-width": 1, "stroke-dasharray": "2 3" }, g);
    this.node("circle", { cx: best.px, cy: best.py, r: 9, fill: best.color, opacity: 0.25 }, g);
    this.node("circle", { cx: best.px, cy: best.py, r: 4, fill: best.color, stroke: "#fff", "stroke-width": 1.5 }, g);
    const f = (v: number, span: number) => (v !== 0 && (Math.abs(v) >= 1e5 || Math.abs(v) < 1e-4 * Math.max(1, span)) ? v.toExponential(2) : v.toFixed(Math.max(0, Math.min(5, 3 - Math.floor(Math.log10(Math.max(span, 1e-9)))))));
    const s = `x ${f(best.x, Math.abs(this.o.x[1] - this.o.x[0]))}   y ${f(best.y, Math.abs(this.o.y[1] - this.o.y[0]))}`, w = s.length * 6.7 + 14;
    const tx = Math.max(l + 2, Math.min(this.W - r - w - 2, best.px + 12 + w > this.W - r ? best.px - w - 12 : best.px + 12)), ty = Math.max(t + 2, best.py - 32);
    this.node("rect", { x: tx, y: ty, width: w, height: 21, rx: 5, fill: "#ffffff", stroke: C.grey, "stroke-width": 1, opacity: 0.94 }, g);
    const tt = this.node("text", { x: tx + 7, y: ty + 14.5, "font-size": 11, fill: C.text, style: "font-family:var(--mono);white-space:pre" }, g); tt.textContent = s;
  }
  private lx = (v: number) => (this.o.xLog ? Math.log10(Math.max(v, 1e-300)) : v);
  private ly = (v: number) => (this.o.yLog ? Math.log10(Math.max(v, 1e-300)) : v);
  X = (v: number) => this.m.l + ((this.W - this.m.l - this.m.r) * (this.lx(v) - this.lx(this.o.x[0]))) / (this.lx(this.o.x[1]) - this.lx(this.o.x[0]));
  Y = (v: number) => this.m.t + ((this.H - this.m.t - this.m.b) * (this.ly(this.o.y[1]) - this.ly(v))) / (this.ly(this.o.y[1]) - this.ly(this.o.y[0]));
  /** data → plot coordinates as numbers, clamped far outside to keep SVG paths sane */
  private px = (x: number, y: number) => [Math.max(-1e4, Math.min(1e4, this.X(x))), Math.max(-1e4, Math.min(1e4, this.Y(y)))];

  private node(tag: string, attrs: Record<string, string | number>, parent: Element = this.g) {
    const n = document.createElementNS(NS, tag);
    // colours are named for paper and shown on a dark screen; white lettering sits on coloured marks and stays white
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, (k === "fill" && !(tag === "text" && /^#fff/i.test(String(v)))) || k === "stroke" ? scr(String(v)) : String(v));
    parent.appendChild(n);
    return n;
  }
  setRange(x: [number, number], y: [number, number]) { this.o.x = x; this.o.y = y; }

  /** Wipe everything and redraw the frame, grid, ticks and labels. */
  clear() {
    this.svg.innerHTML = ""; this.traces = []; this.marks = []; this.rec = []; this.onDraw?.();
    const { l, r, t, b } = this.m, W = this.W, H = this.H;
    const defs = this.node("defs", {}, this.svg);
    const cp = this.node("clipPath", { id: this.clipId }, defs);
    this.node("rect", { x: l, y: t, width: W - l - r, height: H - t - b }, cp);
    const axes = this.node("g", {}, this.svg);
    this.node("rect", { x: l, y: t, width: W - l - r, height: H - t - b, fill: C.paper, rx: 6 }, axes);
    const tick = (spec: Tick[] | number | false | undefined, lo: number, hi: number, log = false): Tick[] => {
      if (spec === false) return [];
      if (Array.isArray(spec)) return spec;
      if (log) {
        const a = Math.ceil(Math.log10(lo) - 1e-9), b = Math.floor(Math.log10(hi) + 1e-9), every = Math.max(1, Math.ceil((b - a) / 9));
        const out: Tick[] = [];
        for (let e = a; e <= b; e += every) out.push({ v: 10 ** e, label: e === 0 ? "1" : e === 1 ? "10" : `10${sup(e)}` });
        return out;
      }
      const st = typeof spec === "number" ? spec : niceStep(hi - lo);
      const out: Tick[] = [];
      for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) out.push({ v, label: String(+v.toFixed(6)) });
      return out;
    };
    const xt = tick(this.o.xTicks, this.o.x[0], this.o.x[1], this.o.xLog), yt = tick(this.o.yTicks, this.o.y[0], this.o.y[1], this.o.yLog);
    for (const { v, label } of xt) {
      if (this.o.grid) this.node("line", { x1: this.X(v), x2: this.X(v), y1: t, y2: H - b, stroke: C.line }, axes);
      this.node("text", { x: this.X(v), y: H - b + 16, "text-anchor": "middle", "font-size": 11, fill: C.muted }, axes).textContent = label;
    }
    for (const { v, label } of yt) {
      if (this.o.grid) this.node("line", { x1: l, x2: W - r, y1: this.Y(v), y2: this.Y(v), stroke: C.line }, axes);
      this.node("text", { x: l - 7, y: this.Y(v) + 4, "text-anchor": "end", "font-size": 11, fill: C.muted }, axes).textContent = label;
    }
    if (this.o.zero && !this.o.xLog && !this.o.yLog) {
      if (this.o.x[0] < 0 && this.o.x[1] > 0) this.node("line", { x1: this.X(0), x2: this.X(0), y1: t, y2: H - b, stroke: C.grey, "stroke-width": 1.2 }, axes);
      if (this.o.y[0] < 0 && this.o.y[1] > 0) this.node("line", { x1: l, x2: W - r, y1: this.Y(0), y2: this.Y(0), stroke: C.grey, "stroke-width": 1.2 }, axes);
    }
    // a long title gets smaller type rather than running off the screen
    if (this.o.title) this.node("text", { x: l, y: 20, "font-size": +Math.max(9.5, Math.min(13, (13 * (W - l - 10)) / (6.75 * this.o.title.length))).toFixed(1), "font-weight": 600, fill: C.text }, axes).textContent = this.o.title;
    if (this.o.xLabel) this.node("text", { x: (l + W - r) / 2, y: H - 8, "text-anchor": "middle", "font-size": 12, fill: C.ink2 }, axes).textContent = this.o.xLabel;
    if (this.o.yLabel) {
      const yy = (t + H - b) / 2;
      this.node("text", { x: 14, y: yy, transform: `rotate(-90 14 ${yy})`, "text-anchor": "middle", "font-size": 12, fill: C.ink2 }, axes).textContent = this.o.yLabel;
    }
    // two small keys at the top right: the picture and the numbers
    const sv = this.node("g", { class: "saver" }, this.svg), y0 = Math.max(2, t - 20), h0 = Math.min(16, Math.max(12, t - 3));
    for (const [k, i, tip] of [["png", 1, "Save this chart as a picture"], ["csv", 0, "Save the numbers as a table"]] as [string, number, string][]) {
      const b = this.node("g", { "data-save": k }, sv); this.node("title", {}, b).textContent = tip;
      this.node("rect", { x: W - 40 - i * 37, y: y0, width: 34, height: h0, rx: 4, fill: "#ffffff", stroke: C.grey }, b);
      this.node("text", { x: W - 23 - i * 37, y: y0 + h0 / 2 + 3.4, "text-anchor": "middle", "font-size": 9.5, "font-weight": 600, fill: C.ink2 }, b).textContent = k.toUpperCase();
    }
    this.g = this.node("g", { "clip-path": `url(#${this.clipId})` }, this.svg) as SVGGElement;
    return this;
  }

  line(xs: number[], ys: number[], s: Style = {}) {
    // a non-finite x or y lifts the pen, so one path can hold several separate curves
    let d = "", pen = false;
    for (let i = 0; i < xs.length; i++) {
      if (!isFinite(ys[i]) || !isFinite(xs[i])) { pen = false; continue; }
      const [a, b] = this.px(xs[i], ys[i]);
      d += `${pen ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`;
      pen = true;
    }
    if (s.fill && d) {
      const [x0] = this.px(xs[0], 0), [x1] = this.px(xs[xs.length - 1], 0);
      const base = this.Y(Math.max(this.o.y[0], Math.min(this.o.y[1], 0)));
      this.node("path", { d: `${d}L${x1},${base}L${x0},${base}Z`, fill: s.fill, stroke: "none" });
    }
    const w = s.width ?? 2, faint = (s.opacity ?? 1) < 0.7;
    this.log({ k: "line", x: xs, y: ys, color: s.color ?? C.text, w, dash: !!s.dash, soft: faint, fill: !!s.fill });
    if (!faint && xs.length > 2) this.traces.push({ x: xs, y: ys, color: s.color ?? C.text });
    // the glow of a bright trace on a dark screen: the same path, wide and faint, underneath
    if (!faint && !s.dash && w >= 1.6 && xs.length > 2) this.node("path", { d, fill: "none", stroke: s.color ?? C.text, "stroke-width": w * 2.4 + 2, opacity: 0.17, "stroke-linejoin": "round", "stroke-linecap": "round" });
    if (!faint && !s.dash && w >= 2 && xs.length > 2) this.node("path", { d, fill: "none", stroke: s.color ?? C.text, "stroke-width": w * 4 + 7, opacity: 0.07, "stroke-linejoin": "round", "stroke-linecap": "round" });
    return this.node("path", { d, fill: "none", stroke: s.color ?? C.text, "stroke-width": w, "stroke-dasharray": s.dash ?? "", opacity: s.opacity ?? 1, "stroke-linejoin": "round", "stroke-linecap": "round" });
  }
  /** Closed polygon through data points. */
  poly(xs: number[], ys: number[], s: Style = {}) {
    this.log({ k: "poly", x: xs, y: ys, color: s.fill && s.fill !== "none" ? s.fill : s.color ?? C.text, w: s.fill && s.fill !== "none" ? -1 : 2 });
    const pts = xs.map((x, i) => this.px(x, ys[i]).map((v) => v.toFixed(1)).join(",")).join(" ");
    return this.node("polygon", { points: pts, fill: s.fill ?? "none", stroke: s.color ?? "none", "stroke-width": s.width ?? 1.5, opacity: s.opacity ?? 1 });
  }
  /** Arrow in data coordinates, with an optional label near the tip. */
  arrow(x0: number, y0: number, x1: number, y1: number, s: Style & { label?: string; lx?: number; ly?: number; head?: number } = {}) {
    const [a, b] = this.px(x0, y0), [c, d] = this.px(x1, y1);
    const len = Math.hypot(c - a, d - b);
    if (len < 0.5) return;
    const col = s.color ?? C.text, w = s.width ?? 2.4, hs = s.head ?? 7 + w * 1.6;
    this.log({ k: "arrow", x: [x0, x1], y: [y0, y1], color: col, w, label: s.label, dash: (s.opacity ?? 1) < 0.7 });
    const ux = (c - a) / len, uy = (d - b) / len;
    const bx = c - ux * Math.min(hs, len * 0.6), by = d - uy * Math.min(hs, len * 0.6);
    this.node("line", { x1: a, y1: b, x2: bx, y2: by, stroke: col, "stroke-width": w, "stroke-dasharray": s.dash ?? "", opacity: s.opacity ?? 1, "stroke-linecap": "round" });
    const k = Math.min(hs, len * 0.6) * 0.5;
    this.node("polygon", { points: `${c},${d} ${bx - uy * k},${by + ux * k} ${bx + uy * k},${by - ux * k}`, fill: col, opacity: s.opacity ?? 1 });
    if (s.label) this.text(x1 + (s.lx ?? 0), y1 + (s.ly ?? 0), s.label, { color: col, size: 13, italic: true, weight: 600 });
  }
  point(x: number, y: number, s: Style = {}) {
    const [a, b] = this.px(x, y); this.marks.push({ x, y }); this.log({ k: "pt", x: [x], y: [y], color: s.color ?? C.text, w: s.size ?? 5 });
    return this.node("circle", { cx: a, cy: b, r: s.size ?? 5, fill: s.color ?? C.text, stroke: s.stroke ?? "#fff", "stroke-width": 1.5, opacity: s.opacity ?? 1 });
  }
  text(x: number, y: number, str: string, s: Style = {}) {
    const [a, b] = this.px(x, y);
    const t = this.node("text", { x: a, y: b, "text-anchor": s.anchor ?? "middle", "font-size": s.size ?? 12, fill: s.color ?? C.text, "font-weight": s.weight ?? 400, "font-style": s.italic ? "italic" : "normal", "dominant-baseline": "middle" });
    t.textContent = str;
    return t;
  }
  hline(y: number, s: Style & { label?: string } = {}) {
    this.line([this.o.x[0], this.o.x[1]], [y, y], { color: s.color ?? C.muted, width: s.width ?? 1.4, dash: s.dash ?? "5 4" });
    if (s.label) {
      const right = s.anchor === "end", yy = this.Y(y) - 6;
      const t = this.node("text", { x: right ? this.W - this.m.r - 6 : this.m.l + 6, y: yy, "text-anchor": right ? "end" : "start", "font-size": 11, fill: s.color ?? C.muted });
      t.textContent = s.label;
    }
  }
  vline(x: number, s: Style & { label?: string } = {}) {
    this.line([x, x], [this.o.y[0], this.o.y[1]], { color: s.color ?? C.muted, width: s.width ?? 1.4, dash: s.dash ?? "5 4" });
    if (s.label) {
      const t = this.node("text", { x: this.X(x) + 5, y: this.m.t + 13, "text-anchor": "start", "font-size": 11, fill: s.color ?? C.muted });
      t.textContent = s.label;
    }
  }
  /** Vertical bars centred at xs, `width` in data units. */
  bars(xs: number[], ys: number[], s: Style & { colors?: string[]; barWidth?: number; labels?: string[] } = {}) {
    const bw = s.barWidth ?? 0.7; xs.forEach((x, i) => this.marks.push({ x, y: ys[i] })); this.log({ k: "bars", x: xs, y: ys, color: s.color ?? C.cyan, colors: s.colors, w: bw });
    xs.forEach((x, i) => {
      const [a, top] = this.px(x - bw / 2, Math.max(ys[i], 0)), [c, bot] = this.px(x + bw / 2, Math.min(ys[i], 0));
      this.node("rect", { x: a, y: top, width: Math.max(0, c - a), height: Math.max(0, bot - top), rx: 3, fill: s.colors?.[i] ?? s.color ?? C.cyan, opacity: s.opacity ?? 1 });
      if (s.labels?.[i]) this.text(x, ys[i] + 0.05 * (this.o.y[1] - this.o.y[0]) * (ys[i] >= 0 ? 1 : -1), s.labels[i], { size: 11, color: C.ink2 });
    });
  }
  circle(cx0: number, cy0: number, r: number, s: Style = {}) {
    const xs: number[] = [], ys: number[] = [];
    for (let i = 0; i <= 200; i++) { const t = (2 * Math.PI * i) / 200; xs.push(cx0 + r * Math.cos(t)); ys.push(cy0 + r * Math.sin(t)); }
    return this.line(xs, ys, { color: s.color ?? "#b9b3a5", width: s.width ?? 1.3, dash: s.dash ?? "3 4" });
  }
  /** A colour map drawn as an image: z[i][j] at (xs[j], ys[i]); color(v ∈ [0,1]) → [r,g,b]. */
  heat(xs: number[], ys: number[], z: number[][], color: (v: number) => [number, number, number], zmax?: number) {
    const nx = xs.length, ny = ys.length, cv = document.createElement("canvas");
    cv.width = nx; cv.height = ny;
    const g = cv.getContext("2d")!, img = g.createImageData(nx, ny);
    const mx = zmax ?? Math.max(...z.map((r) => Math.max(...r))) ?? 1; this.log({ k: "heat", x: xs, y: ys, color: "", z, map: color, top: mx || 1 });
    for (let i = 0; i < ny; i++) for (let j = 0; j < nx; j++) {
      const [r, gg, b] = color(Math.max(0, Math.min(1, z[i][j] / (mx || 1))));
      const k = 4 * ((ny - 1 - i) * nx + j);
      img.data[k] = r; img.data[k + 1] = gg; img.data[k + 2] = b; img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const [x0, y1] = this.px(xs[0], ys[ny - 1]), [x1, y0] = this.px(xs[nx - 1], ys[0]);
    this.node("image", { href: cv.toDataURL(), x: x0, y: y1, width: x1 - x0, height: y0 - y1, preserveAspectRatio: "none" });
  }

  legend(items: { label: string; color: string; dash?: string }[], corner: "tr" | "tl" = "tr") {
    const x = corner === "tr" ? this.W - this.m.r - 10 : this.m.l + 10;
    items.forEach((it, i) => {
      const y = this.m.t + 14 + i * 17;
      const x0 = corner === "tr" ? x - 22 : x;
      this.node("line", { x1: x0, x2: x0 + 18, y1: y, y2: y, stroke: it.color, "stroke-width": 3, "stroke-dasharray": it.dash ?? "" }, this.svg);
      this.node("text", { x: corner === "tr" ? x0 - 6 : x0 + 24, y: y + 4, "font-size": 11.5, fill: C.ink2, "text-anchor": corner === "tr" ? "end" : "start" }, this.svg).textContent = it.label;
    });
  }
}

/** Square plot of the plane with equal axes, from −lim to lim. */
export function plane(parent: HTMLElement, lim: number, title?: string, size = 440) {
  // equal margins (l + r = t + b) keep the plot area square, so circles stay circles
  const m = title ? { l: 34, r: 26, t: 34, b: 26 } : { l: 28, r: 12, t: 14, b: 26 };
  const p = new Plot(parent, { w: size, h: size, x: [-lim, lim], y: [-lim, lim], title, margin: m, xTicks: lim <= 2 ? 0.5 : 1, yTicks: lim <= 2 ? 0.5 : 1 });
  p.svg.classList.add("square");
  return p;
}

// ------------------------------------------------------------------ 3D view (canvas, drag to rotate)
export type V3 = [number, number, number];
type Item3 =
  | { k: "pts"; p: V3[]; colors: string[]; size: number }
  | { k: "line"; p: V3[]; color: string; width: number; dash?: number[] }
  | { k: "arrow"; a: V3; b: V3; color: string; width: number; label?: string }
  | { k: "text"; p: V3; s: string; color: string; size: number }
  | { k: "balls"; p: V3[]; colors: string[]; r: number[]; bonds: [number, number][] }
  | { k: "face"; p: V3[]; color: string; opacity: number }
  | { k: "surf"; p: V3[][]; c: string[][] };

/** What gl.ts gives back for a view: the same picture, lit and shaded. */
interface GL3 { build(): void; render(): void; rest(): void; at(p: V3): [number, number] }
let glReady: Promise<typeof import("./gl")> | null = null;
/** three.js arrives only on pages with a 3D view, and only once. */
export const loadGL = () => (glReady ??= import("./gl").then((m) => { m.renderer(); return m; }));

/**
 * A 3D view you can turn: physics axes (z up), a unit sphere, points, curves, arrows, surfaces and labels.
 * It is drawn flat at once, then redrawn with light, glass and metal as soon as WebGL has loaded. Without WebGL the flat drawing stays.
 */
export class View3D {
  cv: HTMLCanvasElement; g: CanvasRenderingContext2D; items: Item3[] = []; az = -0.9; el = 0.35; sphere = true; size: number;
  private gl: GL3 | null = null; private seen = false; private stale = true; private queued = false;
  constructor(parent: HTMLElement, size = 440, opts: { sphere?: boolean } = {}) {
    this.size = size; this.sphere = opts.sphere ?? true;
    const box = el("div", "v3d", parent);
    this.cv = el("canvas", "", box) as HTMLCanvasElement;
    const dpr = Math.min(2, devicePixelRatio || 1);
    this.cv.width = this.cv.height = size * dpr;
    this.g = this.cv.getContext("2d")!; this.g.scale(dpr, dpr);
    el("span", "v3d-hint", box, "drag to turn");
    let drag: [number, number] | null = null;
    this.cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; this.cv.setPointerCapture(e.pointerId); });
    this.cv.addEventListener("pointermove", (e) => {
      if (!drag) return;
      this.az += (e.clientX - drag[0]) * 0.01; this.el = Math.max(-1.4, Math.min(1.4, this.el + (e.clientY - drag[1]) * 0.01));
      drag = [e.clientX, e.clientY]; this.refresh();
    });
    for (const ev of ["pointerup", "pointercancel"]) this.cv.addEventListener(ev, () => (drag = null));
    this.cv.tabIndex = 0; this.cv.setAttribute("role", "img"); this.cv.setAttribute("aria-label", "3D view. Turn it with the arrow keys.");
    this.cv.addEventListener("keydown", (e) => { const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key]; if (!d) return; e.preventDefault(); this.az += d[0] * 0.12; this.el = Math.max(-1.4, Math.min(1.4, this.el + d[1] * 0.12)); this.refresh(); });
    // the shaded version is built the first time the view comes near the window
    new IntersectionObserver((es) => {
      this.seen = es[es.length - 1].isIntersecting;
      if (!this.seen) { this.gl?.rest(); return; }
      if (this.gl) { this.refresh(); return; }
      loadGL().then((m) => { this.gl ??= new m.GLView(this); this.stale = true; this.refresh(); }).catch(() => box.classList.add("flat"));
    }, { rootMargin: "300px" }).observe(this.cv);
  }
  /** Redraw at the next frame: turning the view does not rebuild it. */
  private refresh() {
    if (!this.gl) { this.flat(); return; }
    if (this.queued) return;
    this.queued = true;
    requestAnimationFrame(() => {
      this.queued = false;
      if (!this.seen) return;
      if (this.stale) { this.gl!.build(); this.stale = false; }
      this.gl!.render(); this.labels();
    });
  }
  /** Show the current items. */
  draw() { this.stale = true; if (!this.gl) this.flat(); else if (this.seen) this.refresh(); }
  /** Names of axes, arrows and points, written over the picture. */
  private labels() {
    const g = this.g, put = (p: V3, s: string, color: string, font: string, dx = 0, dy = 0) => {
      const [x, y] = this.gl!.at(p); g.font = font; g.lineWidth = 3.5; g.lineJoin = "round"; g.strokeStyle = "rgba(9,14,18,.85)"; g.strokeText(s, x + dx, y + dy); g.fillStyle = scr(color); g.fillText(s, x + dx, y + dy);
    };
    const taken = this.items.filter((it) => it.k === "text").map((it) => this.gl!.at((it as { p: V3 }).p));
    if (this.sphere) for (const [v, s] of [[[1.22, 0, 0], "x"], [[0, 1.22, 0], "y"], [[0, 0, 1.22], "z"]] as [V3, string][]) if (!taken.some(([x, y]) => Math.hypot(x - this.gl!.at(v)[0], y - this.gl!.at(v)[1]) < 30)) put(v, s, C.ink2, "italic 15px Literata, Georgia, serif", 4, -4);
    for (const it of this.items) {
      if (it.k === "text") put(it.p, it.s, it.color, `600 ${it.size}px 'Instrument Sans Variable', sans-serif`);
      else if (it.k === "arrow" && it.label) put(it.b, it.label, it.color, "600 14px 'Instrument Sans Variable', sans-serif", 8, -8);
    }
  }
  /** project: returns screen x, y and depth (larger = nearer the viewer) */
  P(p: V3): [number, number, number] {
    const [x, y, z] = p, ca = Math.cos(this.az), sa = Math.sin(this.az), ce = Math.cos(this.el), se = Math.sin(this.el);
    const X1 = x * ca - y * sa, Y1 = x * sa + y * ca;   // rotate about z
    const depth = Y1 * ce - z * se, up = z * ce + Y1 * se;
    const s = this.size * 0.33;
    return [this.size / 2 + s * X1, this.size / 2 - s * up, -depth];
  }
  clear() { this.items = []; return this; }
  points(p: V3[], colors: string[] | string, size = 2.4) { this.items.push({ k: "pts", p, colors: Array.isArray(colors) ? colors : p.map(() => colors), size }); }
  line(p: V3[], color: string, width = 2, dash?: number[]) { this.items.push({ k: "line", p, color, width, dash }); }
  arrow(a: V3, b: V3, color: string, width = 3, label?: string) { this.items.push({ k: "arrow", a, b, color, width, label }); }
  text(p: V3, s: string, color = C.ink2, size = 13) { this.items.push({ k: "text", p, s, color, size }); }
  /** Shaded spheres (radii in the same units as the positions) joined by bonds, drawn back to front. */
  balls(p: V3[], colors: string[], r: number[], bonds: [number, number][] = []) { this.items.push({ k: "balls", p, colors, r, bonds }); }
  /** A flat see-through polygon. */
  face(p: V3[], color: string, opacity = 0.3) { this.items.push({ k: "face", p, color, opacity }); }
  /** A shaded surface through a grid of points p[i][j]; c[i][j] are screen colours written as rgb(). */
  surface(p: V3[][], c: string[][]) { this.items.push({ k: "surf", p, c }); }
  private flat() {
    const g = this.g, S = this.size;
    g.clearRect(0, 0, S, S);
    if (this.sphere) {
      const r = S * 0.33;
      const grd = g.createRadialGradient(S / 2 - r * 0.35, S / 2 - r * 0.35, r * 0.1, S / 2, S / 2, r);
      grd.addColorStop(0, "rgba(120,170,205,0.30)"); grd.addColorStop(1, "rgba(60,100,130,0.16)");
      g.fillStyle = grd; g.beginPath(); g.arc(S / 2, S / 2, r, 0, 7); g.fill();
      g.strokeStyle = "rgba(170,205,230,0.25)"; g.lineWidth = 1; g.stroke();
      const ring = (f: (t: number) => V3, col: string) => { g.beginPath(); for (let i = 0; i <= 120; i++) { const [x, y] = this.P(f((2 * Math.PI * i) / 120)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = col; g.stroke(); };
      ring((t) => [Math.cos(t), Math.sin(t), 0], "rgba(170,205,230,0.18)");
      ring((t) => [Math.cos(t), 0, Math.sin(t)], "rgba(170,205,230,0.10)");
      ring((t) => [0, Math.cos(t), Math.sin(t)], "rgba(170,205,230,0.10)");
      for (const [v, lab] of [[[1.18, 0, 0], "x"], [[0, 1.18, 0], "y"], [[0, 0, 1.18], "z"]] as [V3, string][]) {
        const [a, b] = this.P([0, 0, 0]), [c, d] = this.P(v);
        g.strokeStyle = "rgba(170,205,230,0.35)"; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke();
        g.fillStyle = scr(C.ink2); g.font = "italic 14px Literata, Georgia, serif"; g.fillText(lab, c + 4, d - 4);
      }
    }
    for (const it of this.items) {
      if (it.k === "pts") {
        const order = it.p.map((p, i) => [this.P(p), i] as const).sort((a, b) => a[0][2] - b[0][2]);
        for (const [[x, y, d], i] of order) { g.globalAlpha = 0.55 + 0.4 * Math.max(0, Math.min(1, (d + 1) / 2)); g.fillStyle = scr(it.colors[i]); g.beginPath(); g.arc(x, y, it.size, 0, 7); g.fill(); }
        g.globalAlpha = 1;
      } else if (it.k === "line") {
        g.strokeStyle = scr(it.color); g.lineWidth = it.width; g.setLineDash(it.dash ?? []); g.beginPath();
        it.p.forEach((p, i) => { const [x, y] = this.P(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.setLineDash([]);
      } else if (it.k === "arrow") {
        const [a, b] = this.P(it.a), [c, d] = this.P(it.b), L = Math.hypot(c - a, d - b);
        g.strokeStyle = g.fillStyle = scr(it.color); g.lineWidth = it.width; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke();
        if (L > 4) { const ux = (c - a) / L, uy = (d - b) / L, h = 9 + it.width; g.beginPath(); g.moveTo(c, d); g.lineTo(c - ux * h - uy * h * 0.5, d - uy * h + ux * h * 0.5); g.lineTo(c - ux * h + uy * h * 0.5, d - uy * h - ux * h * 0.5); g.fill(); }
        if (it.label) { g.font = "600 13px 'Instrument Sans Variable', sans-serif"; g.fillText(it.label, c + 6, d - 6); }
      } else if (it.k === "balls") {
        const Q = it.p.map((p) => this.P(p)), u = S * 0.33;
        const parts = [...Q.map((q, i) => ({ d: q[2], i, b: -1 })), ...it.bonds.map(([a, b], j) => ({ d: (Q[a][2] + Q[b][2]) / 2 - 1e-6, i: -1, b: j }))].sort((a, b) => a.d - b.d);
        for (const { i, b } of parts) {
          if (b >= 0) { const [a, c] = it.bonds[b]; g.strokeStyle = "#a9a392"; g.lineWidth = 3; g.beginPath(); g.moveTo(Q[a][0], Q[a][1]); g.lineTo(Q[c][0], Q[c][1]); g.stroke(); continue; }
          const [x, y] = Q[i], r = it.r[i] * u, sh = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
          sh.addColorStop(0, "#ffffff"); sh.addColorStop(0.35, scr(it.colors[i])); sh.addColorStop(1, scr(it.colors[i]));
          g.fillStyle = sh; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = "rgba(170,205,230,.45)"; g.lineWidth = 0.8; g.stroke();
        }
      } else if (it.k === "face") {
        g.globalAlpha = it.opacity; g.fillStyle = scr(it.color); g.beginPath();
        it.p.forEach((p, i) => { const [x, y] = this.P(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill();
        g.globalAlpha = 1; g.strokeStyle = scr(it.color); g.lineWidth = 1.4; g.stroke();
      } else if (it.k === "surf") {
        const n = it.p.length, m = it.p[0].length, e = Math.max(1, Math.round(m / 40)), f = Math.max(1, Math.round(n / 40));
        const wire = (a: V3, b: V3, col: string) => { const [x, y] = this.P(a), [u, w] = this.P(b); g.strokeStyle = col; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x, y); g.lineTo(u, w); g.stroke(); };
        for (let i = 0; i < n; i += f) for (let j = 0; j < m; j += e) { if (j + e < m) wire(it.p[i][j], it.p[i][j + e], it.c[i][j]); if (i + f < n) wire(it.p[i][j], it.p[i + f][j], it.c[i][j]); }
      } else {
        const [x, y] = this.P(it.p); g.fillStyle = scr(it.color); g.font = `${it.size}px 'Instrument Sans Variable', sans-serif`; g.fillText(it.s, x, y);
      }
    }
  }
}

// ------------------------------------------------------------------ the bench: apparatus in 3D
/** A scene file (src/labs/scenes/*.ts) builds the apparatus once, then follows the lab's state. */
export interface Rig<S> { update?(s: S): void; tick?(t: number, dt: number): void }
export interface RigModule<S> { build(b: import("./bench").Bench, s: S): Rig<S> }
export interface BenchCtl<S> { el: HTMLElement; set(s: Partial<S>): void; foot(html: string): void }
/**
 * Real apparatus above the controls: a lit 3D scene that follows the lab's numbers. It loads when it comes near the window,
 * draws only while it can be seen, and simply stays away if the browser has no WebGL.
 *   const rig = bench(panel, () => import("../scenes/levitation"), { t: 0.3 }, { title: "…", line: "…" });
 *   rig.set({ t: 0.9 });
 */
export function bench<S extends object>(parent: HTMLElement, load: () => Promise<any>, state: S, o: { title: string; line?: string; foot?: string }): BenchCtl<S> {
  const host = el("div", "bench wait", parent), cv = el("canvas", "", host) as HTMLCanvasElement;
  cv.setAttribute("role", "img"); cv.setAttribute("aria-label", `${o.title}. ${o.line ?? ""} 3D view: turn it with the arrow keys.`); cv.tabIndex = 0;
  el("div", "bench-cap", host, `<b>${o.title}</b>${o.line ? `<span>${o.line}</span>` : ""}`);
  const tools = el("div", "bench-tools", host), foot = el("div", "bench-foot", host, `<span>Drag to look round</span><span class="bf">${o.foot ?? ""}</span>`), ft = foot.querySelector<HTMLElement>(".bf")!;
  const s = { ...state };
  let view: { set(s: S): void; show(v: boolean): void } | null = null, asked = false;
  new IntersectionObserver((es) => {
    const on = es[es.length - 1].isIntersecting;
    if (view) { view.show(on); return; }
    if (!on || asked) return;
    asked = true;
    loadGL().then(() => Promise.all([import("./bench"), load()])).then(([B, m]) => { view = new B.BenchView(host, cv, tools, m, s); })
      .catch((e) => { host.classList.add("none"); console.warn("3D bench not shown:", e); });
  }, { rootMargin: "200px" }).observe(host);
  return { el: host, set: (p) => { Object.assign(s, p); view?.set(s); }, foot: (h) => { if (ft.innerHTML !== h) ft.innerHTML = h; } };
}

// ------------------------------------------------------------------ randomness
/** A seeded generator (mulberry32) returning numbers in [0, 1): same seed, same sequence. */
export function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Standard normal sample from a uniform generator (Box–Muller). */
export const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

// ------------------------------------------------------------------ numerics
/** In-place radix-2 FFT of (re, im); length must be a power of two. inverse=true includes the 1/N. */
export function fft(re: Float64Array, im: Float64Array, inverse = false) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((inverse ? 2 : -2) * Math.PI) / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2;
        const tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        const nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr;
      }
    }
  }
  if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}

/**
 * Lowest k eigenpairs of a symmetric tridiagonal matrix (diagonal d, off-diagonal e of length n − 1),
 * by Sturm-sequence bisection and inverse iteration. Eigenvectors are unit vectors.
 */
export function tridiagEig(d: Float64Array, e: Float64Array, k: number): { E: number[]; U: Float64Array[] } {
  const n = d.length;
  const count = (lam: number) => { let c = 0, q = d[0] - lam; if (q < 0) c++; for (let i = 1; i < n; i++) { q = d[i] - lam - (e[i - 1] * e[i - 1]) / (q === 0 ? 1e-300 : q); if (q < 0) c++; } return c; };
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) { const r = (i > 0 ? Math.abs(e[i - 1]) : 0) + (i < n - 1 ? Math.abs(e[i]) : 0); lo = Math.min(lo, d[i] - r); hi = Math.max(hi, d[i] + r); }
  const E: number[] = [], U: Float64Array[] = [];
  for (let j = 0; j < Math.min(k, n); j++) {
    let a = lo, b = hi;
    for (let it = 0; it < 100 && b - a > 1e-13 * Math.max(1, Math.abs(a) + Math.abs(b)); it++) { const m = 0.5 * (a + b); if (count(m) > j) b = m; else a = m; }
    const lam = 0.5 * (a + b);
    E.push(lam);
    // inverse iteration with the Thomas algorithm
    let x = new Float64Array(n).map((_, i) => 1 + 0.01 * Math.sin(i * 1.7 + j));
    const shift = lam + 1e-10 * Math.max(1, Math.abs(lam));
    for (let it = 0; it < 3; it++) {
      const c = new Float64Array(n), y = new Float64Array(n);
      let bb = d[0] - shift; c[0] = (n > 1 ? e[0] : 0) / bb; y[0] = x[0] / bb;
      for (let i = 1; i < n; i++) { bb = d[i] - shift - e[i - 1] * c[i - 1]; if (bb === 0) bb = 1e-300; c[i] = i < n - 1 ? e[i] / bb : 0; y[i] = (x[i] - e[i - 1] * y[i - 1]) / bb; }
      for (let i = n - 2; i >= 0; i--) y[i] -= c[i] * y[i + 1];
      let nn = 0; for (let i = 0; i < n; i++) nn += y[i] * y[i];
      nn = Math.sqrt(nn); x = y.map((v) => v / nn);
    }
    U.push(x);
  }
  return { E, U };
}

/** A play / pause button and a time scrubber driving `onFrame(i)` for i in 0 … n − 1. */
export function player(parent: HTMLElement, n: number, onFrame: (i: number) => void, label: (i: number) => string = (i) => String(i), fps = 18) {
  const w = el("div", "player", parent);
  const b = el("button", "lbtn primary", w, "▶ Play") as HTMLButtonElement;
  const r = el("input", "", w) as HTMLInputElement;
  Object.assign(r, { type: "range", min: "0", max: String(n - 1), step: "1", value: "0" });
  const t = el("span", "player-t", w);
  let i = 0, playing = false, last = 0, raf = 0;
  const show = (k: number) => { i = k; r.value = String(k); t.textContent = label(k); onFrame(k); };
  const tick = (ts: number) => {
    if (!playing) return;
    if (ts - last > 1000 / fps) { last = ts; if (i >= n - 1) { playing = false; b.textContent = "▶ Play"; return; } show(i + 1); }
    raf = requestAnimationFrame(tick);
  };
  b.addEventListener("click", () => {
    playing = !playing; b.textContent = playing ? "❚❚ Pause" : "▶ Play";
    if (playing) { if (i >= n - 1) show(0); last = 0; raf = requestAnimationFrame(tick); } else cancelAnimationFrame(raf);
  });
  r.addEventListener("input", () => show(+r.value));
  return { el: w, set: (k: number) => show(Math.max(0, Math.min(n - 1, k))), reset: (m: number) => { n = m; r.max = String(m - 1); playing = false; b.textContent = "▶ Play"; show(0); } };
}
