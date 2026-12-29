// Cheat a Bell test: local models that fake a violation when particles go missing, or when the stations are too close.
import { C, Plot, bench, controls, el, linspace, note, rng, slider, stats, tabs, tex, verdict } from "../kit";

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Fake it with lost particles", "Real detectors", "Locality: light cones"]);
  {
    el("p", "labnote", p1, "Alice's particle carries a hidden instruction: <i>“only get detected if the setting is x*”</i>. Keeping only the rounds where both detectors click, the cheater wins every kept round.");
    const s = { eta: 0.7, rounds: 10000 };
    const row = controls(p1);
    slider(row, "Alice's detection efficiency η", 0.5, 1, 0.01, s.eta, (v) => { s.eta = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Rounds", 1000, 50000, 1000, s.rounds, (v) => { s.rounds = v; draw(); });
    const pl = new Plot(p1, { w: 760, h: 360, x: [0.5, 1], y: [1.5, 4.2], title: "A local cheat's CHSH value", xLabel: "Alice's detection efficiency η", yLabel: "S" });
    const st = el("div", "", p1), vd = el("div", "", p1);
    function draw() {
      const r = rng(Math.round(s.eta * 1000) + s.rounds), q = 2 * (1 - s.eta);
      let kept = 0, keptWin = 0, allWin = 0;
      for (let k = 0; k < s.rounds; k++) {
        const cheat = r() < q, x = r() < 0.5 ? 0 : 1, y = r() < 0.5 ? 0 : 1, xs = r() < 0.5 ? 0 : 1;
        const click = !cheat || x === xs;
        const a = 0, b = cheat ? xs * y : 0;
        const win = (a ^ b) === (x & y);
        if (click) { kept++; if (win) keptWin++; }
        if (win) allWin++;
      }
      const Spost = (8 * keptWin) / kept - 4, Shon = (8 * allWin) / s.rounds - 4;
      pl.clear();
      const e = linspace(0.5, 1, 200);
      pl.line(e, e.map((v) => 2 / v), { color: C.red, width: 3 });
      pl.hline(2, { color: C.text, label: "local bound 2" });
      pl.hline(2 * Math.SQRT2, { color: C.cyan, dash: "2 3", label: "quantum 2√2", anchor: "end" });
      pl.vline(Math.SQRT1_2, { color: C.muted, dash: "2 3", label: "η = 1/√2" });
      pl.point(s.eta, Spost, { size: 7, color: C.red, stroke: C.text });
      pl.point(s.eta, Shon, { size: 7, color: C.green, stroke: C.text });
      pl.legend([{ label: "post-selected S = 2/η", color: C.red }, { label: "this run, honest count", color: C.green }]);
      stats(st, [["kept rounds", `${((100 * kept) / s.rounds).toFixed(1)}%`, "both detectors clicked"], ["S, kept rounds only", Spost.toFixed(3), "fair-sampling assumption"], ["S, honest count", Shon.toFixed(3), "no-click counted as an answer"]]);
      if (Spost > 2 * Math.SQRT2 - 0.02) verdict(vd, "lose", "<b>Fooled.</b> A purely local model matches or beats quantum theory once lost particles are thrown away. With Bob's detector perfect, Alice's efficiency must exceed 1/√2 ≈ 70.7% to rule this cheat out.");
      else verdict(vd, "info", "Counting every round honestly, the cheat is stuck at S = 2, as Bell's theorem demands.");
    }
    draw();
  }
  {
    let eta = 0.85;
    const r2 = Math.SQRT1_2, rig = bench(p2, () => import("../scenes/bell"), { a: [0, 45], b: [22.5, -22.5], E: [[r2, r2], [r2, -r2]], eta, honest: true }, { title: "Bell test with lossy counters", line: "A photon that is missed still counts, as +1. Lower the efficiency and S sinks below 2." });
    const row = controls(p2);
    slider(row, "Efficiency η of both detectors", 0.5, 1, 0.005, eta, (v) => { eta = v; draw(); }, (v) => `${(100 * v).toFixed(1)}%`);
    const pl = new Plot(p2, { w: 760, h: 340, x: [0.5, 1], y: [1.4, 3], title: "Honest CHSH with lossy detectors (no-click counted as +1)", xLabel: "detector efficiency η" });
    tex(el("div", "texline", p2), String.raw`S(\eta)=2\sqrt2\,\eta^2+2(1-\eta)^2>2\iff\eta>\frac{2}{1+\sqrt2}\approx82.8\%`);
    const vd = el("div", "", p2);
    note(p2, "Both clicking: the ideal correlators. Exactly one clicking: the clicked side's outcome is a fair coin, so the pair is uncorrelated. Neither clicking: both report +1 and agree perfectly. The 2015 loophole-free tests used superconducting detectors and Eberhard's partly entangled states to clear the bar.");
    const Sq = (e: number) => 2 * Math.SQRT2 * e * e + 2 * (1 - e) ** 2;
    function draw() {
      pl.clear();
      const e = linspace(0.5, 1, 300);
      pl.line(e, e.map(Sq), { color: C.cyan, width: 3 });
      pl.hline(2, { color: C.text, label: "local bound 2" });
      pl.vline(2 / (1 + Math.SQRT2), { color: C.red, dash: "2 3", label: "82.8%" });
      pl.vline(2 / 3, { color: C.muted, dash: "2 3", label: "Eberhard 2/3" });
      const S = Sq(eta); rig.set({ eta });
      pl.point(eta, S, { size: 7, color: C.cyan, stroke: C.text });
      if (S > 2) verdict(vd, "win", `S = ${S.toFixed(3)} > 2 with η = ${(100 * eta).toFixed(1)}%: the detection loophole is closed.`);
      else verdict(vd, "lose", `S = ${S.toFixed(3)} ≤ 2 with η = ${(100 * eta).toFixed(1)}%: losses hide the violation; a local model can explain the data.`);
    }
    draw();
  }
  {
    const s = { d: 1300, tau: 3.7 };
    const row = controls(p3);
    slider(row, "Distance between the stations", 10, 2000, 10, s.d, (v) => { s.d = v; draw(); }, (v) => `${v} m`);
    slider(row, "Time to choose a setting and record the outcome", 0.1, 8, 0.1, s.tau, (v) => { s.tau = v; draw(); }, (v) => `${v.toFixed(1)} μs`);
    const pl = new Plot(p3, { w: 760, h: 400, x: [0, 1], y: [0, 1], title: "Space–time diagram (time runs up)", xLabel: "position (m)", yLabel: "time (μs)" });
    const st = el("div", "", p3), vd = el("div", "", p3);
    const c = 299.792458; // metres per microsecond
    function draw() {
      const { d, tau } = s, tl = d / c, T = Math.max(tau, tl) * 1.4;
      pl.setRange([-0.12 * d, 1.12 * d], [0, T]); pl.clear();
      for (const [x0, col] of [[0, C.violet], [d, C.cyan]] as [number, string][]) {
        pl.poly([x0 - 0.04 * d, x0 + 0.04 * d, x0 + 0.04 * d, x0 - 0.04 * d], [0, 0, tau, tau], { fill: col, opacity: 0.25 });
        pl.line([x0, x0], [0, T], { color: col, width: 3 });
      }
      pl.line([0, 1.1 * d], [0, (1.1 * d) / c], { color: C.amber, width: 2.5, dash: "7 5" });
      pl.line([d - 1.1 * d, d], [(1.1 * d) / c, 0], { color: C.amber, width: 2.5, dash: "2 4" });
      pl.point(d, tl, { size: 6, color: C.amber });
      pl.text(d - 0.03 * d, tl, "Alice's setting could arrive here", { anchor: "end", size: 12, color: C.ink2 });
      pl.text(0, T * 0.96, "Alice", { color: C.violet, weight: 600 }); pl.text(d, T * 0.96, "Bob", { color: C.cyan, weight: 600 });
      stats(st, [["light travel time", `${tl.toFixed(2)} μs`, `${d} m at c`], ["measurement window", `${tau.toFixed(2)} μs`, "choose + record"]]);
      if (tau < tl) verdict(vd, "win", "<b>Spacelike separated.</b> Bob's result is recorded before any signal about Alice's setting could reach him: locality loophole closed.");
      else verdict(vd, "lose", "<b>Too slow or too close.</b> A light-speed signal could carry Alice's setting to Bob in time, and a local model could then win the CHSH game every round (S = 4).");
    }
    draw();
  }
}
