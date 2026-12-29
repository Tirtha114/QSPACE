// Pairing symmetry: the gap around the Fermi surface, what thermometers see, and the corner-junction test.
import { C, Plot, bench, cols, controls, el, linspace, note, plane, select, slider, stats, tabs, verdict } from "../kit";
import { KB } from "../solid";

/** Gap shape g(θ), its ratio Δ₀/k_BT_c in weak coupling (Δ₀ the largest gap), and a description. */
export const GAPS: Record<string, { g: (t: number) => number; r: number; ex: string }> = {
  "s-wave": { g: () => 1, r: 1.764, ex: "aluminium, lead, niobium" }, "d-wave (x² − y²)": { g: (t) => Math.cos(2 * t), r: 2.14, ex: "cuprates such as YBCO" },
  "Uneven s-wave": { g: (t) => (1 + 0.6 * Math.cos(4 * t)) / 1.6, r: 2.0, ex: "some layered compounds" }, "Extended s with nodes": { g: (t) => (0.4 + Math.cos(4 * t)) / 1.4, r: 2.1, ex: "proposed for some iron-based metals" },
};
/** Density of states N(E)/N₀ at e = E/Δ₀ with broadening gam. */
export function dos(name: string, e: number, gam = 0.005, n = 720): number { const g = GAPS[name].g; let s = 0; for (let i = 0; i < n; i++) { const d = g((2 * Math.PI * (i + 0.5)) / n), a = e * e - gam * gam - d * d, b = 2 * e * gam, m = Math.sqrt((Math.hypot(a, b) + a) / 2), k = b === 0 ? Math.sqrt(Math.max(0, -a)) : b / (2 * m || 1e-300); s += (e * m + gam * k) / (m * m + k * k); } return s / n; }
/** Fraction of electrons still superconducting at t = T/T_c: one minus the Yosida function averaged over the Fermi surface. */
export function rhoS(name: string, t: number): number {
  if (t >= 1) return 0; const { g, r } = GAPS[name], x0 = (r * Math.tanh(1.74 * Math.sqrt(1 / t - 1))) / t, n = 360; let s = 0;
  for (let i = 0; i < n; i++) { const d2 = (x0 * g((2 * Math.PI * (i + 0.5)) / n)) ** 2; if (d2 > 1600) continue; for (let j = 0; j < 80; j++) s += 0.5 / Math.cosh(0.5 * Math.sqrt(((j + 0.5) * 0.25) ** 2 + d2)) ** 2; }
  return Math.max(0, 1 - (s * 0.25) / n);
}
/** Critical current of a corner junction whose two faces differ in phase by δ, at flux f = Φ/Φ₀. */
export function corner(f: number, del: number) { const q = Math.PI * f, half = (a: number, b: number): [number, number] => { const N = 60; let x = 0, y = 0; for (let i = 0; i < N; i++) { const u = a + ((b - a) * (i + 0.5)) / N, p = 2 * q * u + (u > 0 ? del : 0); x += Math.cos(p); y += Math.sin(p); } return [(x * (b - a)) / N, (y * (b - a)) / N]; }, [a, b] = half(-0.5, 0), [c, d] = half(0, 0.5); return Math.hypot(a + c, b + d); }
const CUP: Record<string, number> = { "La₂₋ₓSrₓCuO₄": 38, "YBa₂Cu₃O₇": 93, "Bi₂Sr₂CaCu₂O₈": 95, "HgBa₂Ca₂Cu₃O₈": 135 };

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Shape of the gap", "The corner test", "Doping a cuprate"]);
  {
    const s = { n: "d-wave (x² − y²)", t: 0.2 };
    const rig = bench(p1, () => import("../scenes/lobes"), { kind: "gap" as const, r: [] as number[], sign: [] as number[], warm: 0.2 }, { title: "The shape of the gap", line: "How hard a pair is to break, by direction. Sparks: electrons shaken loose where the gap is thin." });
    const row = controls(p1);
    select(row, "Pairing", Object.keys(GAPS), s.n, (v) => { s.n = v; draw(); }); slider(row, "Temperature T/T_c", 0.02, 1, 0.01, s.t, (v) => { s.t = v; mark(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1, 1.15]), gp = plane(L, 1.35, "Gap around the Fermi surface", 400), dp = new Plot(R, { w: 440, h: 300, x: [0, 2], y: [0, 3], title: "States available at each energy", xLabel: "E/Δ₀", yLabel: "N(E)/N₀" }), rp = new Plot(p1, { w: 760, h: 260, x: [0, 1], y: [0, 1.05], title: "Electrons still superconducting as it warms", xLabel: "T/T_c", yLabel: "ρ_s" }), st = el("div", "", p1);
    note(p1, "The coloured curve lies outside or inside the dashed Fermi circle by the size of the gap; blue and pink mark opposite signs of the pair wave. An s-wave gap is open everywhere, so nothing can be excited at low energy and the curves start flat. A d-wave gap vanishes along the diagonals. Electrons there can be excited by the faintest warmth, so the superconducting fraction falls in a straight line from the start. That straight line, seen in YBCO in 1993, was early evidence for d-wave pairing.");
    const th = linspace(0, 2 * Math.PI, 361), e = linspace(0, 2, 220), T = linspace(0.02, 1, 50), memo: Record<string, [number[], number[]]> = {}; let cur: [number[], number[]];
    function draw() {
      const { g } = GAPS[s.n], fine = linspace(0, 2 * Math.PI, 181); rig.set({ r: fine.map((t) => Math.abs(g(t))), sign: fine.map((t) => (g(t) >= 0 ? 1 : -1)) }); gp.clear(); gp.circle(0, 0, 0.8); const rad = (t: number) => 0.8 + 0.42 * Math.abs(g(t));
      for (const [sg, col] of [[1, C.cyan], [-1, C.pink]] as [number, string][]) { const on = th.map((t) => g(t) * sg > -1e-9); gp.line(th.map((t, i) => (on[i] ? rad(t) * Math.cos(t) : NaN)), th.map((t, i) => (on[i] ? rad(t) * Math.sin(t) : NaN)), { color: col, width: 3.4 }); }
      gp.text(0, 0, s.n.split(" (")[0], { size: 15, weight: 600 }); cur = memo[s.n] ??= [e.map((x) => dos(s.n, x, 0.012)), T.map((t) => rhoS(s.n, t))];
      dp.setRange([0, 2], [0, Math.min(6, Math.max(2.5, Math.max(...cur[0]) * 1.1))]); dp.clear(); dp.hline(1, { color: C.muted, label: "normal metal" }); dp.line(e, cur[0], { color: C.violet, width: 3 }); mark();
    }
    function mark() {
      rig.set({ warm: s.t });
      const r = rhoS(s.n, s.t), mn = Math.min(...th.map((t) => Math.abs(GAPS[s.n].g(t)))); rp.clear(); rp.line([0, ...T], [1, ...cur[1]], { color: C.green, width: 3 }); if (s.n.startsWith("d")) rp.line([0, 0.6], [1, 1 - (0.6 * 2 * Math.LN2) / 2.14], { color: C.amber, dash: "5 4", width: 1.8 }); rp.point(s.t, r, { color: C.pink, size: 6 });
      stats(st, [["Smallest gap", mn < 0.01 ? "zero: it has nodes" : `${(100 * mn).toFixed(0)} % of Δ₀`, `found in ${GAPS[s.n].ex}`], ["Largest gap Δ₀", `${GAPS[s.n].r.toFixed(2)} k_BT_c`, "weak-coupling estimate"], ["Superconducting fraction", r > 0.9999 ? "over 99.99 %" : `${(100 * r).toFixed(1)} %`, `at T = ${s.t.toFixed(2)} T_c`], ["At low temperature it falls", s.n.startsWith("d") || mn < 0.01 ? "in a straight line" : "exponentially slowly", s.n.startsWith("d") ? "slope 2 ln 2 · k_BT/Δ₀ (dashed)" : mn < 0.01 ? "gap nodes" : "nothing below the gap"]]);
    }
    draw();
  }
  {
    let del = 1; const row = controls(p2); slider(row, "Sign change between the two faces, δ/π", 0, 1, 0.01, del, (v) => { del = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p2, [1, 1.6]), cp = new Plot(L, { w: 300, h: 330, x: [-1.4, 1.4], y: [-1.27, 1.4], title: "A corner of the crystal", xTicks: false, yTicks: false, zero: false, grid: false, margin: { l: 6, r: 6, t: 34, b: 6 } }), fp = new Plot(R, { w: 480, h: 330, x: [-4, 4], y: [0, 1.05], title: "Critical current against magnetic flux", xLabel: "Φ/Φ₀", yLabel: "I_c / I₀" }), st = el("div", "", p2), vd = el("div", "", p2);
    note(p2, "Glue an ordinary superconductor around the corner of a crystal. One face looks along x, the other along y. In a d-wave crystal the pair wave has opposite signs in those directions, so with no field the two currents cancel. The usual peak at zero flux turns into a dip. Wollman, Van Harlingen and others saw this dip in YBCO in 1993–95: a direct look at the sign.");
    const f = linspace(-4, 4, 401);
    function draw() {
      cp.clear(); cp.poly([-1, 0.4, 0.4, -1], [-1, -1, 0.4, 0.4], { fill: "#e7e1f1", color: C.ink2 }); cp.line([0.52, 0.52, -1], [-1, 0.52, 0.52], { color: C.amber, width: 12 }); const lobe = (a0: number, col: string) => { const t = linspace(-Math.PI / 4, Math.PI / 4, 50); cp.poly(t.map((u) => -0.3 + 0.5 * Math.cos(2 * u) * Math.cos(u + a0)), t.map((u) => -0.3 + 0.5 * Math.cos(2 * u) * Math.sin(u + a0)), { fill: col, opacity: 0.75 }); };
      lobe(0, C.cyan); lobe(Math.PI, C.cyan); lobe(Math.PI / 2, del > 0.5 ? C.pink : C.cyan); lobe(-Math.PI / 2, del > 0.5 ? C.pink : C.cyan); cp.text(-0.2, 0.95, "ordinary superconductor", { size: 12, color: C.amber, weight: 600 }); cp.text(0.95, -0.3, "face x", { size: 12 }); cp.text(-0.6, 0.75, "face y", { size: 12 });
      const y = f.map((v) => corner(v, del * Math.PI)); fp.clear(); fp.line(f, f.map((v) => corner(v, 0)), { color: C.muted, dash: "4 4", width: 1.6 }); fp.line(f, y, { color: C.cyan, width: 3 }); fp.legend([{ label: "this junction", color: C.cyan }, { label: "ordinary s-wave", color: C.muted, dash: "4 4" }]);
      stats(st, [["Current at zero flux", `${(100 * corner(0, del * Math.PI)).toFixed(0)} %`, "|cos(δ/2)| of the full value"], ["Largest current", `${(100 * Math.max(...y)).toFixed(0)} %`, `at Φ = ${Math.abs(f[y.indexOf(Math.max(...y))]).toFixed(2)} Φ₀`]]);
      if (del > 0.9) verdict(vd, "win", "<b>Dip at zero field.</b> The pair wave changes sign between the faces: d-wave."); else if (del < 0.1) verdict(vd, "info", "<b>Peak at zero field.</b> Both faces agree in sign: s-wave."); else verdict(vd, "info", "<b>A mixture.</b> The pattern leans to one side, a sign of broken time-reversal symmetry.");
    }
    draw();
  }
  const s = { c: "YBa₂Cu₃O₇", p: 0.16 }, row = controls(p3);
  select(row, "Compound", Object.keys(CUP), s.c, (v) => { s.c = v; draw(); }); slider(row, "Holes per copper atom p", 0, 0.3, 0.005, s.p, (v) => { s.p = v; draw(); }, (v) => v.toFixed(3));
  const pd = new Plot(p3, { w: 760, h: 400, x: [0, 0.3], y: [0, 400], title: "Schematic phase diagram", xLabel: "holes per copper atom p", yLabel: "temperature (K)" }), st = el("div", "", p3), vd = el("div", "", p3);
  note(p3, "With no holes every copper site holds one electron, and they repel so strongly that none can move: an insulating antiferromagnet. Take out a few percent and that order melts. Then superconductivity appears, strongest near p = 0.16, and vanishes again near 0.27. The dome is an empirical formula that fits many cuprates. The other lines are only sketched: their exact course, and what the pseudogap is, are still argued about.");
  function draw() {
    const Tm = CUP[s.c], Tc = (p: number) => Math.max(0, Tm * (1 - 82.6 * (p - 0.16) ** 2)), x = linspace(0, 0.3, 301), an = x.map((p) => (p < 0.02 ? 325 * Math.sqrt(1 - p / 0.02) : 0)), pg = x.map((p) => (p > 0.03 && p < 0.19 ? 380 * (1 - p / 0.19) : NaN));
    pd.clear(); pd.poly([...x.filter((p) => p <= 0.021), 0], [...an.filter((_, i) => x[i] <= 0.021), 0], { fill: "rgba(209,73,91,.25)", color: C.pink }); pd.poly([0.05, ...x.filter((p) => p > 0.05 && p < 0.27), 0.27], [0, ...x.filter((p) => p > 0.05 && p < 0.27).map(Tc), 0], { fill: "rgba(31,111,168,.25)", color: C.cyan }); pd.line(x, pg, { color: C.amber, width: 2, dash: "7 5" });
    pd.text(0.024, 372, "antiferromagnet", { size: 12, color: C.pink, anchor: "start" }); pd.text(0.16, Math.max(12, Tm * 0.4), "superconductor", { size: 13, color: C.cyan, weight: 600 }); pd.text(0.11, 225, "pseudogap (sketch)", { size: 12, color: C.amber, anchor: "start" }); pd.text(0.25, 250, "metal", { size: 13, color: C.ink2 }); pd.vline(s.p, { color: C.violet }); const t = Tc(s.p); if (t > 0) pd.point(s.p, t, { color: C.violet, size: 7 });
    stats(st, [["Critical temperature", t > 0 ? `${t.toFixed(0)} K` : "none", `best for this compound: ${Tm} K`], ["Largest gap, d-wave estimate", t > 0 ? `${(2.14 * KB * t * 1000).toFixed(0)} meV` : "—", "2.14 k_BT_c; experiments find more"], ["Liquid nitrogen (77 K)", t > 77 ? "cold enough" : "too warm", "why these materials matter"]]);
    verdict(vd, t > 0 ? "win" : "info", s.p < 0.02 ? "<b>Mott insulator with antiferromagnetic order.</b>" : t <= 0 ? (s.p < 0.1 ? "<b>Too few holes.</b> A poor, puzzling metal." : "<b>Too many holes.</b> An ordinary metal.") : s.p < 0.155 ? "<b>Underdoped superconductor.</b>" : s.p > 0.165 ? "<b>Overdoped superconductor.</b>" : "<b>Optimal doping.</b> The highest T_c this compound can reach.");
  }
  draw();
}
