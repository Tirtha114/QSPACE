// Interactive Bloch sphere: prepare states, apply gates and noise, measure, and watch the density matrix update.
import { C, Plot, type V3, View3D, button, cols, controls, el, seg, sfmt, slider, stats, tabs, tex } from "../kit";

type R3 = [number, number, number];
const q = Math.PI / 4;
const ROT: Record<string, (v: R3) => R3> = {
  X: ([x, y, z]) => [x, -y, -z], Y: ([x, y, z]) => [-x, y, -z], Z: ([x, y, z]) => [-x, -y, z], H: ([x, y, z]) => [z, -y, x],
  S: ([x, y, z]) => [-y, x, z], "S†": ([x, y, z]) => [y, -x, z],
  T: ([x, y, z]) => [Math.cos(q) * x - Math.sin(q) * y, Math.sin(q) * x + Math.cos(q) * y, z], "√X": ([x, y, z]) => [x, -z, y],
};
const PRESETS: Record<string, R3> = { "|0⟩": [0, 0, 1], "|1⟩": [0, 0, -1], "|+⟩": [1, 0, 0], "|−⟩": [-1, 0, 0], "|+i⟩": [0, 1, 0], "|−i⟩": [0, -1, 0] };

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  let v: R3 = [1, 0, 0];
  let trail: R3[] = [];
  let msg = "";
  const push = () => { trail = [...trail, v].slice(-40); };
  const set = (nv: R3, m: string) => { push(); v = nv; msg = m; syncSliders(); draw(); };
  const lbl = (t: string) => el("div", "ctl-l", p, t);
  lbl("Prepare"); const r1 = el("div", "btnrow", p);
  for (const [n, vec] of Object.entries(PRESETS)) button(r1, n, () => set([...vec] as R3, `Prepared ${n}.`));
  lbl("Gates (rotations)"); const r2 = el("div", "btnrow", p);
  for (const n of Object.keys(ROT)) button(r2, n, () => set(ROT[n](v), `Applied ${n} gate (a rotation: length of the Bloch vector unchanged).`));
  lbl("Noise & measurement"); const r3 = el("div", "btnrow", p);
  button(r3, "Depolarise", () => set(v.map((c) => 0.8 * c) as R3, "Depolarising noise: the Bloch vector shrank by 20% towards the centre (state became more mixed)."));
  button(r3, "Dephase", () => set([0.5 * v[0], 0.5 * v[1], v[2]], "Dephasing: x and y components halved, so phase coherence was lost but populations stayed the same."));
  button(r3, "Max mixed", () => set([0, 0, 0], "Maximally mixed state ρ = I/2: Bloch vector of length 0."));
  button(r3, "Measure Z", () => { const p0 = (1 + v[2]) / 2, out = Math.random() < p0 ? 0 : 1; set([0, 0, out ? -1 : 1], `Measured Z → outcome |${out}⟩ (it had probability ${(100 * (out ? 1 - p0 : p0)).toFixed(1)}%). The state collapsed.`); }, true);
  button(r3, "Clear trail", () => { trail = []; msg = ""; draw(); });
  const row = controls(p);
  const ang = () => { const r = Math.hypot(...v); return r < 1e-9 ? { r: 0, th: 0, ph: 0 } : { r, th: Math.acos(Math.max(-1, Math.min(1, v[2] / r))), ph: (Math.atan2(v[1], v[0]) + 2 * Math.PI) % (2 * Math.PI) }; };
  const fromAng = (r: number, th: number, ph: number): R3 => [r * Math.sin(th) * Math.cos(ph), r * Math.sin(th) * Math.sin(ph), r * Math.cos(th)];
  let cur = ang();
  const sTh = slider(row, "Polar angle θ", 0, Math.PI, 0.01, cur.th, (x) => { cur.th = x; v = fromAng(cur.r, cur.th, cur.ph); draw(); }, (x) => x.toFixed(2));
  const sPh = slider(row, "Azimuth φ", 0, 2 * Math.PI, 0.01, cur.ph, (x) => { cur.ph = x; v = fromAng(cur.r, cur.th, cur.ph); draw(); }, (x) => x.toFixed(2));
  const sR = slider(row, "Radius r (1 = pure, 0 = mixed)", 0, 1, 0.01, cur.r, (x) => { cur.r = x; v = fromAng(cur.r, cur.th, cur.ph); draw(); }, (x) => x.toFixed(2));
  function syncSliders() { const a = ang(); cur = { r: a.r, th: a.r ? a.th : cur.th, ph: a.r ? a.ph : cur.ph }; sTh.set(+cur.th.toFixed(2)); sPh.set(+cur.ph.toFixed(2)); sR.set(+cur.r.toFixed(2)); }
  const cap = el("p", "labnote", p);
  const [L, R] = cols(p, [1.45, 1]);
  const v3 = new View3D(L, 460);
  const st = el("div", "", R), rho = el("div", "texline", R), ket = el("div", "texline", R);
  // many copies
  const det = el("details", "", p);
  det.innerHTML = `<summary class="labnote" style="cursor:pointer;font-weight:600">Measure many copies in any basis</summary>`;
  const mb = { basis: "Z" as "Z" | "X" | "Y", shots: 500 };
  const mr = controls(det);
  seg(mr, "Basis", ["Z", "X", "Y"] as ("Z" | "X" | "Y")[], "Z", (b) => { mb.basis = b; many(); });
  slider(mr, "Copies", 10, 5000, 10, mb.shots, (n) => { mb.shots = n; many(); });
  const mp = new Plot(det, { w: 640, h: 280, x: [-0.6, 1.6], y: [0, 500], title: "" });
  det.addEventListener("toggle", many);
  function many() {
    const comp = { Z: v[2], X: v[0], Y: v[1] }[mb.basis], pp = (1 + comp) / 2;
    let k = 0; for (let i = 0; i < mb.shots; i++) if (Math.random() < pp) k++;
    const labels = { Z: ["|0⟩", "|1⟩"], X: ["|+⟩", "|−⟩"], Y: ["|+i⟩", "|−i⟩"] }[mb.basis];
    mp.o.xTicks = labels.map((l, i) => ({ v: i, label: l })); mp.o.title = `${mb.shots} measurements in the ${mb.basis} basis`;
    mp.setRange([-0.6, 1.6], [0, mb.shots * 1.12]); mp.clear();
    mp.bars([0, 1], [k, mb.shots - k], { colors: [C.cyan, C.violet], labels: [String(k), String(mb.shots - k)], barWidth: 0.55 });
    for (const [x, y] of [[0, pp * mb.shots], [1, (1 - pp) * mb.shots]]) mp.line([x - 0.36, x + 0.36], [y, y], { color: C.amber, width: 3.5 });
    mp.legend([{ label: "Born-rule expectation", color: C.amber }]);
  }
  function draw() {
    const [x, y, z] = v, r = Math.hypot(x, y, z);
    cap.textContent = msg;
    v3.clear();
    for (const [n, vec] of Object.entries(PRESETS)) v3.text(vec.map((c) => c * 1.3) as V3, n, C.text, 14);
    if (trail.length) { v3.line([...trail, v] as V3[], "rgba(180,68,31,0.6)", 2.5); v3.points(trail as V3[], C.pink, 2.6); }
    if (r > 1e-3) v3.line([[x, y, 0], [x, y, z]], "rgba(183,121,31,0.7)", 1.5, [4, 4]);
    v3.arrow([0, 0, 0], [x, y, z], C.amber, 4.5);
    v3.draw();
    const purity = 0.5 * (1 + r * r), type = r > 0.995 ? "Pure" : r < 0.005 ? "Maximally mixed" : "Mixed";
    stats(st, [["Bloch vector", `(${sfmt(x, 2)}, ${sfmt(y, 2)}, ${sfmt(z, 2)})`, "⟨X⟩, ⟨Y⟩, ⟨Z⟩"], ["Purity Tr ρ²", purity.toFixed(3), type], ["P(0) | P(1)", `${((1 + z) / 2).toFixed(2)} | ${((1 - z) / 2).toFixed(2)}`, "Z-basis Born probabilities"]]);
    tex(rho, String.raw`\rho=\tfrac12(I+\vec r\cdot\vec\sigma)=\begin{pmatrix}${((1 + z) / 2).toFixed(2)} & ${(x / 2).toFixed(2)}${sfmt(-y / 2, 2)}i \\ ${(x / 2).toFixed(2)}${sfmt(y / 2, 2)}i & ${((1 - z) / 2).toFixed(2)}\end{pmatrix}`.replace(/−/g, "-"));
    if (r > 0.995) { const a = ang(); tex(ket, String.raw`|\psi\rangle = ${Math.cos(a.th / 2).toFixed(3)}\,|0\rangle + e^{i\,${a.ph.toFixed(2)}}\,${Math.sin(a.th / 2).toFixed(3)}\,|1\rangle`); } else ket.innerHTML = "";
    if ((det as HTMLDetailsElement).open) many();
  }
  draw();
}
