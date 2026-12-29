// Bell correlations explorer: a partly entangled, noisy state and four measurement axes; CHSH, the Horodecki bound and Hardy's paradox.
import { C, Plot, bench, button, cols, controls, el, linspace, note, plane, sfmt, slider, stats, tabs } from "../kit";

const corr = (a: number, b: number, s: number, p: number) => p * (Math.cos(a) * Math.cos(b) + s * Math.sin(a) * Math.sin(b));
const hardy = (th: number) => { const c = Math.cos(th), s = Math.sin(th); return ((c * s * (c - s)) / (1 - c * s)) ** 2; };

export function mount(root: HTMLElement) {
  const st = { th: 45, p: 1, a0: 0, a1: 90, b0: 45, b1: -45 };
  const top = el("div", "lab-panel on", root);
  const rig = bench(top, () => import("../scenes/bell"), { a: [0, 45], b: [22.5, -22.5], E: [[0, 0], [0, 0]], eta: 1 }, { title: "Bell test", line: "Photon pairs, two polarisers, four counters. S is counted from simulated pairs." });
  const row = controls(top);
  slider(row, "State cos θ|00⟩ + sin θ|11⟩: θ", 0, 45, 0.5, st.th, (v) => { st.th = v; draw(); }, (v) => `${v}°`);
  slider(row, "Visibility p (mixing with white noise)", 0, 1, 0.01, st.p, (v) => { st.p = v; draw(); }, (v) => v.toFixed(2));
  const row2 = controls(top);
  const sl = {
    a0: slider(row2, "Alice a₀", -180, 180, 0.5, st.a0, (v) => { st.a0 = v; draw(); }, (v) => `${v}°`),
    a1: slider(row2, "Alice a₁", -180, 180, 0.5, st.a1, (v) => { st.a1 = v; draw(); }, (v) => `${v}°`),
    b0: slider(row2, "Bob b₀", -180, 180, 0.5, st.b0, (v) => { st.b0 = v; draw(); }, (v) => `${v}°`),
    b1: slider(row2, "Bob b₁", -180, 180, 0.5, st.b1, (v) => { st.b1 = v; draw(); }, (v) => `${v}°`),
  };
  button(el("div", "btnrow", top), "Optimal angles", () => {
    const mu = Math.round(((Math.atan(Math.sin((2 * st.th * Math.PI) / 180)) * 180) / Math.PI) * 10) / 10;
    Object.assign(st, { a0: 0, a1: 90, b0: mu, b1: -mu });
    sl.a0.set(0); sl.a1.set(90); sl.b0.set(mu); sl.b1.set(-mu); draw();
  });
  const [cA, cB] = cols(top, [1, 1], true);
  const pa = plane(cA, 1.45, "Alice: a₀ and a₁", 300), pb = plane(cB, 1.45, "Bob: b₀ and b₁", 300);
  const [t1, t2, t3] = tabs(root, ["CHSH value", "Nonlocality map", "Hardy's paradox"]);
  const bars = new Plot(t1, { w: 760, h: 400, x: [-0.6, 4.6], y: [-3, 3], title: "The four correlators and their CHSH sum S", xTicks: ["E(a₀,b₀)", "E(a₀,b₁)", "E(a₁,b₀)", "−E(a₁,b₁)", "S"].map((l, i) => ({ v: i, label: l })) });
  const map = new Plot(t2, { w: 760, h: 420, x: [0, 45], y: [0.5, 1], title: "Horodecki bound S_max = 2p√(1 + sin²2θ); white line: S_max = 2", xLabel: "θ (°)", yLabel: "visibility p" });
  const hp = new Plot(t3, { w: 760, h: 400, x: [0, 45], y: [0, 0.1], title: "Hardy probability for the pure state (all three zero conditions met exactly)", xLabel: "θ (°)", yLabel: "q = p(1,1|0,0)" });
  const foot = el("div", "lab-panel on", root);
  const sts = el("div", "", foot);
  note(foot, "Press 'Optimal angles' to set Alice to Z and X and Bob to the best compromise directions; S then reaches the Horodecki bound. Lower the visibility and violation disappears at p = 1/√2 for maximal entanglement, although the state stays entangled down to p = 1/3: entangled but local. Hardy's argument works for every pure entangled state except the maximally entangled one, peaking at about 9%.");

  // static heat map of S_max
  {
    const ths = linspace(0, 45, 91), ps = linspace(0.5, 1, 101);
    const Z = ps.map((pp) => ths.map((t) => 2 * pp * Math.sqrt(1 + Math.sin((2 * t * Math.PI) / 180) ** 2)));
    const zmin = 1, zmax = 2 * Math.SQRT2;
    map.heat(ths, ps, Z.map((r) => r.map((v) => (v - zmin) / (zmax - zmin))), (v) => {
      // a viridis-like ramp
      const stops = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]], f = v * 4, i = Math.min(3, Math.floor(f)), u = f - i;
      return stops[i].map((c, k) => c + (stops[i + 1][k] - c) * u) as [number, number, number];
    }, 1);
    map.line(ths, ths.map((t) => 1 / Math.sqrt(1 + Math.sin((2 * t * Math.PI) / 180) ** 2)), { color: C.text, width: 3 });
  }
  const mapDot = { el: null as SVGElement | null };
  function draw() {
    const th = (st.th * Math.PI) / 180, s = Math.sin(2 * th), A = [st.a0, st.a1].map((d) => (d * Math.PI) / 180), B = [st.b0, st.b1].map((d) => (d * Math.PI) / 180);
    const E = [0, 1].map((x) => [0, 1].map((y) => corr(A[x], B[y], s, st.p)));
    rig.set({ a: [st.a0 / 2, st.a1 / 2], b: [st.b0 / 2, st.b1 / 2], E });          // a polariser turns by half the angle on the Bloch sphere
    const S = E[0][0] + E[0][1] + E[1][0] - E[1][1], Smax = 2 * st.p * Math.sqrt(1 + s * s);
    for (const [pl, angs, cs, labs] of [[pa, [st.a0, st.a1], [C.violet, "#b48ad8"], ["a₀", "a₁"]], [pb, [st.b0, st.b1], [C.cyan, "#6fa9d4"], ["b₀", "b₁"]]] as [ReturnType<typeof plane>, number[], string[], string[]][]) {
      pl.clear();
      pl.circle(0, 0, 1, { color: C.text, dash: "", width: 1.3 });
      for (const [lab, x, y] of [["|0⟩", 0, 1.22], ["|1⟩", 0, -1.22], ["|+⟩", 1.24, 0], ["|−⟩", -1.24, 0]] as [string, number, number][]) pl.text(x, y, lab, { color: C.muted, size: 11 });
      angs.forEach((a, i) => { const ux = Math.sin((a * Math.PI) / 180), uz = Math.cos((a * Math.PI) / 180); pl.line([-ux, ux], [-uz, uz], { color: cs[i], width: 1, dash: "2 3" }); pl.arrow(0, 0, ux, uz, { color: cs[i], width: 3.2 }); pl.text(1.2 * ux, 1.2 * uz, labs[i], { color: cs[i], weight: 700, size: 13 }); });
    }
    bars.clear();
    bars.bars([0, 1, 2, 3, 4], [E[0][0], E[0][1], E[1][0], -E[1][1], S], { colors: [C.cyan, C.cyan, C.cyan, C.cyan, Math.abs(S) > 2 ? C.pink : C.muted] });
    bars.hline(2, { color: C.amber, label: "local bound 2" }); bars.hline(-2, { color: C.amber }); bars.hline(2 * Math.SQRT2, { color: C.violet, dash: "2 3", label: "Tsirelson 2√2", anchor: "end" });
    mapDot.el?.remove();
    mapDot.el = map.point(st.th, Math.max(0.5, st.p), { size: 8, color: C.pink, stroke: C.text }) as SVGElement;
    hp.clear();
    const ths = linspace(0.01, 44.99, 400);
    hp.line(ths, ths.map((t) => hardy((t * Math.PI) / 180)), { color: C.cyan, width: 3, fill: "rgba(31,111,168,.08)" });
    hp.hline((5 * Math.sqrt(5) - 11) / 2, { color: C.amber, dash: "2 3", label: "(5√5 − 11)/2 ≈ 0.090" });
    hp.point(st.th, st.th < 45 ? hardy(th) : 0, { size: 7, color: C.pink });
    const ent = st.p > 1 / 3 && th > 0 && st.p * (1 + 2 * Math.abs(s)) > 1;
    stats(sts, [["CHSH S (your angles)", sfmt(S), "local models: |S| ≤ 2"], ["Best possible S", Smax.toFixed(3), "Horodecki 2p√(1 + sin²2θ)"], ["Entangled?", ent ? "yes" : "no", "PPT test: p(1 + 2 sin 2θ) > 1"], ["Hardy q", hardy(th).toFixed(4), "zero for maximal entanglement"]]);
  }
  draw();
}
