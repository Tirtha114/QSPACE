// Fermi surfaces: how filling and hopping shape the contour, and what quantum oscillations measure.
import { bench, C, cols, controls, el, fft, fmt, linspace, note, Plot, slider, stats, tabs, verdict } from "../kit";
import { bisect, sci } from "../solid";

/** Square-lattice band with next-neighbour hopping (t = 1), minimum at Γ. */
export const band = (kx: number, ky: number, tp: number) => -2 * (Math.cos(kx) + Math.cos(ky)) + 4 * tp * Math.cos(kx) * Math.cos(ky);
/** Fermi level for n electrons per cell (0–2) by counting states on a grid. */
export function levelFor(n: number, tp: number, M = 240) { const e = new Float64Array(M * M); for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) e[i * M + j] = band(((i + 0.5) / M - 0.5) * 2 * Math.PI, ((j + 0.5) / M - 0.5) * 2 * Math.PI, tp); e.sort(); const q = (n / 2) * M * M; return e[Math.max(0, Math.min(M * M - 1, Math.round(q)))]; }
/** Thermal damping factor X/sinh X with X = 14.693 m* T / B. */
export const RT = (m: number, T: number, B: number) => { const x = (14.693 * m * T) / B; return x < 1e-6 ? 1 : x > 300 ? 0 : x / Math.sinh(x); };
export const RD = (m: number, TD: number, B: number) => Math.exp((-14.693 * m * TD) / B);

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Shape and filling", "Quantum oscillations"]);
  {
    const s = { n: 0.8, tp: 0 }, GK = 61, sheet = (tp: number) => [linspace(-1.3, 1.3, GK).map((y) => linspace(-1.3, 1.3, GK).map((x) => band(x * Math.PI, y * Math.PI, tp)))], first = sheet(0), rig = bench(p1, () => import("../scenes/band_sheet"), { sheets: first, mu: -0.4, lo: -4, hi: 4, sea: true, id: "0" }, { title: "The energy landscape of the electrons", line: "Height is energy. Electrons fill it like water. The shoreline is the Fermi surface." }), row = controls(p1);
    slider(row, "Electrons per atom", 0.05, 1.95, 0.01, s.n, (v) => { s.n = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Diagonal hopping t′/t", 0, 0.45, 0.01, s.tp, (v) => { s.tp = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1.1, 1]), pl = new Plot(L, { w: 440, h: 440, x: [-1.5, 1.5], y: [-1.5, 1.5], title: "Occupied states (blue) and Fermi contour", xTicks: 0.5, yTicks: 0.5, margin: { l: 34, r: 26, t: 34, b: 26 } }), st = el("div", "", R), vd = el("div", "", R);
    pl.svg.classList.add("square");
    note(R, "The square is one Brillouin zone, with a little of its neighbours around it. Few electrons fill a small circle around the centre. Near half filling the contour touches the zone edge and changes from closed around the centre to closed around the corner: from electron-like to hole-like. Units: π/a.");
    const M = 150, g = linspace(-1.5, 1.5, M);
    function draw() {
      const mu = levelFor(s.n, s.tp), Z = g.map((y) => g.map((x) => band(x * Math.PI, y * Math.PI, s.tp) - mu));
      pl.clear(); pl.heat(g, g, Z.map((r) => r.map((v) => 1 / (1 + Math.exp(v / 0.05)))), (v) => [15 + 17 * v, 23 + 62 * v, 29 + 98 * v], 1);
      const xs: number[] = [], ys: number[] = [];
      for (let i = 0; i + 1 < M; i++) for (let j = 0; j + 1 < M; j++) { const c: [number, number, number][] = [[g[j], g[i], Z[i][j]], [g[j + 1], g[i], Z[i][j + 1]], [g[j + 1], g[i + 1], Z[i + 1][j + 1]], [g[j], g[i + 1], Z[i + 1][j]]], p: number[][] = []; for (let k = 0; k < 4; k++) { const [x0, y0, a] = c[k], [x1, y1, b] = c[(k + 1) % 4]; if (a < 0 !== b < 0) { const t = a / (a - b); p.push([x0 + t * (x1 - x0), y0 + t * (y1 - y0)]); } } for (let k = 0; k + 1 < p.length; k += 2) { xs.push(p[k][0], p[k + 1][0], NaN); ys.push(p[k][1], p[k + 1][1], NaN); } }
      pl.line(xs, ys, { color: C.pink, width: 2.6 }); pl.line([-1, 1, 1, -1, -1], [-1, -1, 1, 1, -1], { color: C.text, width: 1.5, dash: "5 4" });
      pl.text(0, 0, "Γ", { size: 13, weight: 600 }); pl.text(1, 1.1, "M", { size: 13, weight: 600 }); pl.text(1.1, 0, "X", { size: 13, weight: 600 });
      const vh = band(Math.PI, 0, s.tp), hole = mu > vh, area = hole ? 1 - s.n / 2 : s.n / 2, a = 0.387, Fq = (4135.667 * area) / (a * a);
      { const Q = sheet(s.tp), all = Q[0].flat(); rig.set({ sheets: Q, mu, lo: Math.min(...all), hi: Math.max(...all), id: String(s.tp) }); }
      stats(st, [["Fermi level", `${fmt(mu, 2)} t`, `saddle at X: ${fmt(vh, 2)} t`], ["Area inside the orbit", `${(100 * area).toFixed(0)} % of the zone`, hole ? "around the corner M" : "around the centre Γ"], ["Oscillation frequency", `${(Fq / 1000).toFixed(1)} kT`, "Onsager's rule for a = 3.87 Å, as in cuprates"]]);
      if (Math.abs(mu - vh) < 0.012) verdict(vd, "info", "<b>Right at the change.</b> The contour touches the zone edge and the density of states has a sharp peak."); else verdict(vd, hole ? "lose" : "win", hole ? "<b>Hole-like.</b> The orbit encloses empty states, so the Hall effect has the “wrong” sign." : "<b>Electron-like.</b> The orbit encloses occupied states.");
    }
    draw();
  }
  const s = { F: 600, m: 0.4, T: 2, TD: 3 }, row = controls(p2);
  slider(row, "Frequency F (tesla)", 100, 2000, 10, s.F, (v) => { s.F = v; draw(); });
  slider(row, "Effective mass m*/m", 0.05, 2, 0.01, s.m, (v) => { s.m = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Temperature (K)", 0.1, 20, 0.1, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Dirt (Dingle temperature, K)", 0, 20, 0.5, s.TD, (v) => { s.TD = v; draw(); }, (v) => v.toFixed(1));
  const op = new Plot(p2, { w: 760, h: 300, x: [5, 30], y: [-1, 1], title: "Magnetisation wiggles as the field rises", xLabel: "magnetic field B (T)", yLabel: "signal" });
  const [L, R] = cols(p2, [1, 1]), fp = new Plot(L, { w: 420, h: 280, x: [0, 2500], y: [0, 1], title: "Fourier transform in 1/B", xLabel: "frequency (T)" }), mp = new Plot(R, { w: 420, h: 280, x: [0, 20], y: [0, 1.05], title: "Size at 15 T against temperature", xLabel: "temperature (K)" }), st = el("div", "", p2);
  note(p2, "Each time a Landau level crosses the Fermi energy the metal's properties hiccup. The hiccups are evenly spaced in 1/B, and their frequency gives the area of the Fermi surface. How fast warming kills them gives the electron mass, and how fast low fields kill them gives the purity. This is how Fermi surfaces of real metals are mapped.");
  function draw() {
    const sig = (B: number) => RT(s.m, s.T, B) * RD(s.m, s.TD, B) * Math.sin(2 * Math.PI * (s.F / B - 0.5)), B = Array.from({ length: 4000 }, (_, i) => 1 / (1 / 5 - (i * (1 / 5 - 1 / 30)) / 3999)), y = B.map(sig), top = Math.max(1e-6, ...y.map(Math.abs));
    op.setRange([5, 30], [-top * 1.1, top * 1.1]); op.o.yTicks = false; op.clear(); op.line(B, y, { color: C.cyan, width: 1.6 });
    const n = 4096, re = new Float64Array(n), im = new Float64Array(n), d = (1 / 5 - 1 / 30) / 1024; for (let i = 0; i < 1024; i++) re[i] = sig(1 / (1 / 30 + i * d)) * Math.sin((Math.PI * i) / 1024) ** 2; fft(re, im);
    const f: number[] = [], A: number[] = []; for (let i = 0; i < n / 2; i++) { const q = i / (n * d); if (q > 2500) break; f.push(q); A.push(Math.hypot(re[i], im[i])); } const mx = Math.max(1e-30, ...A), pk = f[A.indexOf(mx)];
    fp.clear(); fp.line(f, A.map((v) => v / mx), { color: C.violet, width: 2.2, fill: "rgba(122,79,176,.12)" });
    const T = linspace(0.02, 20, 200); mp.clear(); mp.line(T, T.map((t) => RT(s.m, t, 15)), { color: C.pink, width: 3 }); mp.point(s.T, RT(s.m, s.T, 15), { color: C.violet, size: 6 });
    const half = bisect((t) => RT(s.m, t, 15) - 0.5, 0.001, 400), Ak = (2 * Math.PI * 1.602176634e-19 * s.F) / 1.054571817e-34 / 1e20;
    stats(st, [["Peak found at", `${pk.toFixed(0)} T`, `you set ${s.F} T`], ["Orbit area", `${Ak.toFixed(4)} Å⁻²`, "A = 2πeF/ħ"], ["Spacing in 1/B", `${sci(1 / s.F, 2)} T⁻¹`, "one Landau level each"], ["Halved by warming to", `${half.toFixed(1)} K`, "heavier electrons fade sooner"]]);
  }
  draw();
}
