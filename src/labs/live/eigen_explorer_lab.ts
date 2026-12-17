// Eigen-explorer: the directions a 2×2 matrix only stretches, and the characteristic polynomial that names them.
import { C, Plot, cols, controls, el, linspace, note, plane, select, slider, stats, tabs, toggle, verdict } from "../kit";

const PRE: Record<string, [number, number, number, number]> = {
  "Symmetric [[2,1],[1,2]]": [2, 1, 1, 2], "Pauli X": [0, 1, 1, 0], "Pauli Z": [1, 0, 0, -1],
  "Rotation 60° (no real eigenvectors)": [0.5, -0.87, 0.87, 0.5], "Shear (one eigen-direction)": [1, 1, 0, 1],
  "Projector |+⟩⟨+|": [0.5, 0.5, 0.5, 0.5],
};

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { a: 2, b: 1, c: 1, d: 2, sym: false };
  const top = controls(p);
  const row = controls(p);
  const sa = slider(row, "a", -2, 2, 0.05, s.a, (v) => { s.a = v; draw(); }, (v) => v.toFixed(2));
  const sb = slider(row, "b", -2, 2, 0.05, s.b, (v) => { s.b = v; if (s.sym) { s.c = v; sc.set(v); } draw(); }, (v) => v.toFixed(2));
  const sc = slider(row, "c", -2, 2, 0.05, s.c, (v) => { s.c = v; if (s.sym) { s.b = v; sb.set(v); } draw(); }, (v) => v.toFixed(2));
  const sd = slider(row, "d", -2, 2, 0.05, s.d, (v) => { s.d = v; draw(); }, (v) => v.toFixed(2));
  select(top, "Start from", Object.keys(PRE), "Symmetric [[2,1],[1,2]]", (v) => {
    [s.a, s.b, s.c, s.d] = PRE[v]; sa.set(s.a); sb.set(s.b); sc.set(s.c); sd.set(s.d); draw();
  });
  toggle(top, "Hermitian (c = b)", false, (v) => { s.sym = v; if (v) { s.c = s.b; sc.set(s.b); } draw(); });
  const [L, R] = cols(p, [1.25, 1]);
  const pl = plane(L, 2.4, "At each point v on the circle, an arrow along Av", 470);
  const cp = new Plot(R, { w: 460, h: 270, x: [-3.5, 3.5], y: [-4, 6], title: "λ² − (tr A) λ + det A", xLabel: "λ", xTicks: 1 });
  const st = el("div", "", R), vd = el("div", "", R), vd2 = el("div", "", R);
  note(p, "Amber arrows point straight out from (or into) the centre: there A only stretches v. Those are the eigen-directions, and the dashed lines extend them. Make the matrix symmetric and they always snap to right angles.");

  function draw() {
    const { a, b, c, d } = s, tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
    pl.clear();
    pl.circle(0, 0, 1, { color: "#b9b3a5", dash: "", width: 1 });
    for (let k = 0; k < 36; k++) {
      const t = (2 * Math.PI * k) / 36, vx = Math.cos(t), vy = Math.sin(t);
      const Ax = a * vx + b * vy, Ay = c * vx + d * vy, n = Math.hypot(Ax, Ay);
      const parallel = Math.abs(vx * Ay - vy * Ax) < 0.06 * (n + 1e-9);
      pl.arrow(vx, vy, vx + 0.35 * Ax, vy + 0.35 * Ay, { color: parallel ? C.amber : "rgba(27,31,36,0.45)", width: parallel ? 2.4 : 1.2, head: parallel ? 9 : 6 });
    }
    if (disc >= -1e-12) {
      const sq = Math.sqrt(Math.max(0, disc));
      [(tr - sq) / 2, (tr + sq) / 2].forEach((lam, k) => {
        // eigenvector of [[a,b],[c,d]] for λ
        let vx = b, vy = lam - a;
        if (Math.hypot(vx, vy) < 1e-9) { vx = lam - d; vy = c; }
        if (Math.hypot(vx, vy) < 1e-9) { vx = k === 0 ? 1 : 0; vy = k === 0 ? 0 : 1; }
        const n = Math.hypot(vx, vy); vx /= n; vy /= n;
        const col = [C.violet, C.cyan][k];
        pl.line([-2.2 * vx, 2.2 * vx], [-2.2 * vy, 2.2 * vy], { color: col, width: 2.2, dash: "7 5" });
        pl.text(2.05 * vx, 2.05 * vy + 0.15, `λ = ${lam.toFixed(2)}`, { color: col, size: 13, weight: 600 });
      });
    }
    cp.clear();
    const lam = linspace(-3.5, 3.5, 400);
    cp.line(lam, lam.map((x) => x * x - tr * x + det), { color: C.text, width: 2.5 });
    if (disc >= 0) {
      const r1 = (tr - Math.sqrt(disc)) / 2, r2 = (tr + Math.sqrt(disc)) / 2;
      cp.point(r1, 0, { size: 7, color: C.violet, stroke: C.text }); cp.point(r2, 0, { size: 7, color: C.cyan, stroke: C.text });
      stats(st, [["eigenvalues", `${r1.toFixed(2)}, ${r2.toFixed(2)}`, "roots of the curve"], ["sum = trace", (r1 + r2).toFixed(2), `tr A = ${tr.toFixed(2)}`], ["product = det", (r1 * r2).toFixed(2), `det A = ${det.toFixed(2)}`]]);
      verdict(vd, "", "");
    } else {
      stats(st, [["eigenvalues", `${(tr / 2).toFixed(2)} ± ${(Math.sqrt(-disc) / 2).toFixed(2)}i`, "complex: no real direction is kept"], ["trace", tr.toFixed(2), ""], ["det", det.toFixed(2), ""]]);
      verdict(vd, "info", "<b>No real eigen-directions.</b> The curve never touches zero: every arrow turns, as for a rotation.");
    }
    verdict(vd2, s.sym ? "win" : "", "<b>Hermitian:</b> the eigenvalues are real and the two eigen-directions are at right angles, as the theorems promise.");
  }
  draw();
}
