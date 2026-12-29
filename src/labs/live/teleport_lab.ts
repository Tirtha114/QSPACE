// Teleportation: pick a state, run the protocol, and see what Bob holds before and after the two bits arrive.
import { C, Plot, bench, controls, el, linspace, note, plane, slider, stats, tabs } from "../kit";

type V = [number, number, number];

export function mount(root: HTMLElement) {
  const s = { th: 60, ph: 40, p: 1 };
  const rig = bench(root, () => import("../scenes/teleport"), { n: [0, 0, 1] as V, p: 1 }, { title: "Teleportation bench", line: "Share a pair, measure, send two ordinary bits, correct. The state is never in two places." });
  const row = controls(root);
  slider(row, "Polar angle θ", 0, 180, 5, s.th, (v) => { s.th = v; draw(); }, (v) => `${v}°`);
  slider(row, "Azimuth φ", 0, 355, 5, s.ph, (v) => { s.ph = v; draw(); }, (v) => `${v}°`);
  slider(row, "Quality of the shared pair p", 0, 1, 0.05, s.p, (v) => { s.p = v; draw(); }, (v) => v.toFixed(2));
  el("p", "labnote", root, "Shared state p|Φ⁺⟩⟨Φ⁺| + (1 − p)𝟙/4.");
  const st = el("div", "", root);
  const [t1, t2] = tabs(root, ["Bob's state per outcome", "Fidelity vs pair quality"], () => draw());
  const tbl = el("div", "", t1);
  tbl.style.overflowX = "auto";
  const bp = plane(t1, 1.2, "Bloch vectors projected on the x–z plane", 420);
  const fp = new Plot(t2, { w: 760, h: 380, x: [0, 1], y: [0.45, 1.02], title: "Average fidelity of the teleported state", xLabel: "pair quality p", yLabel: "fidelity" });
  note(root, "Each of Alice's four results leaves Bob's qubit in a Pauli-rotated copy of the state, so before her two bits arrive his qubit is, on average, completely random. The correction undoes the rotation. With a noisy pair the Bloch vector shrinks by p, and teleportation beats the best classical strategy exactly when the pair is entangled, p > 1/3.");
  const COL = [C.cyan, C.amber, C.violet, C.green], pp = linspace(0, 1, 101);
  const f3 = (v: V) => `(${v.map((x) => `${x >= 0 ? "+" : "−"}${Math.abs(x).toFixed(2)}`).join(", ")})`;
  function draw() {
    const t = (s.th * Math.PI) / 180, f = (s.ph * Math.PI) / 180, n: V = [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)];
    rig.set({ n, p: s.p });
    // Bob's qubit for outcomes 00, 01, 10, 11 is ψ, Xψ, Zψ, XZψ: X flips (y, z), Z flips (x, y), XZ flips (x, z)
    const before: [string, string, V][] = [["00", "nothing", n], ["01", "X", [n[0], -n[1], -n[2]]], ["10", "Z", [-n[0], -n[1], n[2]]], ["11", "X then Z", [-n[0], n[1], -n[2]]]];
    const after: V = [s.p * n[0], s.p * n[1], s.p * n[2]], fid = (1 + s.p) / 2;
    stats(st, [["Each outcome", "probability 1/4", "independent of the state"], ["Bob before the bits", "𝟙/2", "averaged over outcomes: no signal"], ["Fidelity after correction", fid.toFixed(3), "(1 + p)/2 for every input"], ["Best without entanglement", "0.667", "measure-and-prepare limit 2/3"]]);
    if (t1.classList.contains("on")) {
      tbl.innerHTML = `<table class="res"><tr><th>Alice's bits m₁m₂</th><th>Bob applies</th><th>Bob before (x, y, z)</th><th>after correction</th></tr>${before.map(([m, a, v]) => `<tr><td>${m}</td><td>${a}</td><td>${f3(v)}</td><td>${f3(after)}</td></tr>`).join("")}</table>`;
      bp.clear();
      bp.circle(0, 0, 1, { color: C.muted, width: 1, dash: "" });
      before.forEach(([m, , v], i) => { bp.line([0, v[0]], [0, v[2]], { color: COL[i], width: 2 }); bp.point(v[0], v[2], { size: 4.5, color: COL[i] }); });
      bp.line([0, after[0]], [0, after[2]], { color: C.pink, width: 4, dash: "2 3" }); bp.point(after[0], after[2], { size: 6, color: C.pink });
      bp.legend([...before.map(([m], i) => ({ label: `outcome ${m}`, color: COL[i] })), { label: "Bob after correction", color: C.pink, dash: "2 3" }]);
    } else {
      fp.clear();
      fp.hline(2 / 3, { color: C.amber, label: "classical limit 2/3" });
      fp.vline(1 / 3, { color: C.muted, dash: "2 3", label: "entangled for p > 1/3" });
      fp.line(pp, pp.map((x) => (1 + x) / 2), { color: C.cyan, width: 3 });
      fp.point(s.p, fid, { size: 6, color: C.pink });
    }
  }
  draw();
}
