// Demagnetising fields: how shape decides the field inside a magnet, and how it tilts the hysteresis loop.
import { C, Plot, bench, cols, controls, el, linspace, note, select, slider, stats, tabs, verdict } from "../kit";
import { SI, bisect } from "../solid";

/** Demagnetising factor along the symmetry axis of a spheroid with aspect ratio m = length/width. */
export function nAxis(m: number): number {
  if (Math.abs(m - 1) < 1e-3) return 1 / 3 - (4 / 15) * (m - 1);
  if (m > 1) { const q = Math.sqrt(m * m - 1); return ((m / q) * Math.log(m + q) - 1) / (m * m - 1); }
  const q = Math.sqrt(1 - m * m); return (1 - (m / q) * Math.acos(m)) / (q * q);
}
// saturation magnetisation (kA/m)
const MAT: Record<string, number> = { Iron: 1710, Cobalt: 1420, Nickel: 485, Magnetite: 480, "Nd₂Fe₁₄B": 1280 };
// permanent magnets: remanence μ₀M_r (T), coercivity μ₀H_c of the magnetisation (T)
const PM: Record<string, [number, number]> = { "Neodymium (NdFeB)": [1.3, 1.2], "Samarium–cobalt": [1.05, 1.9], Ferrite: [0.4, 0.3], Alnico: [1.25, 0.07] };
/** Intrinsic magnetisation μ₀M (T) against the field inside, upper branch (falling field). */
export const upper = (H: number, Mr: number, Hc: number) => { const w = Hc * 0.12 + 0.004; return Mr * Math.tanh((H + Hc) / w) / Math.tanh(Hc / w); };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Shape and the field inside", "Magnets that work against themselves"]);
  {
    const s = { m: "Iron", q: 1 };
    const rig = bench(p1, () => import("../scenes/magnet_body"), { mode: "shape" as const, q: 1, psi: 0, N: 1 / 3 }, { title: "Shape decides", line: "Dots: magnetic poles on the surface. Together they push back against the magnetisation." });
    const row = controls(p1);
    select(row, "Material", Object.keys(MAT), s.m, (v) => { s.m = v; draw(); });
    slider(row, "Length / width of the body", -1.3, 1.3, 0.01, 0, (v) => { s.q = 10 ** v; draw(); }, (v) => (10 ** v).toFixed(2));
    const [L, R] = cols(p1, [1, 1.1]);
    const bp = new Plot(L, { w: 420, h: 360, x: [-1.75, 1.75], y: [-1.377, 1.377], title: "A uniformly magnetised body", xTicks: false, yTicks: false, zero: false, grid: false, margin: { l: 8, r: 8, t: 34, b: 8 } });
    const np = new Plot(R, { w: 440, h: 360, x: [0.05, 20], y: [0, 1.02], xLog: true, title: "Demagnetising factor along the axis", xLabel: "length / width", xTicks: [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20].map((v) => ({ v, label: String(v) })) });
    const st = el("div", "", p1);
    note(p1, "Where the magnetisation meets the surface it leaves unpaired poles, and these make a field inside that points against the magnetisation. A flat plate has large poles close together, so the opposing field is as strong as it can be. A long needle has tiny poles far apart, so it is almost free of it. That is why compass needles are long and why thin films prefer to be magnetised in their plane.");
    const g = Array.from({ length: 200 }, (_, i) => 0.05 * 400 ** (i / 199)), y = g.map(nAxis);
    function draw() {
      const M = MAT[s.m] * 1e3, N = nAxis(s.q); rig.set({ q: s.q, N }); const Np = (1 - N) / 2, a = s.q >= 1 ? 1.08 : 1.08 * s.q, b = s.q >= 1 ? 1.08 / s.q : 1.08, t = linspace(0, 2 * Math.PI, 120);
      bp.clear(); bp.poly(t.map((u) => a * Math.cos(u)), t.map((u) => b * Math.sin(u)), { fill: "rgba(181,84,122,.16)", color: C.ink2 });
      const n = b > 0.4 ? 3 : 1; for (let i = 0; i < n; i++) { const h = n === 1 ? 0 : (i - 1) * b * 0.5, half = 0.62 * a * Math.sqrt(1 - (h / b) ** 2); bp.arrow(-half, h + 0.05 * Math.min(b, 1), half, h + 0.05 * Math.min(b, 1), { color: C.violet, width: 2.6 }); if (N * half > 0.03) bp.arrow(half * N, h - 0.12 * Math.min(b, 1), -half * N, h - 0.12 * Math.min(b, 1), { color: C.pink, width: 2.2 }); }
      for (const u of linspace(-1.1, 1.1, 7)) { bp.text(a * Math.cos(u) + 0.13, b * Math.sin(u), "+", { color: C.red, size: 15, weight: 700 }); bp.text(-a * Math.cos(u) - 0.13, b * Math.sin(u), "−", { color: C.cyan, size: 15, weight: 700 }); }
      bp.legend([{ label: "magnetisation M", color: C.violet }, { label: "opposing field H_d", color: C.pink }], "tl");
      np.clear(); np.line(g, y, { color: C.cyan, width: 3 }); np.hline(1 / 3, { color: C.muted, label: "sphere: 1/3" }); np.point(s.q, N, { color: C.violet, size: 7 });
      const K = 0.5 * SI.mu0 * (Np - N) * M * M;
      stats(st, [["Factor along the axis", N.toFixed(4), `across it: ${Np.toFixed(4)}; all three add to 1`], ["Opposing field μ₀H_d", `${(SI.mu0 * N * M).toFixed(3)} T`, `μ₀M = ${(SI.mu0 * M).toFixed(2)} T`], ["Field B inside", `${(SI.mu0 * M * (1 - N)).toFixed(3)} T`, "B = μ₀(M + H_d)"], ["Shape anisotropy", `${Math.abs(K / 1e3).toFixed(0)} kJ/m³`, Math.abs(K) < 500 ? "a sphere has no preferred direction" : K > 0 ? "prefers to point along the axis" : "prefers to lie across the axis"]]);
    }
    draw();
  }
  const s = { n: "Neodymium (NdFeB)", q: 1 }, row = controls(p2);
  select(row, "Magnet", Object.keys(PM), s.n, (v) => { s.n = v; draw(); });
  slider(row, "Length / width", -1, 1.2, 0.01, 0, (v) => { s.q = 10 ** v; draw(); }, (v) => (10 ** v).toFixed(2));
  const [L, R] = cols(p2, [1, 1]);
  const lp = new Plot(L, { w: 420, h: 360, x: [-3, 3], y: [-1.6, 1.6], title: "Loop of the material and of the body", xLabel: "applied field μ₀H (T)", yLabel: "μ₀M (T)" });
  const dp = new Plot(R, { w: 420, h: 360, x: [-1.6, 0], y: [0, 1.6], title: "Working point of a free-standing magnet", xLabel: "field inside μ₀H (T)", yLabel: "B (T)" }), st = el("div", "", p2), vd = el("div", "", p2);
  note(p2, "The body's own field is subtracted from the applied one, so the same material gives a steep loop as a needle and a slanted loop as a disc. With no applied field the magnet sits where its B–H curve crosses the load line fixed by its shape. If that crossing lies past the knee of the curve, the magnet loses strength for good. Alnico must be made long for this reason; neodymium can be a coin.");
  function draw() {
    const [Mr, Hc] = PM[s.n], N = nAxis(s.q), H = linspace(-3, 3, 900), up = H.map((h) => upper(h, Mr, Hc)), lim = Math.min(3, Math.max(0.5, Hc * 1.35 + N * Mr));
    lp.setRange([-lim, lim], [-Mr * 1.25, Mr * 1.25]); lp.clear(); const dn = H.map((h) => -upper(-h, Mr, Hc));
    lp.line(H, up, { color: C.muted, width: 2, dash: "5 4" }); lp.line(H, dn, { color: C.muted, width: 2, dash: "5 4" }); lp.line(H.map((h, i) => h + N * up[i]), up, { color: C.violet, width: 2.8 }); lp.line(H.map((h, i) => h + N * dn[i]), dn, { color: C.violet, width: 2.8 });
    lp.legend([{ label: "material", color: C.muted, dash: "5 4" }, { label: "this shape", color: C.violet }], "tl");
    // free-standing: H = −N M(H); the solution nearest zero field on the upper branch
    const h0 = bisect((h) => h + N * upper(h, Mr, Hc), -Hc - 0.5, 0), M0 = upper(h0, Mr, Hc), B0 = M0 + h0, bmax = Math.max(...H.map((h, i) => (h < 0 && up[i] + h > 0 ? -h * (up[i] + h) : 0)));
    const xl = Math.max(0.3, Math.min(1.7, Mr * 1.15)); dp.setRange([-xl, 0], [0, Mr * 1.15]); dp.clear(); dp.poly([h0, 0, 0, h0], [0, 0, Math.max(0, B0), Math.max(0, B0)], { fill: "rgba(42,143,102,.16)" }); dp.line(H.filter((h) => h <= 0), H.map((h, i) => up[i] + h).filter((_, i) => H[i] <= 0), { color: C.cyan, width: 3 });
    dp.line([0, -N * Mr * 1.4], [0, (1 - N) * Mr * 1.4], { color: C.amber, width: 2, dash: "6 4" }); dp.point(h0, B0, { color: C.pink, size: 7 }); dp.legend([{ label: "B–H curve", color: C.cyan }, { label: "load line", color: C.amber, dash: "6 4" }], "tl");
    const k = 1000 / (4 * Math.PI * 1e-7) / 1e6; // T² → kJ/m³
    stats(st, [["Demagnetising factor", N.toFixed(3), "from the shape alone"], ["Field in the magnet B", `${B0.toFixed(2)} T`, `remanence ${Mr} T`], ["Energy product used", `${(-h0 * B0 * k).toFixed(0)} kJ/m³`, "green rectangle"], ["Best possible", `${(bmax * k).toFixed(0)} kJ/m³`, "for this material"]]);
    const keep = M0 / Mr; if (keep > 0.9) verdict(vd, "win", "<b>Safe shape.</b> The magnet keeps nearly all its magnetisation against its own field."); else verdict(vd, "lose", `<b>It demagnetises itself.</b> Only ${(100 * keep).toFixed(0)}% of the magnetisation is left. Make it longer.`);
  }
  draw();
}
