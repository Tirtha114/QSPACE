// Entanglement builder: apply gates to two qubits, watch the concurrence, then measure one of them.
import { bench, button, C, cabs, cabs2, carg, cfmt, cmul, cols, csub, type Cx, cx, el, note, Plot, stats, tabs, verdict } from "../kit";

type V4 = Cx[];
const s2 = Math.SQRT1_2;
const I = cx(0, 1);
// single-qubit gates as 2×2 complex matrices
const G1: Record<string, Cx[][]> = {
  H: [[cx(s2), cx(s2)], [cx(s2), cx(-s2)]], X: [[cx(0), cx(1)], [cx(1), cx(0)]],
  Z: [[cx(1), cx(0)], [cx(0), cx(-1)]], S: [[cx(1), cx(0)], [cx(0), I]],
};
// basis order |00⟩,|01⟩,|10⟩,|11⟩ with qubit A first
function onA(g: Cx[][], v: V4): V4 {
  const out: V4 = [cx(0), cx(0), cx(0), cx(0)];
  for (let b = 0; b < 2; b++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const t = cmul(g[i][j], v[2 * j + b]); out[2 * i + b] = { re: out[2 * i + b].re + t.re, im: out[2 * i + b].im + t.im };
  }
  return out;
}
function onB(g: Cx[][], v: V4): V4 {
  const out: V4 = [cx(0), cx(0), cx(0), cx(0)];
  for (let a = 0; a < 2; a++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const t = cmul(g[i][j], v[2 * a + j]); out[2 * a + i] = { re: out[2 * a + i].re + t.re, im: out[2 * a + i].im + t.im };
  }
  return out;
}
const LABELS = ["|00⟩", "|01⟩", "|10⟩", "|11⟩"];

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  let psi: V4 = [cx(1), cx(0), cx(0), cx(0)];
  let hist: string[] = [];
  let msg = "";
  const rig = bench(p, () => import("../scenes/bloch_row"), { v: [[0, 0, 1], [0, 0, 1]] as number[][], names: ["Qubit A", "Qubit B"], cols: [0x4fb0f2, 0xff6379] }, { title: "The two qubits", line: "Each arrow shows what one qubit is like on its own. The more they are entangled, the shorter both arrows become." });
  const rowA = el("div", "btnrow", p), rowB = el("div", "btnrow", p), rowC = el("div", "btnrow", p);
  const apply = (name: string, f: (v: V4) => V4) => { psi = f(psi); hist = [...hist, name].slice(-12); msg = ""; draw(); };
  for (const g of ["H", "X", "Z", "S"]) button(rowA, `${g} on A`, () => apply(`${g}·A`, (v) => onA(G1[g], v)));
  button(rowA, "Measure A", () => measure("A"));
  button(rowA, "CNOT (A→B)", () => apply("CNOT", (v) => [v[0], v[1], v[3], v[2]]), true);
  for (const g of ["H", "X", "Z", "S"]) button(rowB, `${g} on B`, () => apply(`${g}·B`, (v) => onB(G1[g], v)));
  button(rowB, "Measure B", () => measure("B"));
  button(rowB, "CZ", () => apply("CZ", (v) => [v[0], v[1], v[2], cx(-v[3].re, -v[3].im)]));
  button(rowC, "Reset to |00⟩", () => { psi = [cx(1), cx(0), cx(0), cx(0)]; hist = []; msg = ""; draw(); });
  const circ = el("div", "circuit", p), cap = el("p", "labnote", p);
  const [L, R] = cols(p, [1.3, 1]);
  const bp = new Plot(L, { w: 560, h: 330, x: [-0.6, 3.6], y: [0, 1.2], title: "Amplitudes (colour = phase)", yLabel: "probability", xTicks: LABELS.map((l, i) => ({ v: i, label: l })), yTicks: 0.25 });
  const st = el("div", "", R), vd = el("div", "", R);
  note(p, "Try H on A then CNOT: that is the Bell state (|00⟩ + |11⟩)/√2. Now press Measure A: whichever result appears, a measurement of B will agree. Local gates (on A or B alone) never change the concurrence; only CNOT and CZ can.");

  function measure(q: "A" | "B") {
    const idx0 = q === "A" ? [0, 1] : [0, 2];
    const p0 = idx0.reduce((s, i) => s + cabs2(psi[i]), 0);
    const out = Math.random() < p0 ? 0 : 1;
    const keep = out === 0 ? idx0 : q === "A" ? [2, 3] : [1, 3];
    const n = Math.sqrt(keep.reduce((s, i) => s + cabs2(psi[i]), 0));
    psi = psi.map((z, i) => (keep.includes(i) ? cx(z.re / n, z.im / n) : cx(0)));
    hist = [...hist, `M·${q}`].slice(-12);
    msg = `Measured qubit ${q}: outcome ${out} (it had probability ${Math.round(100 * (out === 0 ? p0 : 1 - p0))}%).`;
    draw();
  }

  function draw() {
    circ.innerHTML = hist.length ? hist.map((g) => `<span>${g}</span>`).join("→ ") : "<i>|00⟩ — no gates yet</i>";
    cap.textContent = msg;
    const probs = psi.map(cabs2);
    const colors = psi.map((z, i) => `hsl(${((carg(z) * 180) / Math.PI + 360) % 360},55%,${probs[i] > 1e-9 ? 45 : 85}%)`);
    bp.clear();
    bp.bars([0, 1, 2, 3], probs, { colors, labels: psi.map((z) => cfmt(z)), barWidth: 0.6 });
    const [a, b, c, d] = psi;
    { const x = (p: Cx, q: Cx) => cmul({ re: p.re, im: -p.im }, q), A = [x(a, c), x(b, d)], B = [x(a, b), x(c, d)], v = (q: Cx[], z: number) => [2 * (q[0].re + q[1].re), 2 * (q[0].im + q[1].im), z]; rig.set({ v: [v(A, probs[0] + probs[1] - probs[2] - probs[3]), v(B, probs[0] - probs[1] + probs[2] - probs[3])] }); }
    const det = csub(cmul(a, d), cmul(b, c));
    const conc = 2 * cabs(det);
    stats(st, [["ad − bc", cfmt(det), "zero ⇔ product state"], ["Concurrence 2|ad − bc|", conc.toFixed(3), "0 product … 1 maximally entangled"], ["Each qubit's Bloch length", Math.sqrt(Math.max(0, 1 - conc * conc)).toFixed(3), "1 = pure, 0 = completely random"]]);
    if (conc < 1e-6) verdict(vd, "info", "<b>Product state.</b> Each qubit has its own state; measuring one tells you nothing about the other.");
    else if (conc > 0.999) verdict(vd, "win", "<b>Maximally entangled.</b> The pair is in a definite state, but each qubit alone is completely random.");
    else verdict(vd, "win", "<b>Entangled.</b> The state cannot be written as (something for A) ⊗ (something for B).");
  }
  draw();
}
