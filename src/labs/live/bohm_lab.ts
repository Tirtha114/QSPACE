// Bohmian trajectories through a double slit, and how fast GRW collapse localises big things.
import { C, Plot, bench, cols, controls, el, linspace, note, slider, stats, tabs, toggle } from "../kit";

/** ψ and ∂ψ/∂x for one or two free Gaussian slits (ħ = m = 1); returns [re, im, dre, dim]. */
function fields(x: number, t: number, d: number, s0: number, both: boolean): [number, number, number, number] {
  let re = 0, im = 0, dre = 0, dim = 0;
  const a = t / (2 * s0 * s0), q2 = 1 + a * a, norm = (2 * Math.PI * s0 * s0) ** -0.25 * q2 ** -0.25, ph = -0.5 * Math.atan2(a, 1);
  for (const x0 of both ? [-d / 2, d / 2] : [-d / 2]) {
    const dx = x - x0, c = (dx * dx) / (4 * s0 * s0);
    const mag = norm * Math.exp(-c / q2), arg = ph + (c * a) / q2;
    const gr = mag * Math.cos(arg), gi = mag * Math.sin(arg);
    re += gr; im += gi;
    // factor −dx/(2 s0² q) = −dx/(2 s0²) · (1 − i a)/q2
    const fr = (-dx / (2 * s0 * s0)) / q2, fi = (dx / (2 * s0 * s0)) * a / q2;
    dre += gr * fr - gi * fi; dim += gr * fi + gi * fr;
  }
  return [re, im, dre, dim];
}
const vel = (x: number, t: number, d: number, s0: number, both: boolean) => {
  const [re, im, dre, dim] = fields(x, t, d, s0, both), den = re * re + im * im || 1e-300;
  return (dim * re - dre * im) / den; // Im(ψ'/ψ)
};

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Double slit with trajectories", "GRW collapse timer"]);
  {
    const s = { d: 5, s0: 0.5, n: 36, both: true };
    const rig = bench(p1, () => import("../scenes/bohm"), { X: [] as number[][], map: [] as number[][], d: s.d, both: true, s0: s.s0 }, { title: "Particles riding the wave", line: "Each bead goes through one slit and is steered by the wave from both." });
    const row = controls(p1);
    slider(row, "Slit separation", 2, 8, 0.5, s.d, (v) => { s.d = v; draw(); }, (v) => v.toFixed(1));
    slider(row, "Slit width σ", 0.3, 1.2, 0.05, s.s0, (v) => { s.s0 = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Trajectories", 10, 80, 2, s.n, (v) => { s.n = v; draw(); });
    toggle(row, "Both slits open", true, (v) => { s.both = v; draw(); });
    const [L, R] = cols(p1, [0.8, 0.2], true);
    const pl = new Plot(L, { w: 640, h: 470, x: [0, 12], y: [-22, 22], title: "Distance from the slits → (time), position across the screen ↑", xLabel: "time since the slits (ħ = m = 1)" });
    const sc = new Plot(R, { w: 170, h: 470, x: [0, 1.05], y: [-22, 22], title: "screen", xTicks: false, yTicks: false, margin: { l: 8, r: 8, t: 34, b: 46 } });
    note(p1, "Blue shading is |ψ|², the quantum probability density. The coloured lines are Bohmian particles, each moving with velocity (ħ/m) Im(∂ψ/∂x ÷ ψ). Every particle goes through one slit; together they pile up on the bright fringes (right panel: blue = |ψ|² at the screen, amber = where the trajectories land). With both slits open no trajectory crosses the centre line. Close a slit and the fringes vanish.");
    function draw() {
      const T = 12, ts = linspace(0, T, 300), xg = linspace(-22, 22, 220);
      const P = xg.map((x) => ts.map((t) => { const [re, im] = fields(x, t, s.d, s.s0, s.both); return re * re + im * im; }));
      // start points at equally spaced quantiles of |ψ(x,0)|²
      const x0g = linspace(-s.d / 2 - 4 * s.s0, s.d / 2 + 4 * s.s0, 4000);
      const p0 = x0g.map((x) => { const [re, im] = fields(x, 0, s.d, s.s0, s.both); return re * re + im * im; });
      const cdf: number[] = []; p0.reduce((a, v, i) => (cdf[i] = a + v), 0);
      const tot = cdf[cdf.length - 1];
      const starts = Array.from({ length: s.n }, (_, k) => { const u = ((k + 0.5) / s.n) * tot; const i = cdf.findIndex((c) => c >= u); return x0g[Math.max(0, i)]; });
      const X = starts.map((x) => [x]);
      for (let k = 0; k < ts.length - 1; k++) {
        const h = ts[k + 1] - ts[k], tt = ts[k];
        X.forEach((path) => {
          const xx = path[k];
          const k1 = vel(xx, tt, s.d, s.s0, s.both), k2 = vel(xx + (h / 2) * k1, tt + h / 2, s.d, s.s0, s.both);
          const k3 = vel(xx + (h / 2) * k2, tt + h / 2, s.d, s.s0, s.both), k4 = vel(xx + h * k3, tt + h, s.d, s.s0, s.both);
          path.push(xx + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4));
        });
      }
      pl.clear();
      // shade each moment by its own brightest point, so the spreading fringes stay visible all the way to the screen
      const colMax = ts.map((_, j) => Math.max(...P.map((r) => r[j])) || 1);
      const Pn = P.map((r) => r.map((v, j) => v / colMax[j])); rig.set({ X, map: Pn, d: s.d, both: s.both, s0: s.s0 });
      pl.heat(ts, xg, Pn, (v) => { const w = Math.pow(v, 0.7); return [15 + 73 * w, 23 + 159 * w, 29 + 203 * w]; }, 1);
      X.forEach((path, j) => pl.line(ts, path, { color: j % 2 ? C.amber : C.pink, width: 1.4 }));
      sc.clear();
      const last = P.map((r) => r[r.length - 1]), lm = Math.max(...last);
      const bins = 40, hist = new Array(bins).fill(0);
      X.forEach((path) => { const x = path[path.length - 1]; const b = Math.floor(((x + 22) / 44) * bins); if (b >= 0 && b < bins) hist[b]++; });
      const hm = Math.max(...hist, 1);
      hist.forEach((h, b) => { const y0 = -22 + (44 * b) / bins; sc.poly([0, h / hm, h / hm, 0], [y0, y0, y0 + 44 / bins, y0 + 44 / bins], { fill: "rgba(217,142,43,0.6)" }); });
      sc.line(last.map((v) => v / lm), xg, { color: C.cyan, width: 2.5 });
    }
    draw();
  }
  {
    let lg = 20;
    const tau = 1e16;
    const row = controls(p2);
    slider(row, "Number of particles in the object (as a power of 10)", 0, 27, 1, lg, (v) => { lg = v; draw(); }, (v) => `10^${v}`);
    const pl = new Plot(p2, { w: 760, h: 400, x: [1, 1e27], y: [1e-12, 1e18], xLog: true, yLog: true, title: "How long a superposition of two places survives under GRW", xLabel: "number of particles N", yLabel: "seconds" });
    const st = el("div", "", p2);
    note(p2, "Each particle is hit on average once every 10¹⁶ s (a few hundred million years), so atoms behave exactly as quantum mechanics says. But a hit on any one particle of an entangled pointer localises the whole pointer, so big things lose their superpositions almost instantly.");
    const fmtT = (s: number) => { for (const [u, k] of [["years", 3.15e7], ["days", 86400], ["s", 1], ["ms", 1e-3], ["μs", 1e-6], ["ns", 1e-9]] as [string, number][]) if (s >= k) return `${(s / k).toPrecision(3)} ${u}`; return `${s.toPrecision(2)} s`; };
    function draw() {
      pl.clear();
      pl.line([1, 1e27], [tau, tau / 1e27], { color: C.violet, width: 3 });
      pl.hline(3.15e7 * 1.38e10, { color: C.muted, dash: "2 3", label: "age of the universe" });
      pl.hline(1e-3, { color: C.muted, dash: "2 3", label: "1 millisecond", anchor: "end" });
      for (const [m, lab] of [[1, "an electron"], [1e3, "a big molecule"], [1e9, "a virus"], [1e15, "a dust grain"], [1e20, "a pointer"], [1e27, "a cat"]] as [number, string][]) {
        pl.point(m, tau / m, { size: 6, color: C.amber, stroke: C.text });
        pl.text(m * (m < 1e26 ? 3 : 0.3), (tau / m) * 8, lab, { anchor: m < 1e26 ? "start" : "end", size: 11.5 });
      }
      pl.point(10 ** lg, tau / 10 ** lg, { size: 9, color: C.pink, stroke: C.text });
      stats(st, [["N", `10^${lg}`, "particles, all entangled together"], ["mean collapse time", fmtT(tau / 10 ** lg), "τ/N with τ = 10¹⁶ s"], ["hit width σ", "10⁻⁷ m", "localisation length"]]);
    }
    draw();
  }
}
