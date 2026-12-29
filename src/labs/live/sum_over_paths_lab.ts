// Sum over paths: give every path an arrow e^(iS/ħ), add them all, and see the classical path emerge as ħ shrinks.
import { C, Plot, bench, cols, controls, el, linspace, note, plane, seg, slider, stats, tabs, toggle } from "../kit";
import { phaseColor } from "../qm";

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Arrows from every path", "Two slits, every path"]);
  {
    const s = { hb: 0.05, spread: 1 };
    const row = controls(p1);
    seg(row, "Size of ħ", [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1], s.hb, (v) => { s.hb = v; draw(); });
    slider(row, "Range of wiggles included", 0.2, 1.5, 0.05, s.spread, (v) => { s.spread = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1, 1]);
    const pp = new Plot(L, { w: 460, h: 420, x: [0, 1], y: [-1.6, 2.6], title: "Paths coloured by phase S/ħ", xLabel: "time", yLabel: "position" });
    const ch = new Plot(R, { w: 420, h: 420, x: [-1, 1], y: [-1, 1], title: "All the arrows, head to tail", xLabel: "Re", yLabel: "Im" });
    const os = new Plot(p1, { w: 760, h: 230, x: [-1, 1], y: [-1.1, 1.1], title: "Each path's arrow (real part) against the size of its wiggle a", xLabel: "wiggle a" });
    const st = el("div", "", p1);
    note(p1, "Near the classical path (a = 0) the action barely changes, so neighbouring arrows point the same way and add up: the straight middle of the spiral. Far away the phase whirls round and the arrows curl into the two tight <b>spirals</b> (a Cornu spiral), contributing almost nothing. Shrink ħ and the useful band narrows onto the classical path: Newton's mechanics is the ħ → 0 limit of the sum over paths.");
    function draw() {
      const T = 1, X = 1, aa = linspace(-s.spread, s.spread, 601), da = aa[1] - aa[0];
      const S = aa.map((a) => (X * X) / (2 * T) + (Math.PI ** 2 * a * a) / (4 * T));
      const cx = [0], cy = [0];
      S.forEach((v) => { cx.push(cx[cx.length - 1] + Math.cos(v / s.hb) * da); cy.push(cy[cy.length - 1] + Math.sin(v / s.hb) * da); });
      const tx = cx[cx.length - 1], ty = cy[cy.length - 1];
      pp.setRange([0, T], [-s.spread - 0.2, 1 + s.spread + 0.2]); pp.clear();
      const t = linspace(0, T, 60);
      for (let i = 0; i < aa.length; i += 12) { const a = aa[i], ph = (Math.PI ** 2 * a * a) / (4 * T) / s.hb; pp.line(t, t.map((u) => (X * u) / T + a * Math.sin((Math.PI * u) / T)), { color: phaseColor(Math.atan2(Math.sin(ph), Math.cos(ph))), width: 1.4, opacity: 0.75 }); }
      pp.line(t, t.map((u) => (X * u) / T), { color: C.text, width: 4 });
      const xs = [...cx], ys = [...cy], lim = Math.max(...xs.map(Math.abs), ...ys.map(Math.abs)) * 1.15 + 1e-6;
      const xmid = (Math.min(...xs) + Math.max(...xs)) / 2, ymid = (Math.min(...ys) + Math.max(...ys)) / 2, half = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * 0.6 + 1e-6;
      ch.setRange([xmid - half, xmid + half], [ymid - half, ymid + half]); ch.clear();
      ch.line(xs, ys, { color: C.violet, width: 1.6 });
      ch.arrow(0, 0, tx, ty, { color: C.amber, width: 4, label: "total" });
      os.setRange([-s.spread, s.spread], [-1.1, 1.1]); os.clear();
      const band = Math.sqrt((2 * s.hb) / Math.PI);
      os.poly([-band, band, band, -band], [-1.1, -1.1, 1.1, 1.1], { fill: "rgba(217,142,43,0.18)" });
      os.line(aa, S.map((v) => Math.cos(v / s.hb)), { color: C.cyan, width: 1.6 });
      void lim;
      stats(st, [["Paths that count", `|a| ≲ ${band.toFixed(2)}`, "width ∝ √ħ (shaded)"], ["Resultant length", Math.hypot(tx, ty).toFixed(3), "the spirals' ends cancel"], ["Stationary-phase estimate", Math.sqrt((4 * T * s.hb) / Math.PI).toFixed(3), "√(4Tħ/π) from the central paths"]]);
    }
    draw();
  }
  {
    const s = { lam: 0.6, d: 3, w: 0.5, Y: 0, both: true };
    const rig = bench(p2, () => import("../scenes/double_slit"), { ...s, ys: [] as number[], I: [] as number[] }, { title: "Two-slit bench", line: "Particles arrive one dot at a time. The wave that steers them is computed from your settings." });
    const row = controls(p2);
    slider(row, "Wavelength λ", 0.3, 1.5, 0.05, s.lam, (v) => { s.lam = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Slit separation", 1, 6, 0.25, s.d, (v) => { s.d = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Slit width", 0.05, 1.5, 0.05, s.w, (v) => { s.w = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Detector position Y", -12, 12, 0.1, s.Y, (v) => { s.Y = v; draw(); }, (v) => v.toFixed(1));
    toggle(row, "Both slits open", true, (v) => { s.both = v; draw(); });
    const [L, R] = cols(p2, [1.35, 1]);
    const gp = new Plot(L, { w: 520, h: 460, x: [-1, 47], y: [-15, 15], title: "Paths to the detector, by phase", xTicks: false, yTicks: false, margin: { l: 10, r: 10, t: 34, b: 10 }, grid: false, zero: false });
    const ch = plane(R, 1.15, "This detector's arrows", 320);
    const st = el("div", "", R);
    note(p2, "Every route from the source through any point of either slit to your detector contributes one arrow. Where the arrows from the two slits point the same way the screen is bright; where they point opposite ways it is dark. Close one slit and the fine fringes vanish, leaving only the broad single-slit envelope.");
    function draw() {
      const L1 = 10, L2 = 30, k = (2 * Math.PI) / s.lam;
      const pts = [...linspace(s.d / 2 - s.w / 2, s.d / 2 + s.w / 2, 41), ...(s.both ? linspace(-s.d / 2 - s.w / 2, -s.d / 2 + s.w / 2, 41) : [])];
      const r1 = pts.map((p) => Math.hypot(L1, p));
      const Ys = linspace(-14, 14, 900), I = Ys.map((Y) => { let a = 0, b = 0; pts.forEach((p, i) => { const ph = k * (r1[i] + Math.hypot(L2, Y - p)); a += Math.cos(ph); b += Math.sin(ph); }); return (a * a + b * b) / pts.length ** 2; });
      const Im = Math.max(...I);
      rig.set({ ...s, ys: Ys, I });
      gp.clear();
      gp.poly([L1 - 0.25, L1 + 0.25, L1 + 0.25, L1 - 0.25], [-15, -15, 15, 15], { fill: "#3a4048" });
      for (const c of [s.d / 2, ...(s.both ? [-s.d / 2] : [])]) gp.poly([L1 - 0.3, L1 + 0.3, L1 + 0.3, L1 - 0.3], [c - s.w / 2, c - s.w / 2, c + s.w / 2, c + s.w / 2], { fill: "#fbfaf6" });
      pts.filter((_, i) => i % 5 === 0).forEach((p) => { const ph = k * (Math.hypot(L1, p) + Math.hypot(L2, s.Y - p)); gp.line([0, L1, L1 + L2], [0, p, s.Y], { color: phaseColor(Math.atan2(Math.sin(ph), Math.cos(ph))), width: 1.4, opacity: 0.8 }); });
      gp.line([L1 + L2, L1 + L2], [-14, 14], { color: C.text, width: 2 });
      gp.poly([L1 + L2, ...I.map((v) => L1 + L2 + (6 * v) / Im), L1 + L2], [-14, ...Ys, 14], { fill: "rgba(31,111,168,0.14)" });
      gp.line(I.map((v) => L1 + L2 + (6 * v) / Im), Ys, { color: C.cyan, width: 2.2 });
      gp.point(0, 0, { size: 7, color: C.amber, stroke: C.text }); gp.point(L1 + L2, s.Y, { size: 7, color: C.pink, stroke: C.text });
      const cx = [0], cy = [0];
      pts.forEach((p, i) => { const ph = k * (r1[i] + Math.hypot(L2, s.Y - p)); cx.push(cx[cx.length - 1] + Math.cos(ph) / pts.length); cy.push(cy[cy.length - 1] + Math.sin(ph) / pts.length); });
      ch.clear();
      ch.line(cx, cy, { color: C.violet, width: 2 });
      ch.arrow(0, 0, cx[cx.length - 1], cy[cy.length - 1], { color: C.amber, width: 4 });
      ch.point(0, 0, { size: 3, color: C.text });
      stats(st, [["Brightness here", (cx[cx.length - 1] ** 2 + cy[cy.length - 1] ** 2).toFixed(3), "|sum of arrows|²"], ["Fringe spacing", ((s.lam * L2) / s.d).toFixed(2), s.both ? "λ·L/d" : "(one slit: no fringes)"]]);
    }
    draw();
  }
}
