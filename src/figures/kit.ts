// A small drawing kit for the figures in the chapters. Figures are made when the site is built, as SVG in the colours of
// the page, so they follow dark mode and print sharply. Text: *x* is italic, _{ } lowers and ^{ } raises.
export const K = { cy: "var(--cyan)", pk: "var(--pink)", vi: "var(--violet)", gr: "var(--green)", am: "var(--amber)", ink: "var(--ink)", i2: "var(--ink-2)", mu: "var(--muted)", ln: "var(--line-2)", lo: "var(--line)", cd: "var(--card)", p2: "var(--paper-2)" };
const n1 = (v: number) => +v.toFixed(1);
const e = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
let seq = 0;
export interface T { c?: string; a?: "start" | "middle" | "end"; s?: number; b?: boolean; r?: number; halo?: boolean }
export interface L { w?: number; d?: string; o?: number; f?: string; cap?: string }
/** Words with raised, lowered and italic parts as tspans. */
export function span(s: string): string {
  let out = "", back = 0; const re = /([_^])(?:\{([^}]*)\}|(\S))|\*([^*]+)\*|([^_^*]+|\*)/g; let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    const dy = back ? ` dy="${back}"` : ""; back = 0;
    if (m[1]) { const up = m[1] === "^", t = m[2] ?? m[3]; out += `<tspan dy="${up ? -5 : 4}" font-size="72%">${e(t)}</tspan>`; back = up ? 5 : -4; }
    else if (m[4]) out += `<tspan${dy} class="svgmath" style="fill:inherit">${e(m[4])}</tspan>`; else out += `<tspan${dy}>${e(m[5])}</tspan>`;
  }
  return out;
}
export class Fig {
  b: string[] = []; id = `f${++seq}`; private heads = new Set<string>();
  constructor(public w = 720, public h = 300, public name = "") {}
  raw(s: string) { this.b.push(s); return this; }
  t(x: number, y: number, s: string, o: T = {}) { const at = `x="${n1(x)}" y="${n1(y)}" text-anchor="${o.a ?? "middle"}" font-size="${o.s ?? 14}"${o.b ? ' font-weight="600"' : ""}${o.r ? ` transform="rotate(${o.r} ${n1(x)} ${n1(y)})"` : ""}`, body = span(s); if (o.halo) this.raw(`<text class="svgtext" ${at} fill="none" stroke="${K.cd}" stroke-width="5" stroke-linejoin="round">${body}</text>`); return this.raw(`<text class="svgtext" ${at} fill="${o.c ?? K.i2}">${body}</text>`); }
  path(d: string, c = K.ink, o: L = {}) { return this.raw(`<path d="${d}" fill="${o.f ?? "none"}" stroke="${c}" stroke-width="${o.w ?? 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.o !== undefined ? ` opacity="${o.o}"` : ""} stroke-linecap="${o.cap ?? "round"}" stroke-linejoin="round"/>`); }
  line(x0: number, y0: number, x1: number, y1: number, c = K.ink, o: L = {}) { return this.path(`M${n1(x0)} ${n1(y0)}L${n1(x1)} ${n1(y1)}`, c, o); }
  poly(p: [number, number][], c = K.ink, o: L = {}, close = false) { return this.path(p.map(([x, y], i) => `${i ? "L" : "M"}${n1(x)} ${n1(y)}`).join("") + (close ? "Z" : ""), c, o); }
  rect(x: number, y: number, w: number, h: number, f = K.p2, c = "none", r = 6, o = 1) { return this.raw(`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="1.5"${o < 1 ? ` opacity="${o}"` : ""}/>`); }
  dot(x: number, y: number, r = 5, f = K.ink, c = "none", o = 1) { return this.raw(`<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${f}" stroke="${c}" stroke-width="1.8"${o < 1 ? ` opacity="${o}"` : ""}/>`); }
  oval(x: number, y: number, a: number, b: number, c = K.ink, o: L = {}, turn = 0) { return this.raw(`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${o.f ?? "none"}" stroke="${c}" stroke-width="${o.w ?? 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.o !== undefined ? ` opacity="${o.o}"` : ""}${turn ? ` transform="rotate(${turn} ${n1(x)} ${n1(y)})"` : ""}/>`); }
  /** An arrow; `s` names it beside the middle (dx, dy move the name). */
  arr(x0: number, y0: number, x1: number, y1: number, c = K.ink, o: L & { s?: string; dx?: number; dy?: number; both?: boolean; hs?: number } = {}) {
    const L = Math.hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / L, v = (y1 - y0) / L, h = o.hs ?? 6 + (o.w ?? 2) * 2, head = (x: number, y: number, s: number) => this.raw(`<path d="M${n1(x)} ${n1(y)}L${n1(x - s * (u * h - v * h * 0.42))} ${n1(y - s * (v * h + u * h * 0.42))}L${n1(x - s * (u * h + v * h * 0.42))} ${n1(y - s * (v * h - u * h * 0.42))}Z" fill="${c}"${o.o !== undefined ? ` opacity="${o.o}"` : ""}/>`);
    this.line(x0 + (o.both ? u * h * 0.8 : 0), y0 + (o.both ? v * h * 0.8 : 0), x1 - u * h * 0.8, y1 - v * h * 0.8, c, { ...o, cap: "butt" }); head(x1, y1, 1); if (o.both) head(x0, y0, -1);
    if (o.s) this.t((x0 + x1) / 2 + (o.dx ?? 0), (y0 + y1) / 2 + (o.dy ?? -9), o.s, { c, halo: true });
    return this;
  }
  /** A wavy line (light, a photon) with n waves, ending in an arrow head if `tip`. */
  wave(x0: number, y0: number, x1: number, y1: number, c = K.am, n = 6, a = 7, o: L & { tip?: boolean } = {}) { const L = Math.hypot(x1 - x0, y1 - y0), u = (x1 - x0) / L, v = (y1 - y0) / L, p: [number, number][] = [], S = n * 16, end = o.tip ? L - 12 : L; for (let i = 0; i <= S; i++) { const s = (end * i) / S, q = a * Math.sin((2 * Math.PI * n * i) / S); p.push([x0 + u * s - v * q, y0 + v * s + u * q]); } this.poly(p, c, o); if (o.tip) this.arr(x1 - u * 13, y1 - v * 13, x1, y1, c, { w: 2 }); return this; }
  /** Energy levels: short bars at heights y, each with a name on the right. */
  levels(x: number, w: number, L: [number, string, string?][], o: { left?: boolean } = {}) { for (const [y, s, c] of L) { this.line(x, y, x + w, y, c ?? K.ink, { w: 2.6 }); if (s) this.t(o.left ? x - 8 : x + w + 8, y + 5, s, { a: o.left ? "end" : "start", c: c ?? K.i2 }); } return this; }
  plot(x: number, y: number, w: number, h: number, X: [number, number], Y: [number, number], o: { x?: string; y?: string; xt?: [number, string][]; yt?: [number, string][]; box?: boolean; corner?: boolean } = {}) { return new Pane(this, x, y, w, h, X, Y, o); }
  toString() { return `<svg viewBox="0 0 ${this.w} ${this.h}" role="img" aria-label="${e(this.name)}" xmlns="http://www.w3.org/2000/svg">${this.b.join("")}</svg>`; }
}
/** A pair of axes inside a figure, in data units. */
export class Pane {
  private clip: string;
  constructor(public f: Fig, public x: number, public y: number, public w: number, public h: number, public A: [number, number], public B: [number, number], o: { x?: string; y?: string; xt?: [number, string][]; yt?: [number, string][]; box?: boolean; corner?: boolean }) {
    this.clip = `${f.id}c${++seq}`; f.raw(`<clipPath id="${this.clip}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`);
    const y0 = o.corner ? y + h : Math.max(y, Math.min(y + h, this.Y(Math.max(B[0], Math.min(B[1], 0))))), x0 = o.corner ? x : Math.max(x, Math.min(x + w, this.X(Math.max(A[0], Math.min(A[1], 0)))));
    if (o.box) f.rect(x, y, w, h, "none", K.ln, 3); else { f.arr(x, y0, x + w + 12, y0, K.mu, { w: 1.3 }); f.arr(x0, y + h, x0, y - 12, K.mu, { w: 1.3 }); }
    for (const [v, s] of o.xt ?? []) { f.line(this.X(v), y0 - 3, this.X(v), y0 + 3, K.mu, { w: 1.2 }); f.t(this.X(v), y0 + 18, s, { s: 12.5, c: K.mu }); }
    for (const [v, s] of o.yt ?? []) { f.line(x0 - 3, this.Y(v), x0 + 3, this.Y(v), K.mu, { w: 1.2 }); f.t(x0 - 8, this.Y(v) + 4, s, { s: 12.5, c: K.mu, a: "end" }); }
    if (o.x) f.t(x + w, y + h + (o.xt ? 36 : 20), o.x, { a: "end", s: 13 }); if (o.y) f.t(x0 + 11, Math.max(12, y - 10), o.y, { a: "start", s: 13 });
  }
  X(v: number) { return this.x + (this.w * (v - this.A[0])) / (this.A[1] - this.A[0]); }
  Y(v: number) { return this.y + this.h - (this.h * (v - this.B[0])) / (this.B[1] - this.B[0]); }
  /** A curve from a function of x, or from points. `fill` shades down to zero. */
  c(fn: ((x: number) => number) | [number, number][], c = K.cy, o: L & { fill?: string; from?: number; to?: number; n?: number } = {}) {
    const a = o.from ?? this.A[0], z = o.to ?? this.A[1], N = o.n ?? 240, P = (Array.isArray(fn) ? fn : Array.from({ length: N + 1 }, (_, i) => { const x = a + ((z - a) * i) / N; return [x, fn(x)] as [number, number]; })).filter(([, y]) => isFinite(y));
    const big = 4 * this.h, p = P.map(([x, y]) => `${n1(this.X(x))} ${n1(Math.max(this.y - big, Math.min(this.y + this.h + big, this.Y(y))))}`).join("L"), g: string[] = [];
    if (o.fill) g.push(`<path d="M${p}L${n1(this.X(P[P.length - 1][0]))} ${n1(this.Y(Math.max(this.B[0], 0)))}L${n1(this.X(P[0][0]))} ${n1(this.Y(Math.max(this.B[0], 0)))}Z" fill="${o.fill}" opacity=".18"/>`);
    g.push(`<path d="M${p}" fill="none" stroke="${c}" stroke-width="${o.w ?? 2.6}"${o.d ? ` stroke-dasharray="${o.d}"` : ""}${o.o !== undefined ? ` opacity="${o.o}"` : ""} stroke-linecap="round" stroke-linejoin="round"/>`);
    this.f.raw(`<g clip-path="url(#${this.clip})">${g.join("")}</g>`); return this;
  }
  p(x: number, y: number, c = K.pk, r = 5) { this.f.dot(this.X(x), this.Y(y), r, c, K.cd); return this; }
  t(x: number, y: number, s: string, o: T = {}) { this.f.t(this.X(x), this.Y(y), s, { halo: true, ...o }); return this; }
  v(x: number, s = "", c = K.mu, o: L = {}) { this.f.line(this.X(x), this.y, this.X(x), this.y + this.h, c, { w: 1.4, d: "4 4", ...o }); if (s) this.f.t(this.X(x), this.y - 6, s, { c, s: 12.5 }); return this; }
  l(y: number, s = "", c = K.mu, o: L = {}) { this.f.line(this.x, this.Y(y), this.x + this.w, this.Y(y), c, { w: 1.4, d: "4 4", ...o }); if (s) this.f.t(this.x + this.w + 6, this.Y(y) + 4, s, { c, s: 12.5, a: "start" }); return this; }
  a(x0: number, y0: number, x1: number, y1: number, c = K.pk, o: Parameters<Fig["arr"]>[5] = {}) { this.f.arr(this.X(x0), this.Y(y0), this.X(x1), this.Y(y1), c, o); return this; }
}
/** Draw a figure: fig(720, 260, "what it shows", (f) => { … }). */
export const fig = (w: number, h: number, name: string, draw: (f: Fig) => void) => { const f = new Fig(w, h, name); draw(f); return String(f); };
/** A small box with a word in it, for diagrams. */
export const box = (f: Fig, x: number, y: number, w: number, h: number, s: string, c = K.cy, size = 13.5) => { f.raw(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="color-mix(in srgb, ${c} 11%, var(--card))" stroke="${c}" stroke-width="1.6"/>`); const L = s.split("\n"); L.forEach((t, i) => f.t(x + w / 2, y + h / 2 + 4.8 + (i - (L.length - 1) / 2) * (size + 4), t, { c: K.ink, s: size })); return f; };
/** A sphere seen slightly from above, with its equator. */
export const globe = (f: Fig, x: number, y: number, r: number, c = K.mu) => { f.raw(`<circle cx="${x}" cy="${y}" r="${r}" fill="color-mix(in srgb, ${c} 8%, var(--card))" stroke="${c}" stroke-width="1.5"/>`); f.path(`M${x - r} ${y}A${r} ${r * 0.28} 0 0 0 ${x + r} ${y}`, c, { w: 1.2 }); f.path(`M${x - r} ${y}A${r} ${r * 0.28} 0 0 1 ${x + r} ${y}`, c, { w: 1.2, d: "3 4" }); return f; };
/** A shaded ball. */
export const ball = (f: Fig, x: number, y: number, r: number, c = K.cy) => { f.raw(`<circle cx="${+x.toFixed(1)}" cy="${+y.toFixed(1)}" r="${r}" fill="${c}"/><circle cx="${+(x - r * 0.32).toFixed(1)}" cy="${+(y - r * 0.36).toFixed(1)}" r="${+(r * 0.3).toFixed(1)}" fill="#fff" opacity=".45"/>`); return f; };
/** A small arrow for a spin, centred at (x, y); angle in degrees from up, clockwise. */
export const spin = (f: Fig, x: number, y: number, deg = 0, c = K.pk, L = 30) => { const a = (deg * Math.PI) / 180, u = Math.sin(a) * L * 0.5, v = -Math.cos(a) * L * 0.5; return f.arr(x - u, y - v, x + u, y + v, c, { w: 2.6, hs: 10 }); };
/** Zigzag for a resistor or a spring. */
export const spring = (f: Fig, x0: number, y: number, x1: number, n = 7, a = 8, c = K.mu) => { const p: [number, number][] = [[x0, y], [x0 + 8, y]], L = x1 - x0 - 16; for (let i = 0; i < 2 * n; i++) p.push([x0 + 8 + (L * (i + 0.5)) / (2 * n), y + (i % 2 ? a : -a)]); p.push([x1 - 8, y], [x1, y]); return f.poly(p, c, { w: 1.8 }); };
export const rand = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
