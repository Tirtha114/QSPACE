// The GHZ game: three players without communication. Quantum players never lose; classical ones lose a quarter of the time.
import { C, Plot, bench, button, cols, controls, el, linspace, note, slider, stats, tabs, tex, verdict } from "../kit";

const INPUTS: [number, number, number][] = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Play rounds", "Mermin's inequality"]);
  {
    bench(p1, () => import("../scenes/stations"), { rounds: 0 }, { title: "Three stations, one GHZ state", line: "Each player's knob is set to X or Y. Green lamp: answer 0. Orange lamp: answer 1." });
    el("div", "", p1).innerHTML = `<svg viewBox="0 0 760 120" class="chart"><g font-family="Instrument Sans Variable, sans-serif">
      ${[0, 1, 2].map((i) => `<g transform="translate(${130 + i * 250},0)"><rect x="-70" y="22" width="140" height="62" rx="12" fill="#fff" stroke="#1b1f24"/><text y="48" text-anchor="middle" font-size="14" font-weight="600">Player ${i + 1}</text><text y="70" text-anchor="middle" font-size="12" fill="#4a5059">input ${"rst"[i]} → output ${"abc"[i]}</text></g>`).join("")}
      <text x="380" y="108" text-anchor="middle" font-size="12" fill="#4a5059">inputs r s t with r⊕s⊕t = 0 · win when a⊕b⊕c = r ∨ s ∨ t · no talking during the round</text></g></svg>`;
    let rounds = 400;
    const row = controls(p1);
    slider(row, "Rounds", 20, 2000, 20, rounds, (v) => { rounds = v; play(); });
    button(el("div", "btnrow", p1), "Play", () => play(), true);
    const pl = new Plot(p1, { w: 760, h: 330, x: [1, 400], y: [0.4, 1.04], title: "Running win rate", xLabel: "round" });
    const st = el("div", "", p1);
    note(p1, "Each player measures X when their input is 0 and Y when it is 1, and outputs 0 for result +1, 1 for −1. The GHZ state has XXX = +1 and XYY = YXY = YYX = −1 exactly, which is precisely the winning rule. No answer sheet can satisfy all four, because multiplying the last three forces x₁x₂x₃ = −1.");
    // best classical answer sheet (a0 a1 b0 b1 c0 c1)
    let best = 0, bestS: number[] = [];
    for (let k = 0; k < 64; k++) {
      const sh = [5, 4, 3, 2, 1, 0].map((b) => (k >> b) & 1);
      const w = INPUTS.reduce((a, [r, t, u]) => a + (((sh[r] ^ sh[2 + t] ^ sh[4 + u]) === (r | t | u)) ? 1 : 0), 0);
      if (w > best) { best = w; bestS = sh; }
    }
    function play() {
      let cw = 0, qw = 0;
      const xs: number[] = [], cr: number[] = [], qr: number[] = [];
      for (let k = 1; k <= rounds; k++) {
        const [r, t, u] = INPUTS[Math.floor(Math.random() * 4)];
        if ((bestS[r] ^ bestS[2 + t] ^ bestS[4 + u]) === (r | t | u)) cw++;
        // GHZ outcomes: uniformly random bits with parity fixed by the stabiliser (XXX = +1, XYY = YXY = YYX = −1)
        const b1 = Math.random() < 0.5 ? 1 : 0, b2 = Math.random() < 0.5 ? 1 : 0, b3 = b1 ^ b2 ^ (r | t | u);
        if ((b1 ^ b2 ^ b3) === (r | t | u)) qw++;
        xs.push(k); cr.push(cw / k); qr.push(qw / k);
      }
      pl.setRange([1, rounds], [0.4, 1.04]); pl.clear();
      pl.hline(0.75, { color: C.text, label: "classical limit 3/4" });
      pl.line(xs, qr, { color: C.cyan, width: 3 });
      pl.line(xs, cr, { color: C.amber, width: 2.5 });
      pl.legend([{ label: "quantum (GHZ state)", color: C.cyan }, { label: "best classical strategy", color: C.amber }], "tr");
      stats(st, [["quantum wins", `${((100 * qw) / rounds).toFixed(1)}%`, "sampled from the Born rule"], ["classical wins", `${((100 * cw) / rounds).toFixed(1)}%`, `best of 64 answer sheets (${best}/4 inputs)`]]);
    }
    play();
  }
  {
    let p = 0.8;
    const row = controls(p2);
    slider(row, "Visibility p of the GHZ state (mixed with white noise)", 0, 1, 0.01, p, (v) => { p = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p2, [1, 1]);
    const m3 = new Plot(L, { w: 460, h: 320, x: [0, 1], y: [0, 4.3], title: "Mermin's quantity for three qubits", xLabel: "visibility p" });
    const rp = new Plot(R, { w: 460, h: 320, x: [1.5, 12.5], y: [1, 64], yLog: true, title: "Quantum ÷ local for n parties", xLabel: "number of parties n", xTicks: 1 });
    const ns = linspace(2, 12, 11);
    rp.bars(ns, ns.map((n) => 2 ** ((n - 1) / 2)), { color: C.cyan, barWidth: 0.7 });
    const vd = el("div", "", p2);
    tex(el("div", "texline", p2), String.raw`M_3=\langle XXX\rangle-\langle XYY\rangle-\langle YXY\rangle-\langle YYX\rangle\le2\ \text{(local)},\qquad M_3^{Q}=4`);
    function draw() {
      m3.clear();
      m3.hline(2, { color: C.text, label: "local bound 2" });
      m3.line([0, 1], [0, 4], { color: C.cyan, width: 3 });
      m3.point(p, 4 * p, { size: 7, color: C.cyan, stroke: C.text });
      if (4 * p > 2) verdict(vd, "win", `M₃ = ${(4 * p).toFixed(2)} > 2: still nonlocal. Violation survives down to visibility p = 1/2.`);
      else verdict(vd, "lose", `M₃ = ${(4 * p).toFixed(2)} ≤ 2: a local model can explain this much noise.`);
    }
    draw();
  }
}
