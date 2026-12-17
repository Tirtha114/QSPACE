// QSpace lab kit: small, dependency-free building blocks for in-browser labs.
// Controls (sliders, segmented buttons, selects, toggles), result cards, KaTeX, and an SVG plot.
import katex from "katex";

export const C = {
  cyan: "#1f6fa8", violet: "#7a4fb0", pink: "#d1495b", green: "#2a8f66", amber: "#d98e2b", red: "#c0392b",
  muted: "#7d838c", text: "#1b1f24", ink2: "#4a5059", line: "#e6e2d8", paper: "#fbfaf6", grey: "#c9c3b4",
};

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
  const bar = el("div", "lab-tabs", root);
  const panels = labels.map(() => el("div", "lab-panel", root));
  labels.forEach((label, i) => {
    const b = el("button", i ? "" : "on", bar, label);
    b.addEventListener("click", () => {
      bar.querySelectorAll("button").forEach((x, j) => x.classList.toggle("on", j === i));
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
export function cols(parent: HTMLElement, ratios: number[] = [1, 1]): HTMLElement[] {
  const g = el("div", "ctl-cols", parent);
  g.style.gridTemplateColumns = ratios.map((r) => `minmax(0, ${r}fr)`).join(" ");
  return ratios.map(() => el("div", "", g));
}

export interface Ctl<T> { get: () => T; set: (v: T, fire?: boolean) => void; el: HTMLElement }

export function slider(parent: HTMLElement, label: string, min: number, max: number, step: number, value: number,
  onInput: (v: number) => void, fmt: (v: number) => string = (v) => String(+v.toFixed(4))): Ctl<number> {
  const w = el("label", "ctl", parent);
  const top = el("span", "ctl-l", w);
  top.innerHTML = `${label}<b></b>`;
  const out = top.querySelector("b")!;
  const inp = el("input", "", w) as HTMLInputElement;
  Object.assign(inp, { type: "range", min: String(min), max: String(max), step: String(step), value: String(value) });
  const show = () => (out.textContent = fmt(+inp.value));
  inp.addEventListener("input", () => { show(); onInput(+inp.value); });
  show();
  return { el: w, get: () => +inp.value, set: (v, fire = false) => { inp.value = String(v); show(); if (fire) onInput(v); } };
}

export function seg<T extends string | number>(parent: HTMLElement, label: string, options: (T | [T, string])[], value: T,
  onChange: (v: T) => void): Ctl<T> {
  const w = el("div", "ctl", parent);
  if (label) el("span", "ctl-l", w, label);
  const s = el("div", "seg", w);
  let cur = value;
  const opts = options.map((o) => (Array.isArray(o) ? o : ([o, String(o)] as [T, string])));
  const btns = opts.map(([v, l]) => {
    const b = el("button", v === value ? "on" : "", s, l);
    b.type = "button";
    b.addEventListener("click", () => { set(v, true); });
    return b;
  });
  function set(v: T, fire = false) {
    cur = v;
    btns.forEach((b, i) => b.classList.toggle("on", opts[i][0] === v));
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
  target.innerHTML = items.map(([a, b, c]) => `<div class="stat"><b>${a}</b><span>${b}</span>${c ? `<small>${c}</small>` : ""}</div>`).join("");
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
}
export interface Style { color?: string; width?: number; dash?: string; fill?: string; opacity?: number; size?: number; anchor?: string; weight?: number; italic?: boolean; stroke?: string }

export class Plot {
  svg: SVGSVGElement; g!: SVGGElement; o: PlotOpts; W: number; H: number; m: { l: number; r: number; t: number; b: number };
  private clipId: string;
  constructor(parent: HTMLElement, o: PlotOpts) {
    this.o = { grid: true, zero: true, ...o };
    this.W = o.w ?? 640; this.H = o.h ?? 380;
    this.m = o.margin ?? { l: 52, r: 16, t: o.title ? 34 : 14, b: o.xLabel ? 46 : 28 };
    this.clipId = `clip${++plotSeq}`;
    this.svg = document.createElementNS(NS, "svg");
    this.svg.setAttribute("viewBox", `0 0 ${this.W} ${this.H}`);
    this.svg.setAttribute("class", "chart lplot");
    parent.appendChild(this.svg);
    this.clear();
  }
  X = (v: number) => this.m.l + ((this.W - this.m.l - this.m.r) * (v - this.o.x[0])) / (this.o.x[1] - this.o.x[0]);
  Y = (v: number) => this.m.t + ((this.H - this.m.t - this.m.b) * (this.o.y[1] - v)) / (this.o.y[1] - this.o.y[0]);
  /** data → plot coordinates as numbers, clamped far outside to keep SVG paths sane */
  private px = (x: number, y: number) => [Math.max(-1e4, Math.min(1e4, this.X(x))), Math.max(-1e4, Math.min(1e4, this.Y(y)))];

  private node(tag: string, attrs: Record<string, string | number>, parent: Element = this.g) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    parent.appendChild(n);
    return n;
  }
  setRange(x: [number, number], y: [number, number]) { this.o.x = x; this.o.y = y; }

  /** Wipe everything and redraw the frame, grid, ticks and labels. */
  clear() {
    this.svg.innerHTML = "";
    const { l, r, t, b } = this.m, W = this.W, H = this.H;
    const defs = this.node("defs", {}, this.svg);
    const cp = this.node("clipPath", { id: this.clipId }, defs);
    this.node("rect", { x: l, y: t, width: W - l - r, height: H - t - b }, cp);
    const axes = this.node("g", {}, this.svg);
    this.node("rect", { x: l, y: t, width: W - l - r, height: H - t - b, fill: C.paper, rx: 6 }, axes);
    const tick = (spec: Tick[] | number | false | undefined, lo: number, hi: number): Tick[] => {
      if (spec === false) return [];
      if (Array.isArray(spec)) return spec;
      const st = typeof spec === "number" ? spec : niceStep(hi - lo);
      const out: Tick[] = [];
      for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) out.push({ v, label: String(+v.toFixed(6)) });
      return out;
    };
    const xt = tick(this.o.xTicks, this.o.x[0], this.o.x[1]), yt = tick(this.o.yTicks, this.o.y[0], this.o.y[1]);
    for (const { v, label } of xt) {
      if (this.o.grid) this.node("line", { x1: this.X(v), x2: this.X(v), y1: t, y2: H - b, stroke: "#efebe2" }, axes);
      this.node("text", { x: this.X(v), y: H - b + 16, "text-anchor": "middle", "font-size": 11, fill: C.muted }, axes).textContent = label;
    }
    for (const { v, label } of yt) {
      if (this.o.grid) this.node("line", { x1: l, x2: W - r, y1: this.Y(v), y2: this.Y(v), stroke: "#efebe2" }, axes);
      this.node("text", { x: l - 7, y: this.Y(v) + 4, "text-anchor": "end", "font-size": 11, fill: C.muted }, axes).textContent = label;
    }
    if (this.o.zero) {
      if (this.o.x[0] < 0 && this.o.x[1] > 0) this.node("line", { x1: this.X(0), x2: this.X(0), y1: t, y2: H - b, stroke: "#cfc9bb", "stroke-width": 1.2 }, axes);
      if (this.o.y[0] < 0 && this.o.y[1] > 0) this.node("line", { x1: l, x2: W - r, y1: this.Y(0), y2: this.Y(0), stroke: "#cfc9bb", "stroke-width": 1.2 }, axes);
    }
    if (this.o.title) this.node("text", { x: l, y: 20, "font-size": 13, "font-weight": 600, fill: C.text }, axes).textContent = this.o.title;
    if (this.o.xLabel) this.node("text", { x: (l + W - r) / 2, y: H - 8, "text-anchor": "middle", "font-size": 12, fill: C.ink2 }, axes).textContent = this.o.xLabel;
    if (this.o.yLabel) {
      const yy = (t + H - b) / 2;
      this.node("text", { x: 14, y: yy, transform: `rotate(-90 14 ${yy})`, "text-anchor": "middle", "font-size": 12, fill: C.ink2 }, axes).textContent = this.o.yLabel;
    }
    this.g = this.node("g", { "clip-path": `url(#${this.clipId})` }, this.svg) as SVGGElement;
    return this;
  }

  line(xs: number[], ys: number[], s: Style = {}) {
    let d = "";
    for (let i = 0; i < xs.length; i++) {
      if (!isFinite(ys[i])) continue;
      const [a, b] = this.px(xs[i], ys[i]);
      d += `${d ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`;
    }
    if (s.fill && d) {
      const [x0] = this.px(xs[0], 0), [x1] = this.px(xs[xs.length - 1], 0);
      const base = this.Y(Math.max(this.o.y[0], Math.min(this.o.y[1], 0)));
      this.node("path", { d: `${d}L${x1},${base}L${x0},${base}Z`, fill: s.fill, stroke: "none" });
    }
    return this.node("path", { d, fill: "none", stroke: s.color ?? C.text, "stroke-width": s.width ?? 2, "stroke-dasharray": s.dash ?? "", opacity: s.opacity ?? 1, "stroke-linejoin": "round", "stroke-linecap": "round" });
  }
  /** Closed polygon through data points. */
  poly(xs: number[], ys: number[], s: Style = {}) {
    const pts = xs.map((x, i) => this.px(x, ys[i]).map((v) => v.toFixed(1)).join(",")).join(" ");
    return this.node("polygon", { points: pts, fill: s.fill ?? "none", stroke: s.color ?? "none", "stroke-width": s.width ?? 1.5, opacity: s.opacity ?? 1 });
  }
  /** Arrow in data coordinates, with an optional label near the tip. */
  arrow(x0: number, y0: number, x1: number, y1: number, s: Style & { label?: string; lx?: number; ly?: number; head?: number } = {}) {
    const [a, b] = this.px(x0, y0), [c, d] = this.px(x1, y1);
    const len = Math.hypot(c - a, d - b);
    if (len < 0.5) return;
    const col = s.color ?? C.text, w = s.width ?? 2.4, hs = s.head ?? 7 + w * 1.6;
    const ux = (c - a) / len, uy = (d - b) / len;
    const bx = c - ux * Math.min(hs, len * 0.6), by = d - uy * Math.min(hs, len * 0.6);
    this.node("line", { x1: a, y1: b, x2: bx, y2: by, stroke: col, "stroke-width": w, "stroke-dasharray": s.dash ?? "", opacity: s.opacity ?? 1, "stroke-linecap": "round" });
    const k = Math.min(hs, len * 0.6) * 0.5;
    this.node("polygon", { points: `${c},${d} ${bx - uy * k},${by + ux * k} ${bx + uy * k},${by - ux * k}`, fill: col, opacity: s.opacity ?? 1 });
    if (s.label) this.text(x1 + (s.lx ?? 0), y1 + (s.ly ?? 0), s.label, { color: col, size: 13, italic: true, weight: 600 });
  }
  point(x: number, y: number, s: Style = {}) {
    const [a, b] = this.px(x, y);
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
    if (s.label) this.text(this.o.x[0] + 0.02 * (this.o.x[1] - this.o.x[0]), y + 0.035 * (this.o.y[1] - this.o.y[0]), s.label, { color: s.color ?? C.muted, size: 11, anchor: s.anchor ?? "start" });
  }
  vline(x: number, s: Style & { label?: string } = {}) {
    this.line([x, x], [this.o.y[0], this.o.y[1]], { color: s.color ?? C.muted, width: s.width ?? 1.4, dash: s.dash ?? "5 4" });
    if (s.label) this.text(x, this.o.y[1] - 0.05 * (this.o.y[1] - this.o.y[0]), s.label, { color: s.color ?? C.muted, size: 11 });
  }
  /** Vertical bars centred at xs, `width` in data units. */
  bars(xs: number[], ys: number[], s: Style & { colors?: string[]; barWidth?: number; labels?: string[] } = {}) {
    const bw = s.barWidth ?? 0.7;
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
