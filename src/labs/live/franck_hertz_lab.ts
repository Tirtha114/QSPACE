// The Franck–Hertz experiment, simulated electron by electron: atoms take energy only in fixed portions.
import { C, Plot, bench, button, controls, el, gauss, linspace, note, rng, select, slider, stats, verdict } from "../kit";

const GAS: Record<string, { E: number; what: string }> = { Mercury: { E: 4.9, what: "ultraviolet light, 254 nm" }, Neon: { E: 18.7, what: "orange light, after a stop in between" } };
/** Follow electrons through N collisions on the way to the grid. Returns the mean number that beat the retarding voltage. */
function run(Va: number, E1: number, coll: number, Vr: number, n: number, seed: number): { frac: number; places: number[] } {
  const r = rng(seed); let ok = 0; const places: number[] = [];
  for (let i = 0; i < n; i++) {
    let K = Math.max(0, 0.18 + 0.12 * gauss(r)), x = 0;                        // the electron's energy (eV) and its place, 0 … 1
    while (x < 1) { const d = Math.min(1 - x, (-Math.log(1 - r()) / coll)); x += d; K += Va * d; if (x < 1 && K > E1 && r() < 0.8) { K -= E1; if (places.length < 400) places.push(x); } }
    if (K > Vr + 0.12 * gauss(r)) ok++;
  }
  return { frac: ok / n, places };
}
export function mount(root: HTMLElement) {
  const s = { gas: "Mercury", V: 12, Vr: 1.5, p: 1 }, seen = new Map<number, number>();
  const p = el("div", "lab-panel on", root);
  const rig = bench(p, () => import("../scenes/fh_tube"), { V: s.V, E1: 4.9, places: [] as number[], cur: 0, neon: false }, { title: "Electrons in a gas", line: "They speed up from left to right. Where one has enough energy it hits an atom, loses it all, and starts again." });
  const row = controls(p);
  select(row, "Gas", Object.keys(GAS), s.gas, (v) => { s.gas = v; seen.clear(); V.set(Math.min(s.V, max())); draw(); });
  const V = slider(row, "Accelerating voltage (V)", 0, 60, 0.1, s.V, (v) => { s.V = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Retarding voltage (V)", 0, 4, 0.1, s.Vr, (v) => { s.Vr = v; seen.clear(); draw(); }, (v) => v.toFixed(1));
  slider(row, "Gas density", 0.2, 3, 0.1, s.p, (v) => { s.p = v; seen.clear(); draw(); }, (v) => v.toFixed(1));
  const max = () => (s.gas === "Mercury" ? 32 : 60), br = el("div", "btnrow", p);
  button(br, "Sweep the voltage", () => sweep(), true);
  const st = el("div", "", p), pl = new Plot(p, { w: 760, h: 340, x: [0, 32], y: [0, 1], title: "Current that reaches the collector", xLabel: "accelerating voltage (V)", yLabel: "current" }), vd = el("div", "", p);
  note(p, "Each point follows 1200 electrons through the gas. An electron with less than the first excitation energy bounces off atoms without loss. As soon as it has enough, it loses exactly that much. The distance between the dips is the energy of the atom's first level. The first peak comes a little late because of the retarding voltage, so measure from dip to dip.");
  const cur = (v: number) => { const E1 = GAS[s.gas].E, q = run(v, E1, 34 * s.p, s.Vr, 1200, 7 + Math.round(v * 10)); return { ...q, I: q.frac * Math.min(1, (v / max()) ** 0.9 * 1.05) }; };
  let busy = 0;
  function sweep() { const my = ++busy, xs = linspace(0.4, max(), 90); let i = 0; const step = () => { if (my !== busy || !p.isConnected) return; for (let k = 0; k < 3 && i < xs.length; k++, i++) seen.set(xs[i], cur(xs[i]).I); plot(); if (i < xs.length) requestAnimationFrame(step); else found(); }; step(); }
  function found() { const P = [...seen].sort((a, b) => a[0] - b[0]), sm = P.map((_, i) => { let q = 0, n = 0; for (let k = Math.max(0, i - 1); k <= Math.min(P.length - 1, i + 1); k++) { q += P[k][1]; n++; } return q / n; }), dips = P.filter((_, i) => i > 3 && i < P.length - 3 && sm[i] < sm[i - 1] && sm[i] <= sm[i + 1] && sm[i] < 0.8 * Math.max(...sm.slice(Math.max(0, i - 14), i))).map((q) => q[0]).filter((x, i, a) => !i || x - a[i - 1] > GAS[s.gas].E * 0.5); if (dips.length > 1) { const d = (dips[dips.length - 1] - dips[0]) / (dips.length - 1); verdict(vd, "win", `${dips.length} dips, on average <b>${d.toFixed(1)} V</b> apart. The first level of ${s.gas.toLowerCase()} lies at ${GAS[s.gas].E} eV.`); } }
  function plot() { pl.setRange([0, max()], [0, 1]); pl.clear(); const P = [...seen].sort((a, b) => a[0] - b[0]); if (P.length > 3) pl.line(P.map((q) => q[0]), P.map((q) => q[1]), { color: C.cyan, width: 2.6 }); for (let k = 1; k * GAS[s.gas].E < max(); k++) pl.vline(k * GAS[s.gas].E, { color: C.muted, width: 1, dash: "2 5" }); pl.point(s.V, seen.get(s.V) ?? cur(s.V).I, { color: C.pink, size: 6 }); }
  function draw() {
    const E1 = GAS[s.gas].E, q = cur(s.V), hits = Math.floor(s.V / E1); rig.set({ V: s.V, E1, places: q.places, cur: q.I, neon: s.gas === "Neon" }); verdict(vd, "", "");
    stats(st, [["Current", q.I.toFixed(3), "share of the electrons, times the pull"], ["Portions an electron can lose", String(hits), `${s.V.toFixed(1)} V ÷ ${E1} V`], ["Glowing layers", String(Math.min(hits, 12)), GAS[s.gas].what], ["First excited level", `${E1} eV`, s.gas]]); plot();
  }
  draw(); sweep();
}
