// A heat engine made of one two-level atom (quantum Otto cycle), and the fluctuations of its work.
import { C, Plot, bench, controls, el, linspace, note, player, rng, slider, stats, verdict } from "../kit";

const up = (d: number, T: number) => 1 / (1 + Math.exp(d / T));
export function mount(root: HTMLElement) {
  const s = { dh: 2, dc: 1, Th: 4, Tc: 1 }, p = el("div", "lab-panel on", root);
  const rig = bench(p, () => import("../scenes/otto"), { gap: 2, p: 0.38, stage: 0, Wtot: 0 }, { title: "One atom as an engine", line: "Work moves the two levels. Heat moves the atom between them." });
  const row = controls(p);
  slider(row, "Gap in contact with the hot bath", 0.5, 5, 0.05, s.dh, (v) => { s.dh = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Gap in contact with the cold bath", 0.2, 5, 0.05, s.dc, (v) => { s.dc = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Hot bath temperature", 0.5, 10, 0.1, s.Th, (v) => { s.Th = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Cold bath temperature", 0.2, 10, 0.1, s.Tc, (v) => { s.Tc = v; draw(); }, (v) => v.toFixed(1));
  const names = ["1 · Hot bath: heat in", "2 · Gap closes: work out", "3 · Cold bath: heat out", "4 · Gap opens: work in"];
  const pay = player(p, 96, (i) => frame(i), (i) => `step ${Math.floor(i / 24) + 1}`, 30), st = el("div", "", p), vd = el("div", "", p);
  const pl = new Plot(p, { w: 760, h: 330, x: [0, 0.55], y: [0, 5], title: "The cycle: gap against the chance to be excited", xLabel: "probability of the upper level", yLabel: "gap" }), wp = new Plot(p, { w: 760, h: 260, x: [-6, 6], y: [0, 1], title: "Work of a single cycle: it is a matter of luck", xLabel: "work gained", yLabel: "probability" });
  note(p, "Energies and temperatures are in the same units (k_B = 1). The area inside the loop is the average work. The lower chart shows single cycles: some lose energy although the engine wins on average. The probabilities follow exactly from the four populations, and the dots are 3000 simulated cycles.");
  const frame = (i: number) => { const k = Math.floor(i / 24), u = (i % 24) / 23, ph = up(s.dh, s.Th), pc = up(s.dc, s.Tc), g = k === 0 ? s.dh : k === 1 ? s.dh + (s.dc - s.dh) * u : k === 2 ? s.dc : s.dc + (s.dh - s.dc) * u, q = k === 0 ? pc + (ph - pc) * u : k === 1 ? ph : k === 2 ? ph + (pc - ph) * u : pc; rig.set({ gap: g, p: q, stage: k }); rig.foot(`<b>${names[k]}</b>`); mark = [q, g]; plot(); };
  let mark: [number, number] = [0, 0];
  const plot = () => { const ph = up(s.dh, s.Th), pc = up(s.dc, s.Tc), top = Math.max(s.dh, s.dc) * 1.25; pl.setRange([0, 0.55], [0, top]); pl.clear(); const ys = linspace(0.01, top, 160); pl.line(ys.map((d) => up(d, s.Th)), ys, { color: C.pink, width: 1.6, dash: "5 4" }); pl.line(ys.map((d) => up(d, s.Tc)), ys, { color: C.cyan, width: 1.6, dash: "5 4" }); pl.poly([pc, ph, ph, pc], [s.dh, s.dh, s.dc, s.dc], { fill: "rgba(42,143,102,.22)", color: C.green, width: 2.6 }); pl.point(mark[0], mark[1], { color: C.amber, size: 7 }); pl.text(up(top * 0.86, s.Th) + 0.02, top * 0.93, "hot bath", { color: C.pink, anchor: "start", size: 11 }); pl.text(up(top * 0.86, s.Tc) + 0.008, top * 0.86, "cold bath", { color: C.cyan, anchor: "start", size: 11 }); };
  function draw() {
    const ph = up(s.dh, s.Th), pc = up(s.dc, s.Tc), W = (s.dh - s.dc) * (ph - pc), Q = s.dh * (ph - pc), eta = 1 - s.dc / s.dh, car = 1 - s.Tc / s.Th, eng = W > 1e-9 && Q > 0, fr = Q < 0 && s.dh > s.dc;
    stats(st, [["Work per cycle", W.toFixed(3), "average"], ["Heat taken in", Q.toFixed(3), "from the hot bath"], ["Efficiency", eng ? `${(100 * eta).toFixed(1)} %` : "–", "1 − Δc/Δh"], ["Carnot limit", car > 0 ? `${(100 * car).toFixed(1)} %` : "–", "1 − Tc/Th"], ["Runs as", eng ? "engine" : fr ? "refrigerator" : "heater"]]);
    verdict(vd, eng ? "win" : "info", eng ? (car - eta < 0.02 ? "Close to the Carnot limit, and the work is almost nothing. The best efficiency gives no power." : "It works as an engine: more atoms are excited after the hot bath than after the cold one.") : fr ? "The cycle now runs backwards: you put work in, and heat flows from the cold bath to the hot one. A refrigerator." : "No useful work. Heat simply flows, or both baths get warmer.");
    // work of one cycle: +Δh − Δc if excited on the way down, minus the same if excited on the way back
    const d = s.dh - s.dc, P: [number, number][] = [[d, ph * (1 - pc)], [0, ph * pc + (1 - ph) * (1 - pc)], [-d, (1 - ph) * pc]], r = rng(5), n = [0, 0, 0]; for (let i = 0; i < 3000; i++) n[(r() < ph ? 0 : 1) + (r() < pc ? 1 : 0)]++;
    const m = Math.max(1, Math.abs(d) * 1.5); wp.setRange([-m, m], [0, 1.08]); wp.clear(); wp.bars(P.map((q) => q[0]), P.map((q) => q[1]), { barWidth: m * 0.16, colors: d >= 0 ? [C.green, C.grey, C.pink] : [C.pink, C.grey, C.green], labels: P.map((q) => `${(100 * q[1]).toFixed(0)} %`) }); P.forEach((q, i) => wp.point(q[0], n[i] / 3000, { color: C.amber, size: 4 })); wp.vline(W, { color: C.amber, label: "average" });
    pay.set(0); plot();
  }
  draw();
}
