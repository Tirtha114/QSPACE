// Energy bands: tight-binding bands with their density of states, and the Kronig–Penney gaps.
import { bench, C, cols, controls, el, linspace, note, Plot, select, slider, stats, tabs } from "../kit";

type Model = { x: number[]; bands: number[][]; ticks: number[]; labels: string[]; centres: number[]; dos: number[]; width: number };
/** Points along straight segments through the Brillouin zone, with the cumulative path length. */
function path(points: [number, number][], nPer: number) {
  const xs: number[] = [], ks: [number, number][] = [], ticks = [0];
  let x0 = 0;
  for (let s = 0; s + 1 < points.length; s++) {
    const [p, q] = [points[s], points[s + 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    for (const u of linspace(0, 1, nPer)) { ks.push([p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])]); xs.push(x0 + u * L); }
    x0 += L; ticks.push(x0);
  }
  return { xs, ks, ticks };
}
/** Histogram of energies over [min, max] in 160 bins, as a normalised density of states. */
function dosOf(grid: Float64Array) {
  let lo = Infinity, hi = -Infinity;
  for (const v of grid) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const nb = 160, w = (hi - lo) / nb, h = new Float64Array(nb);
  for (const v of grid) h[Math.min(nb - 1, Math.floor((v - lo) / w))]++;
  return { centres: Array.from({ length: nb }, (_, i) => lo + (i + 0.5) * w), dos: Array.from(h, (c) => c / (grid.length * w)), width: hi - lo };
}
const cache: Record<string, Model> = {};
/** Bands and DOS for hopping t = 1 (everything scales with t). */
function model(name: string): Model {
  if (cache[name]) return cache[name];
  let out: Model;
  if (name === "1D chain") {
    const k = linspace(-Math.PI, Math.PI, 401), g = new Float64Array(200001);
    for (let i = 0; i < g.length; i++) g[i] = -2 * Math.cos(-Math.PI + (2 * Math.PI * i) / (g.length - 1));
    out = { x: k.map((v) => v / Math.PI), bands: [k.map((v) => -2 * Math.cos(v))], ticks: [-1, 0, 1], labels: ["−π/a", "0", "π/a"], ...dosOf(g) };
  } else if (name === "Square lattice") {
    const e = (kx: number, ky: number) => -2 * (Math.cos(kx) + Math.cos(ky)), n = 600, g = new Float64Array(n * n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g[i * n + j] = e(-Math.PI + (2 * Math.PI * j) / n, -Math.PI + (2 * Math.PI * i) / n);
    const P = path([[0, 0], [Math.PI, 0], [Math.PI, Math.PI], [0, 0]], 120);
    out = { x: P.xs, bands: [P.ks.map(([a, b]) => e(a, b))], ticks: P.ticks, labels: ["Γ", "X", "M", "Γ"], ...dosOf(g) };
  } else {
    // graphene: a1 = (√3/2, 1/2), a2 = (√3/2, −1/2) in units of the lattice constant
    const a1 = [Math.sqrt(3) / 2, 0.5], a2 = [Math.sqrt(3) / 2, -0.5], b1 = [(2 * Math.PI) / Math.sqrt(3), 2 * Math.PI], b2 = [(2 * Math.PI) / Math.sqrt(3), -2 * Math.PI];
    const f = (kx: number, ky: number) => { const p1 = kx * a1[0] + ky * a1[1], p2 = kx * a2[0] + ky * a2[1]; return Math.hypot(1 + Math.cos(p1) + Math.cos(p2), Math.sin(p1) + Math.sin(p2)); };
    const K: [number, number] = [(2 * Math.PI) / Math.sqrt(3), (2 * Math.PI) / 3], M: [number, number] = [b1[0] / 2, b1[1] / 2], P = path([[0, 0], M, K, [0, 0]], 120);
    const n = 600, g = new Float64Array(2 * n * n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const u = j / n, v = i / n, val = f(u * b1[0] + v * b2[0], u * b1[1] + v * b2[1]); g[i * n + j] = val; g[n * n + i * n + j] = -val; }
    const fk = P.ks.map(([a, b]) => f(a, b));
    out = { x: P.xs, bands: [fk, fk.map((v) => -v)], ticks: P.ticks, labels: ["Γ", "M", "K", "Γ"], ...dosOf(g) };
  }
  return (cache[name] = out);
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Tight binding", "Kronig–Penney"], (i) => { if (i === 1) drawKP(); });
  {
    const s = { name: "1D chain", t: 1 };
    /** Energies above the plane of wave vectors, for t = 1. */
    const SH: Record<string, number[][][]> = {}, sheets = (name: string) => (SH[name] ??= (() => { const g = linspace(-1.25 * Math.PI, 1.25 * Math.PI, 81), q = linspace(-6.2, 6.2, 121); if (name === "1D chain") return [g.map(() => g.map((x) => -2 * Math.cos(x)))]; if (name === "Square lattice") return [g.map((y) => g.map((x) => -2 * (Math.cos(x) + Math.cos(y))))]; const f = q.map((y) => q.map((x) => { const a = (Math.sqrt(3) / 2) * x + y / 2, b = (Math.sqrt(3) / 2) * x - y / 2; return Math.hypot(1 + Math.cos(a) + Math.cos(b), Math.sin(a) + Math.sin(b)); })); return [f, f.map((r) => r.map((v) => -v))]; })());
    const rig = bench(p1, () => import("../scenes/band_sheet"), { sheets: sheets(s.name), mu: 0, lo: -2, hi: 2, sea: true, id: s.name }, { title: "The bands as a landscape", line: "Height is energy, the floor is the momentum of the electrons. The water level is that of one electron per atom." });
    const row = controls(p1);
    select(row, "Lattice", ["1D chain", "Square lattice", "Graphene (honeycomb)"], s.name, (v) => { s.name = v; draw(); });
    slider(row, "Hopping t (eV)", 0.5, 3, 0.1, s.t, (v) => { s.t = v; draw(); }, (v) => v.toFixed(1));
    const [L, R] = cols(p1, [0.68, 0.32], true);
    const bp = new Plot(L, { w: 520, h: 430, x: [0, 1], y: [-1, 1], title: " ", yLabel: "energy (eV)" });
    const dp = new Plot(R, { w: 240, h: 430, x: [0, 1], y: [-1, 1], title: " ", xLabel: "DOS (states/eV/site)", yTicks: false, margin: { l: 8, r: 10, t: 34, b: 46 } });
    const st = el("div", "", p1);
    note(p1, "Narrow bands mean small hopping, heavy electrons and a large density of states: the recipe for magnetism and correlation. The square lattice's flat saddle at M gives a logarithmic van Hove peak exactly at half filling; graphene's density of states vanishes linearly at the Dirac points.");
    function draw() {
      const m = model(s.name), t = s.t, lo = -m.width * t * 0.55, hi = m.width * t * 0.55;
      bp.o.title = `${s.name}: bands along high-symmetry lines and density of states`;
      bp.o.xTicks = m.ticks.map((v, i) => ({ v, label: m.labels[i] }));
      bp.setRange([m.x[0], m.x[m.x.length - 1]], [lo, hi]); bp.clear();
      for (const tk of m.ticks) bp.vline(tk, { color: C.muted, width: 1, dash: "2 3" });
      m.bands.forEach((b, i) => bp.line(m.x, b.map((v) => v * t), { color: i % 2 ? C.pink : C.cyan, width: 3 }));
      const dos = m.dos.map((v) => v / t), ce = m.centres.map((v) => v * t);
      dp.setRange([0, Math.max(...dos) * 1.05], [lo, hi]); dp.clear();
      dp.poly([0, ...dos, 0], [ce[0], ...ce, ce[ce.length - 1]], { fill: "rgba(122,79,176,.12)" });
      dp.line(dos, ce, { color: C.violet, width: 2 });
      const extra: Record<string, [string, string, string]> = { "1D chain": ["Effective mass at band bottom", "ħ²/2ta²", "1D van Hove divergences at the edges"], "Square lattice": ["Van Hove singularity", "E = 0 (M point)", "logarithmic peak at half filling"], "Graphene (honeycomb)": ["Dirac points", "at K and K′", `v_F = 3ta_cc/2ħ ≈ ${(0.3236 * t).toFixed(2)}×10⁶ m/s`] };
      { const Q = sheets(s.name), all = Q.flat(2), m0 = Math.max(...all.map(Math.abs)); rig.set({ sheets: Q, mu: 0, lo: -m0, hi: m0, id: s.name }); }
      stats(st, [["Bandwidth", `${(m.width * t).toFixed(2)} eV`, "2zt for z neighbours"], extra[s.name], ["Hopping", `${t.toFixed(1)} eV`, "overlap of neighbouring orbitals"]]);
    }
    draw();
  }
  let P = 3;
  slider(controls(p2), "Barrier strength P", 0, 10, 0.1, P, (v) => { P = v; drawKP(); }, (v) => v.toFixed(1));
  const [L2, R2] = cols(p2, [1, 1]);
  const rp = new Plot(L2, { w: 420, h: 430, x: [0, 4], y: [-3, 6], title: "cos ka = cos qa + P sin(qa)/qa", xLabel: "qa/π" });
  const kp = new Plot(R2, { w: 420, h: 430, x: [-1, 1], y: [0, (4 * Math.PI) ** 2], title: "bands E(k) in the reduced zone", xLabel: "ka/π", yLabel: "E (ħ²/2ma²)" });
  const st2 = el("div", "", p2);
  note(p2, "Wherever the right-hand side leaves the strip between −1 and +1 no Bloch wave exists: a band gap. Gaps open at the zone boundary, where the free-electron parabolas (dotted) cross, and widen as the barriers grow, until the bands shrink to the discrete levels of isolated wells.");
  const qa = linspace(1e-4, 4 * Math.PI, 6000), E = qa.map((q) => q * q), free = linspace(-1, 1, 200);
  function drawKP() {
    if (!p2.classList.contains("on")) return;
    const rhs = qa.map((q) => Math.cos(q) + (P * Math.sin(q)) / q), allowed = rhs.map((v) => Math.abs(v) <= 1), ka = rhs.map((v, i) => (allowed[i] ? Math.acos(Math.max(-1, Math.min(1, v))) / Math.PI : NaN));
    rp.clear();
    for (const y of [1, -1]) rp.hline(y, { color: C.pink });
    rp.line(qa.map((q) => q / Math.PI), rhs, { color: C.cyan, width: 2 });
    kp.clear();
    for (let n = -2; n <= 2; n++) kp.line(free, free.map((x) => (Math.PI * (x + 2 * n)) ** 2), { color: C.muted, width: 1, dash: "2 3" });
    kp.line(ka, E, { color: C.violet, width: 3 }); kp.line(ka.map((v) => -v), E, { color: C.violet, width: 3 });
    // the original lab pairs successive band edges, so its "first gap" is the first allowed band's span
    const edges: number[] = [];
    for (let i = 0; i + 1 < allowed.length; i++) if (allowed[i] !== allowed[i + 1]) edges.push(i);
    const g1 = edges.length >= 2 ? (E[edges[1]] - E[edges[0]]).toFixed(2) : "—", first = allowed.indexOf(true);
    stats(st2, [["First gap", `${g1} ħ²/2ma²`, "opens at ka = π"], ["Lowest band bottom", E[first].toFixed(2), "rises with P"], ["Limit P → ∞", "flat bands", "isolated wells: tight binding"]]);
  }
}
