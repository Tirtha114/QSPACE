// Grover search: amplitude amplification finds 1 item in N with about (π/4)√N queries.
import { C, Plot, bench, cols, controls, el, linspace, slider, stats, tabs } from "../kit";

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { nq: 5, marked: 13, k: -1 };
  const rig = bench(p, () => import("../scenes/cryostat"), { q: [] as number[], big: "", small: "", ok: true }, { title: "Grover's search on a chip", line: "Pink: this qubit will probably read 1. Blue: probably 0. Add iterations to find the answer." });
  const row = controls(p), dyn = el("div", "ctl-row", p);
  slider(row, "Qubits", 2, 10, 1, s.nq, (v) => { s.nq = v; s.marked = Math.min(13, 2 ** v - 1); s.k = -1; build(); draw(); });
  const bp = new Plot(p, { w: 760, h: 320, x: [-0.5, 31.5], y: [0, 1.05], title: " ", xLabel: "basis state" });
  const [A, B] = cols(p, [1.3, 1]);
  const kp = new Plot(A, { w: 480, h: 300, x: [0, 10], y: [0, 1.05], title: "Success probability vs iterations (it oscillates!)", xLabel: "k" });
  const gp = new Plot(B, { w: 320, h: 300, x: [-0.2, 1.25], y: [-0.2, 1.25], title: "Geometric picture: each step rotates by 2θ", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
  gp.svg.classList.add("square");
  const st = el("div", "", p);
  const theta = () => Math.asin(1 / Math.sqrt(2 ** s.nq)), kopt = () => Math.floor(Math.PI / (4 * theta()));
  function build() {
    dyn.innerHTML = "";
    const N = 2 ** s.nq, ko = kopt(), kmax = Math.max(3 * ko, 3);
    if (s.k < 0) s.k = ko;
    slider(dyn, "Marked item", 0, N - 1, 1, s.marked, (v) => { s.marked = v; draw(); });
    slider(dyn, "Grover iterations k", 0, kmax, 1, s.k, (v) => { s.k = v; draw(); });
  }
  function draw() {
    const N = 2 ** s.nq, th = theta(), ko = kopt(), k = s.k, ps = Math.sin((2 * k + 1) * th) ** 2, rest = (1 - ps) / (N - 1);
    const xs = Array.from({ length: N }, (_, i) => i), bits = s.marked.toString(2).padStart(s.nq, "0");
    rig.set({ q: [...bits].map((b) => (b === "1" ? ps : 0) + rest * (N / 2 - (b === "1" ? 1 : 0))), big: `${(100 * ps).toFixed(1)} %`, small: `chance of reading ${bits}`, ok: ps > 0.5 });
    bp.o.title = `Measurement probabilities after k = ${k} iterations`;
    bp.setRange([-0.5, N - 0.5], [0, 1.05]); bp.clear();
    bp.bars(xs, xs.map((i) => (i === s.marked ? ps : rest)), { colors: xs.map((i) => (i === s.marked ? C.pink : C.cyan)), barWidth: 0.85 });
    const kmax = Math.max(3 * ko, 3), ks = Array.from({ length: kmax + 1 }, (_, i) => i), pk = ks.map((q) => Math.sin((2 * q + 1) * th) ** 2);
    kp.setRange([-0.3, kmax + 0.3], [0, 1.05]); kp.clear();
    kp.line(ks, pk, { color: C.violet, width: 3 });
    ks.forEach((q) => kp.point(q, pk[q], { size: 3.5, color: C.violet, stroke: "none" }));
    kp.point(k, ps, { size: 8, color: C.pink });
    const ang = (2 * k + 1) * th, tt = linspace(0, Math.PI / 2, 50);
    gp.clear();
    gp.line(tt.map(Math.cos), tt.map(Math.sin), { color: "rgba(148,163,184,.5)", width: 1.5 });
    gp.line([0, 1.1], [0, 0], { color: "#d4cfc2", width: 1 }); gp.line([0, 0], [0, 1.1], { color: "#d4cfc2", width: 1 });
    gp.arrow(0, 0, Math.cos(ang), Math.sin(ang), { color: C.amber, width: 5 });
    gp.text(1.08, -0.07, "|rest⟩", { color: C.muted }); gp.text(0, 1.15, "|marked⟩", { color: C.pink });
    stats(st, [["Search space", `N = ${N}`, ""], ["Optimal k", String(ko), "⌊π/(4θ)⌋ ≈ (π/4)√N"], ["Success now", `${(100 * ps).toFixed(2)}%`, ""], ["Classical average", `${Math.round((N + 1) / 2)} queries`, "vs ~√N quantum"]]);
  }
  build(); draw();
}
