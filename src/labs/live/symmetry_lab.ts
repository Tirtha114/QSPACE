// Symmetry and degeneracy: squash a square box or thread flux through a ring, and watch degenerate levels split.
import { C, Plot, cols, controls, el, linspace, note, select, slider, stats, tabs, verdict } from "../kit";
import { signedColor, zeroContour } from "../qm";

type Pair = [number, number];
const PAIRS: Pair[] = [];
for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) PAIRS.push([i, j]);

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Square → rectangle", "Ring with magnetic flux"]);
  {
    const s = { rho: 1, pick: 1, mix: 30 };
    const row = controls(p1);
    slider(row, "Shape of the box: height ÷ width", 0.5, 2, 0.01, s.rho, (v) => { s.rho = v; draw(); }, (v) => v.toFixed(2));
    const selBox = el("div", "", row);
    const [L, R] = cols(p1, [1.25, 1]);
    const sp = new Plot(L, { w: 480, h: 470, x: [0.5, 2], y: [0, 30], title: "Levels as the box is stretched", xLabel: "height ÷ width", yLabel: "energy (units of E₁)" });
    const mixBox = el("div", "", R);
    const mixCtl = slider(mixBox, "Mix the degenerate pair", 0, 90, 5, s.mix, (v) => { s.mix = v; draw(); }, (v) => `${v}°`);
    const pp = new Plot(R, { w: 380, h: 380, x: [0, 1], y: [0, 1], title: "ψ(x, y) and its nodal lines", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
    pp.svg.classList.add("square");
    const st = el("div", "", p1), vd = el("div", "", p1);
    let names = "";
    void mixCtl;
    function draw() {
      const rho = s.rho, E = (pq: Pair) => pq[0] ** 2 + (pq[1] / rho) ** 2;
      const low = PAIRS.slice().sort((a, b) => E(a) - E(b)).slice(0, 10);
      const levels: [number, Pair[]][] = [];
      for (const pq of low) { if (levels.length && Math.abs(E(pq) - levels[levels.length - 1][0]) < 1e-6) levels[levels.length - 1][1].push(pq); else levels.push([E(pq), [pq]]); }
      const nm = levels.map(([e, ps]) => `E = ${e.toFixed(3)}  (${ps.map((p) => p.join(",")).join(", ")})`);
      if (nm.join("|") !== names) {
        // the level list changes as the shape changes; keep the same position in it
        names = nm.join("|");
        s.pick = Math.min(s.pick, levels.length - 1);
        selBox.innerHTML = "";
        select(selBox, "Level to draw", nm, nm[s.pick], (v) => { s.pick = nm.indexOf(v); draw(); });
      }
      const rr = linspace(0.5, 2, 301);
      sp.clear();
      for (const pq of PAIRS) {
        const y = rr.map((r) => pq[0] ** 2 + (pq[1] / r) ** 2);
        if (Math.min(...y) > 30) continue;
        const sym = pq[0] === pq[1];
        sp.line(rr, y, { color: pq[0] < pq[1] ? C.cyan : pq[0] > pq[1] ? C.pink : C.muted, width: sym ? 1.2 : 1.6, dash: sym ? "2 3" : "" });
      }
      sp.vline(rho, { color: C.amber, width: 2, dash: "" });
      for (const [e, ps] of levels) sp.point(rho, e, { size: 4.5 + 2.5 * (ps.length - 1), color: ps.length > 1 ? C.amber : C.text });
      const [e, ps] = levels[s.pick];
      mixBox.style.display = ps.length > 1 ? "" : "none";
      const th = ps.length > 1 ? (s.mix * Math.PI) / 180 : 0, a = ps[0], b = ps.length > 1 ? ps[1] : ps[0];
      const xs = linspace(0, 1, 90), ys = linspace(0, rho, Math.max(30, Math.round(90 * rho)));
      const Z = ys.map((y) => xs.map((x) => Math.cos(th) * Math.sin(a[0] * Math.PI * x) * Math.sin((a[1] * Math.PI * y) / rho) + Math.sin(th) * Math.sin(b[0] * Math.PI * x) * Math.sin((b[1] * Math.PI * y) / rho)));
      const zl = Math.max(...Z.flat().map(Math.abs)) || 1, side = Math.max(1, rho);
      pp.setRange([(1 - side) / 2, (1 + side) / 2], [(rho - side) / 2, (rho + side) / 2]); pp.clear();
      pp.heat(xs, ys, Z.map((r) => r.map((v) => 0.5 + v / (2 * zl))), signedColor, 1);
      // nodal lines, leaving out the box edges where ψ is zero anyway
      const [cx, cy] = zeroContour(xs.slice(1, -1), ys.slice(1, -1), Z.slice(1, -1).map((r) => r.slice(1, -1)));
      pp.line(cx, cy, { color: C.text, width: 1.5 });
      pp.poly([0, 1, 1, 0], [0, 0, rho, rho], { color: C.text, width: 1.6 });
      const ndeg = levels.reduce((acc, [, p]) => acc + p.length - 1, 0), square = Math.abs(rho - 1) < 1e-9;
      stats(st, [["Shape", square ? "square" : `rectangle ${rho.toFixed(2)}`, "symmetry group of the box"], ["Degenerate pairs (lowest 10)", String(ndeg), "states sharing one energy"], ["This level", `${e.toFixed(3)} E₁`, `${ps.length}-fold degenerate`]]);
      if (square) verdict(vd, "win", "<b>Square: extra symmetry, extra degeneracy.</b> A 90° rotation swaps x and y, mapping the state (n<sub>x</sub>, n<sub>y</sub>) onto (n<sub>y</sub>, n<sub>x</sub>). Both must have the same energy. Mix them and you get new shapes, all with that same energy: only the <i>space</i> of states is fixed by symmetry.");
      else { vd.innerHTML = ""; note(vd, "Stretch the box away from a square and the rotation symmetry is gone: the pairs split (the blue and pink lines separate). Some lines still cross at special shapes such as height ÷ width = 2; those are <i>accidental</i> degeneracies, not forced by any symmetry of the shape."); }
    }
    draw();
  }
  {
    const s = { phi: 0, m: 1 };
    const row = controls(p2);
    slider(row, "Magnetic flux through the ring Φ / Φ₀", -1.5, 1.5, 0.01, s.phi, (v) => { s.phi = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Draw the state with m =", -3, 3, 1, s.m, (v) => { s.m = v; draw(); });
    const [L, R] = cols(p2, [1.3, 1]);
    const lp = new Plot(L, { w: 500, h: 420, x: [-1.5, 1.5], y: [0, 6], title: "Ring levels E_m = (m − Φ/Φ₀)²", xLabel: "flux Φ / Φ₀", yLabel: "energy (ħ²/2mR²)" });
    const cp = new Plot(L, { w: 500, h: 230, x: [-1.5, 1.5], y: [-1.1, 1.1], title: "Persistent current −dE/dΦ", xLabel: "Φ / Φ₀", yLabel: "current" });
    const rp = new Plot(R, { w: 360, h: 360, x: [-1.45, 1.45], y: [-1.45, 1.45], title: " ", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
    rp.svg.classList.add("square");
    const st = el("div", "", R), vd = el("div", "", p2);
    const ff = linspace(-1.5, 1.5, 601), ms = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
    function draw() {
      lp.clear();
      for (const m of ms) lp.line(ff, ff.map((f) => (m - f) ** 2), { color: m === s.m ? C.violet : "#9aa3ad", width: m === s.m ? 2.6 : 1.3 });
      lp.line(ff, ff.map((f) => Math.min(...ms.map((m) => (m - f) ** 2))), { color: C.amber, width: 4 });
      lp.vline(s.phi, { color: C.text, width: 1.5 });
      for (const m of ms) lp.point(s.phi, (m - s.phi) ** 2, { size: 4, color: C.text });
      cp.clear();
      // ground state m is the whole number nearest Φ/Φ₀, and −dE/dΦ = 2(m − Φ/Φ₀)
      const cur = ff.map((f) => 2 * (Math.round(f) - f));
      cp.line(ff, cur, { color: C.cyan, width: 2.5, fill: "rgba(31,111,168,0.14)" });
      cp.vline(s.phi, { color: C.text, width: 1.5 });
      const th = linspace(0, 2 * Math.PI, 361);
      rp.o.title = `Re ψ for m = ${s.m} round the ring`;
      rp.clear();
      rp.line(th.map(Math.cos), th.map(Math.sin), { color: "#d4cfc2", width: 10 });
      rp.line(th.map((t) => (1 + 0.3 * Math.cos(s.m * t)) * Math.cos(t)), th.map((t) => (1 + 0.3 * Math.cos(s.m * t)) * Math.sin(t)), { color: C.violet, width: 3 });
      const rr = 0.22 * Math.min(1, Math.abs(s.phi) + 0.2);
      rp.poly(th.map((t) => rr * Math.cos(t)), th.map((t) => rr * Math.sin(t)), { fill: "rgba(217,142,43,0.8)" });
      const Ec = ms.map((m) => [(m - s.phi) ** 2, m]).sort((a, b) => a[0] - b[0]), deg = Math.abs(Ec[0][0] - Ec[1][0]) < 1e-9;
      stats(st, [["Ground state", `m = ${Ec[0][1]}`, "lowest (m − Φ/Φ₀)²"], ["Degenerate?", deg ? "yes" : "no", "only at whole and half flux quanta"], ["Period", "Φ₀ = h/e", "everything repeats"]]);
      if (Math.abs(s.phi) < 1e-9) verdict(vd, "win", "<b>No flux: m and −m are degenerate.</b> Running round clockwise or anticlockwise costs the same energy. That is time-reversal symmetry (and the mirror symmetry of the ring) at work.");
      else { vd.innerHTML = ""; note(vd, "Flux through the hole breaks time-reversal symmetry: clockwise and anticlockwise now differ, so the m, −m pairs split. The electron never touches the magnetic field (it is all inside the hole), yet its energies change: the Aharonov–Bohm effect again. The pattern repeats every flux quantum Φ₀ = h/e, and the ground state carries a <b>persistent current</b>, seen in tiny metal rings."); }
    }
    draw();
  }
}
