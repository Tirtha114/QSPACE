// Functions as vectors: expand a wavefunction in sine waves (coordinates by inner products), and watch a sum become an integral.
import { C, Plot, cols, controls, el, fmt, linspace, note, select, sfmt, slider, stats, tabs, tex } from "../kit";

const N_PTS = 1601;
const X = linspace(0, 1, N_PTS);
const FUNCS: Record<string, (x: number) => number> = {
  "Tent": (x) => 1 - Math.abs(2 * x - 1),
  "Off-centre bump": (x) => Math.exp(-(((x - 0.32) / 0.09) ** 2)),
  "Flat top (sharp edges)": (x) => (x > 0.25 && x < 0.75 ? 1 : 0),
  "Two humps": (x) => Math.sin(Math.PI * x) ** 2 * (1 + Math.cos(4 * Math.PI * x)),
};
const trapz = (y: number[]) => { let s = 0; for (let i = 1; i < y.length; i++) s += 0.5 * (y[i] + y[i - 1]) * (X[i] - X[i - 1]); return s; };
function normed(name: string) { const f = X.map(FUNCS[name]); const n = Math.sqrt(trapz(f.map((v) => v * v))); return f.map((v) => v / n); }
const BASIS = Array.from({ length: 60 }, (_, k) => X.map((x) => Math.SQRT2 * Math.sin((k + 1) * Math.PI * x)));
const interp = (xs: number, f: number[]) => { const t = xs * (N_PTS - 1), i = Math.min(N_PTS - 2, Math.floor(t)), u = t - i; return f[i] * (1 - u) + f[i + 1] * u; };
const PAL = [C.violet, C.cyan, C.pink, C.green, "#5b6abf", "#b5547a"];

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Expanding in a basis", "Sums become integrals"]);

  {
    const s = { name: "Tent", N: 3 };
    const row = controls(p1);
    select(row, "Wavefunction in a box from 0 to L = 1", Object.keys(FUNCS), s.name, (v) => { s.name = v; draw(); });
    slider(row, "Number of basis functions used", 1, 40, 1, s.N, (v) => { s.N = v; draw(); });
    const [L, R] = cols(p1, [1.35, 1]);
    const fp = new Plot(L, { w: 620, h: 380, x: [0, 1], y: [-0.5, 2], title: "", xLabel: "x / L" });
    const bp = new Plot(R, { w: 460, h: 260, x: [0.3, 30.7], y: [0, 1], title: "|cₙ|² = |⟨φₙ|ψ⟩|²", xLabel: "n", xTicks: 5 });
    const st = el("div", "", R);
    const tx = el("div", "texline", p1);
    tex(tx, String.raw`\phi_n(x)=\sqrt2\,\sin(n\pi x),\qquad c_n=\langle\phi_n|\psi\rangle=\int_0^1\phi_n(x)\,\psi(x)\,dx,\qquad \psi=\sum_n c_n\phi_n`);
    note(p1, "Each c<sub>n</sub> is a coordinate, found with a bracket exactly as for ordinary vectors. Smooth shapes need few terms; the flat top, with its sharp edges, needs many and overshoots at the corners (the Gibbs effect). The captured length Σ|c<sub>n</sub>|² creeping up to 1 is completeness at work.");
    let cache = "", f: number[] = [], c: number[] = [];
    function draw() {
      if (cache !== s.name) { f = normed(s.name); c = BASIS.map((b) => trapz(b.map((v, i) => v * f[i]))); cache = s.name; }
      const partial = X.map((_, i) => { let v = 0; for (let k = 0; k < s.N; k++) v += c[k] * BASIS[k][i]; return v; });
      const ymin = Math.min(-0.2, ...partial.filter((_, i) => i % 8 === 0)) * 1.1, ymax = Math.max(...f, ...partial.filter((_, i) => i % 8 === 0)) * 1.1;
      fp.setRange([0, 1], [ymin, ymax]); fp.o.title = `ψ(x) and its first ${s.N} sine component${s.N > 1 ? "s" : ""}`; fp.clear();
      fp.line(X, f, { color: C.text, width: 6, opacity: 0.16 });
      if (s.N <= 6) for (let k = 0; k < s.N; k++) fp.line(X, BASIS[k].map((v) => c[k] * v), { color: PAL[k], width: 1.3, dash: "3 3", opacity: 0.8 });
      fp.line(X, partial, { color: C.amber, width: 3 });
      fp.legend([{ label: "ψ(x)", color: "rgba(27,31,36,.25)" }, { label: `sum of ${s.N} terms`, color: C.amber }]);
      const c2 = c.slice(0, 30).map((v) => v * v);
      bp.setRange([0.3, 30.7], [0, Math.max(...c2) * 1.12]); bp.clear();
      bp.bars(c2.map((_, i) => i + 1), c2, { colors: c2.map((_, i) => (i < s.N ? C.amber : "#e3ddcf")), barWidth: 0.75 });
      const captured = c.slice(0, s.N).reduce((a, v) => a + v * v, 0);
      stats(st, [["Σ |cₙ|² so far", captured.toFixed(4), "→ 1 as n grows (completeness)"], ["Error ∫|ψ − sum|²", Math.max(0, 1 - captured).toFixed(4), "what is still missing"]]);
    }
    draw();
  }

  {
    const s = { name: "Off-centre bump", M: 8 };
    const row = controls(p2);
    select(row, "Function f", Object.keys(FUNCS), s.name, (v) => { s.name = v; draw(); });
    slider(row, "Number of sample points", 2, 80, 1, s.M, (v) => { s.M = v; draw(); });
    const pl = new Plot(p2, { w: 760, h: 340, x: [0, 1], y: [-1, 3], title: "⟨f|g⟩ as a sum of boxes, then as an area", xLabel: "x / L" });
    const st = el("div", "", p2);
    note(p2, "Here g is the first sine wave of the box. A function sampled at M points is a column of M numbers; the inner product is the familiar Σ v<sub>k</sub>*w<sub>k</sub>, weighted by the spacing δx. As M grows, the boxes fill the area under the curve and the sum becomes the integral ∫ f*g dx.");
    function draw() {
      const f = normed(s.name), g = BASIS[0], fg = f.map((v, i) => v * g[i]);
      const exact = trapz(fg);
      const xs = Array.from({ length: s.M }, (_, k) => (k + 0.5) / s.M), dx = 1 / s.M;
      const vals = xs.map((x) => interp(x, f) * interp(x, g));
      const riemann = vals.reduce((a, v) => a + v, 0) * dx;
      const ymax = Math.max(...fg, ...vals) * 1.12, ymin = Math.min(0, ...fg, ...vals) * 1.12;
      pl.setRange([0, 1], [ymin, ymax]); pl.clear();
      pl.bars(xs, vals, { color: "rgba(31,111,168,0.35)", barWidth: dx * 0.96 });
      pl.line(X, fg, { color: C.amber, width: 3 });
      pl.legend([{ label: "f(x)·g(x)", color: C.amber }, { label: "f(xₖ)·g(xₖ)·δx boxes", color: "rgba(31,111,168,0.6)" }]);
      stats(st, [["Σ f(xₖ) g(xₖ) δx", riemann.toFixed(4), `${s.M} sample points`], ["∫ f g dx", exact.toFixed(4), "the limit"], ["difference", sfmt(riemann - exact, 4), "shrinks as points are added"]]);
    }
    draw();
  }
}
