// Andreev reflection: conductance of a normal–superconductor contact (BTK), and the bound states behind the Josephson current.
import { C, Plot, cols, controls, el, linspace, note, slider, stats, tabs, verdict } from "../kit";

/** Normalised zero-temperature conductance of an interface at e = E/Δ, barrier Z, current polarisation P (Mazin–Golubov–Nadgorny). */
export function btk(e: number, Z: number, P = 0): number {
  const x = Math.abs(e), z2 = Z * Z, gN = 1 / (1 + z2);
  if (x < 1) { const b2 = (x * x) / (1 - x * x), u = (2 * (1 + b2)) / (b2 + (1 + 2 * z2) ** 2); return ((1 - P) * u) / gN; }
  if (x === 1) return ((1 - P) * 2) / gN;
  const b = x / Math.sqrt(x * x - 1); return ((1 - P) * ((2 * b) / (1 + b + 2 * z2)) + P * ((4 * b) / ((1 + b) ** 2 + 4 * z2))) / gN;
}
/** Probabilities of Andreev reflection A and ordinary reflection B for unpolarised electrons. */
export function probs(e: number, Z: number): [number, number] {
  const x = Math.abs(e), z2 = Z * Z;
  if (x < 1) { const A = 1 / (x * x + (1 - x * x) * (1 + 2 * z2) ** 2); return [A, 1 - A]; }
  const q = Math.sqrt(x * x - 1) / x, u2 = 0.5 * (1 + q), v2 = 1 - u2, g = u2 + z2 * (u2 - v2); return [(u2 * v2) / (g * g), ((u2 - v2) ** 2 * z2 * (1 + z2)) / (g * g)];
}
/** Thermal average with −df/dE; t = k_BT/Δ. */
export function smear(V: number, t: number, f: (e: number) => number) { if (t < 1e-3) return f(V); let s = 0, w = 0; for (let i = -300; i <= 300; i++) { const y = i / 30, k = 1 / (4 * Math.cosh(y / 2) ** 2); s += k * f(V + y * t); w += k; } return s / w; }
/** Andreev level E/Δ and its supercurrent in units of eΔ/ħ at phase φ, transparency τ, temperature t = k_BT/Δ. */
export function abs(phi: number, tau: number, t: number): [number, number] { const E = Math.sqrt(Math.max(1e-12, 1 - tau * Math.sin(phi / 2) ** 2)); return [E, ((tau * Math.sin(phi)) / (2 * E)) * (t < 1e-3 ? 1 : Math.tanh(E / (2 * t)))]; }

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Through the interface", "Bound states and supercurrent"]);
  {
    const s = { Z: 0, t: 0.05, P: 0 }, row = controls(p1);
    slider(row, "Barrier strength Z", 0, 4, 0.05, s.Z, (v) => { s.Z = v; draw(); }, (v) => v.toFixed(2)); slider(row, "Temperature k_BT/Δ", 0, 0.5, 0.01, s.t, (v) => { s.t = v; draw(); }, (v) => v.toFixed(2)); slider(row, "Spin polarisation of the metal", 0, 1, 0.01, s.P, (v) => { s.P = v; draw(); }, (v) => `${(100 * v).toFixed(0)}%`);
    const gp = new Plot(p1, { w: 760, h: 340, x: [-3, 3], y: [0, 2.2], title: "Conductance, compared with the same contact when nothing superconducts", xLabel: "voltage eV/Δ", yLabel: "G / G_N" }), pp = new Plot(p1, { w: 760, h: 260, x: [0, 3], y: [0, 1.45], title: "What happens to one incoming electron (no polarisation, T = 0)", xLabel: "energy E/Δ", yLabel: "probability" }), st = el("div", "", p1), vd = el("div", "", p1);
    note(p1, "An electron with energy inside the gap cannot enter the superconductor alone. At a clean contact it takes a second electron with it, makes a pair, and leaves a hole that runs back the way it came. Two charges cross instead of one, so the conductance doubles. Add a barrier and pairs seldom get through: only the bare density of states is left, which is how the gap is measured by tunnelling. If all electrons have the same spin no partner can be found, and the doubling turns to zero.");
    const V = linspace(-3, 3, 361), E = linspace(0, 3, 400);
    function draw() {
      const g = V.map((v) => smear(v, s.t, (e) => btk(e, s.Z, s.P))); gp.setRange([-3, 3], [0, Math.max(2.2, Math.min(6, Math.max(...g) * 1.1))]); gp.clear(); gp.hline(1, { color: C.muted }); gp.vline(1, { color: C.amber, label: "Δ" }); gp.vline(-1, { color: C.amber }); gp.line(V, g, { color: C.cyan, width: 3 });
      const q = E.map((e) => probs(e, s.Z)); pp.clear(); pp.line(E, q.map((v) => v[0]), { color: C.pink, width: 3 }); pp.line(E, q.map((v) => v[1]), { color: C.violet, width: 2.4, dash: "6 4" }); pp.line(E, q.map((v) => 1 - v[0] - v[1]), { color: C.green, width: 2.4 }); pp.legend([{ label: "comes back as a hole (Andreev)", color: C.pink }, { label: "bounces back", color: C.violet, dash: "6 4" }, { label: "enters as a quasiparticle", color: C.green }]);
      const z = smear(0, s.t, (e) => btk(e, s.Z, s.P));
      stats(st, [["Conductance at zero voltage", `${z.toFixed(3)} G_N`, s.Z === 0 ? "2(1 − P) for a clean, cold contact" : "suppressed by the barrier"], ["Barrier lets through", `${(100 / (1 + s.Z * s.Z)).toFixed(0)} %`, "1/(1 + Z²) in the normal state"], ["Spin polarisation from a clean contact", `${(100 * Math.max(0, 1 - btk(0, 0, s.P) / 2)).toFixed(0)} %`, "read off as 1 − G(0)/2G_N"]]);
      if (s.P > 0.95) verdict(vd, "lose", "<b>Half-metal.</b> Every electron has the same spin, so no pairs can form and nothing flows inside the gap."); else if (z > 1.2) verdict(vd, "win", "<b>Andreev regime.</b> More current than the normal metal allows: charge crosses two at a time."); else if (s.Z > 1.5) verdict(vd, "info", "<b>Tunnelling regime.</b> The curve is now a picture of the superconductor's density of states."); else verdict(vd, "info", "<b>In between.</b> Real contacts are fitted with Z, P and Δ together.");
    }
    draw();
  }
  const s = { tau: 0.9, t: 0.05, phi: 0.6 }, row = controls(p2);
  slider(row, "Transparency τ", 0.02, 1, 0.01, s.tau, (v) => { s.tau = v; draw(); }, (v) => v.toFixed(2)); slider(row, "Temperature k_BT/Δ", 0, 0.5, 0.01, s.t, (v) => { s.t = v; draw(); }, (v) => v.toFixed(2)); slider(row, "Phase difference φ/π", 0, 2, 0.01, s.phi, (v) => { s.phi = v; draw(); }, (v) => v.toFixed(2));
  const [L, R] = cols(p2, [1, 1]), ep = new Plot(L, { w: 420, h: 340, x: [0, 2], y: [-1.15, 1.15], title: "Energy levels trapped in the junction", xLabel: "φ/π", yLabel: "E/Δ" }), ip = new Plot(R, { w: 420, h: 340, x: [0, 2], y: [-1.1, 1.1], title: "Supercurrent they carry", xLabel: "φ/π", yLabel: "I (eΔ/ħ)" }), st = el("div", "", p2);
  note(p2, "Between two superconductors a particle bounces for ever: electron one way, hole the other. That traps a pair of levels whose energy depends on the phase difference. The slope of the lower level is the supercurrent, so no voltage is needed. For a poor contact the current is a plain sine wave (Josephson). For a perfect one it becomes skewed and jumps at φ = π, where the two levels touch.");
  const x = linspace(0, 2, 401);
  function draw() {
    const v = x.map((p) => abs(p * Math.PI, s.tau, s.t)), [E, I] = abs(s.phi * Math.PI, s.tau, s.t), mx = Math.max(...v.map((q) => q[1])); ep.clear(); ep.line(x, v.map((q) => q[0]), { color: C.pink, width: 3 }); ep.line(x, v.map((q) => -q[0]), { color: C.cyan, width: 3 }); for (const y of [1, -1]) ep.hline(y, { color: C.muted }); ep.point(s.phi, -E, { color: C.cyan, size: 6 }); ep.point(s.phi, E, { color: C.pink, size: 6 });
    ip.setRange([0, 2], [-mx * 1.25, mx * 1.25]); ip.clear(); ip.line(x, x.map((p) => mx * Math.sin(p * Math.PI)), { color: C.muted, dash: "4 4", width: 1.5 }); ip.line(x, v.map((q) => q[1]), { color: C.violet, width: 3 }); ip.point(s.phi, I, { color: C.violet, size: 6 }); ip.legend([{ label: "supercurrent", color: C.violet }, { label: "pure sine", color: C.muted, dash: "4 4" }]);
    stats(st, [["Smallest gap 2E at φ = π", `${(2 * Math.sqrt(Math.max(0, 1 - s.tau))).toFixed(3)} Δ`, "2Δ√(1 − τ)"], ["Critical current", `${mx.toFixed(3)} eΔ/ħ`, "one channel; at most 1 when τ = 1"], ["Peak at", `φ = ${(x[v.findIndex((q) => q[1] === mx)]).toFixed(2)} π`, "0.50π for a pure sine"]]);
  }
  draw();
}
