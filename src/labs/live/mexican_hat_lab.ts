// Mexican hat: a symmetric potential with an asymmetric bottom — heat it to restore the symmetry, gauge it to give a force mass.
import { C, Plot, type V3, View3D, cols, controls, el, linspace, note, slider, stats, tabs, verdict } from "../kit";

/** A ball released near the top, rolling with friction on V = −μ²ρ² + λρ⁴. */
function ballPath(mu2: number, lam: number, ang: number, gamma = 0.35, T = 40, dt = 0.01) {
  let px = 0.04 * Math.cos(ang), py = 0.04 * Math.sin(ang), vx = 0, vy = 0;
  const out: [number, number][] = [[px, py]];
  for (let i = 0; i < Math.round(T / dt); i++) {
    const r2 = px * px + py * py, f = 2 * mu2 - 4 * lam * r2;
    vx += dt * (f * px - gamma * vx); vy += dt * (f * py - gamma * vy);
    px += dt * vx; py += dt * vy;
    if (i % 10 === 0) out.push([px, py]);
  }
  return out;
}
const HAT = [[20, 50, 77], [31, 111, 168], [207, 224, 238], [251, 243, 230]], HPOS = [0, 0.25, 0.6, 1];
const hatColor = (u: number) => { let j = 0; while (j < 2 && u > HPOS[j + 1]) j++; const t = Math.max(0, Math.min(1, (u - HPOS[j]) / (HPOS[j + 1] - HPOS[j]))); return `rgb(${HAT[j].map((c, k) => Math.round(c + (HAT[j + 1][k] - c) * t)).join(",")})`; };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["The potential", "Higgs mechanism and superconductors"]);
  {
    const s = { T: 0.3, ang: 40 }, lam = 0.25;
    const row = controls(p1);
    slider(row, "Temperature T / T_c", 0, 1.5, 0.05, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Which way the ball is nudged", 0, 359, 1, s.ang, (v) => { s.ang = v; draw(); }, (v) => `${v}°`);
    const [L, R] = cols(p1, [1.35, 1]);
    const v3 = new View3D(L, 480, { sphere: false });
    v3.el = 0.4;
    const sp = new Plot(R, { w: 380, h: 260, x: [-2.6, 2.6], y: [-1.3, 3], title: "A slice through the middle", xLabel: "φ₁", yLabel: "V" });
    const st = el("div", "", R), vd = el("div", "", p1);
    const g = linspace(-2.6, 2.6, 41), rr = linspace(-2.6, 2.6, 300);
    // screen coordinates: φ in [−2.6, 2.6] → [−1, 1]; V in [−1.2, 4] → a box 0.55 as tall
    const P = (x: number, y: number, z: number): V3 => [x / 2.6, y / 2.6, (Math.min(z, 4) - 1.4) * 0.2115];
    function draw() {
      const mu2 = 1 - s.T * s.T, v = Math.sqrt(Math.max(mu2, 0) / (2 * lam)), V = (x: number, y: number) => { const r2 = x * x + y * y; return -mu2 * r2 + lam * r2 * r2; };
      v3.clear();
      for (let i = 0; i < g.length; i++) for (let j = 0; j + 1 < g.length; j++) {
        const za = V(g[j], g[i]), zb = V(g[j + 1], g[i]);
        if (za < 4 || zb < 4) v3.line([P(g[j], g[i], za), P(g[j + 1], g[i], zb)], hatColor((Math.min(za, 4) + 1.2) / 5.2), 1.2);
        const zc = V(g[i], g[j]), zd = V(g[i], g[j + 1]);
        if (zc < 4 || zd < 4) v3.line([P(g[i], g[j], zc), P(g[i], g[j + 1], zd)], hatColor((Math.min(zc, 4) + 1.2) / 5.2), 1.2);
      }
      if (v > 0.05) { const t = linspace(0, 2 * Math.PI, 120); v3.line(t.map((a) => P(v * Math.cos(a), v * Math.sin(a), V(v, 0) + 0.02)), C.pink, 3, [6, 4]); }
      const path = ballPath(mu2, lam, (s.ang * Math.PI) / 180), end = path[path.length - 1];
      v3.line(path.map(([x, y]) => P(x, y, V(x, y) + 0.05)), C.amber, 3.5);
      v3.points([P(end[0], end[1], V(end[0], end[1]) + 0.12)], C.amber, 6);
      v3.text(P(2.9, 0, -1.2), "φ₁"); v3.text(P(0, 2.9, -1.2), "φ₂"); v3.text(P(0, 0, 4.2), "V");
      v3.draw();
      sp.clear();
      sp.line(rr, rr.map((x) => V(x, 0)), { color: C.cyan, width: 3 });
      if (v > 0.05) for (const sg of [-1, 1]) sp.point(sg * v, V(v, 0), { size: 5.5, color: C.pink, stroke: "none" });
      const mH = mu2 > 0 ? Math.sqrt(2 * mu2) * Math.SQRT2 : Math.sqrt(-2 * mu2);
      stats(st, [["Vacuum value v", v.toFixed(3), "radius of the valley (pink)"], ["Radial (Higgs) mass", mH.toFixed(3), "curvature across the valley"], ["Goldstone mass", mu2 > 0 ? "0" : "—", "motion along the valley costs nothing"]]);
      if (mu2 <= 0) verdict(vd, "lose", "<b>Symmetry restored.</b> Above T_c the hump is gone and the lowest point is the centre: the vacuum is symmetric again. The early universe was in this phase until it cooled through the electroweak transition about 10⁻¹¹ s after the Big Bang.");
      else { vd.innerHTML = ""; note(vd, "The potential is perfectly round, yet the ball cannot stay balanced on the hump: it rolls down and settles at <b>one</b> point of the circular valley, chosen by the tiny nudge. That is spontaneous symmetry breaking. Wiggling across the valley costs energy (a massive particle, the Higgs); rolling around it costs none (a massless Goldstone boson)."); }
    }
    draw();
  }
  const h = { e: 0.6, v: 1.5, ns: 28 };
  const row = controls(p2);
  slider(row, "Gauge coupling e", 0, 1.5, 0.05, h.e, (v) => { h.e = v; drawH(); }, (v) => v.toFixed(2));
  slider(row, "Vacuum value v", 0, 3, 0.05, h.v, (v) => { h.v = v; drawH(); }, (v) => v.toFixed(2));
  const [L2, R2] = cols(p2, [1, 1]);
  const bp = new Plot(L2, { w: 380, h: 360, x: [-0.6, 1.6], y: [0, 4.6], title: "Counting degrees of freedom", yLabel: "real degrees of freedom", xTicks: [{ v: 0, label: "before" }, { v: 1, label: "after" }] });
  // stacked bars: before = photon 2 + scalar 2, after = massive vector 3 + Higgs 1
  for (const [x, y0, y1, col, lab] of [[0, 0, 2, C.cyan, "photon: 2"], [0, 2, 4, C.pink, "scalar: 2"], [1, 0, 3, C.cyan, "massive vector: 3"], [1, 3, 4, C.pink, "Higgs: 1"]] as [number, number, number, string, string][]) {
    bp.poly([x - 0.35, x + 0.35, x + 0.35, x - 0.35], [y0, y0, y1, y1], { fill: col, color: "#fff", width: 1.5 });
    bp.text(x, (y0 + y1) / 2, lab, { color: "#fff", size: 12, weight: 600 });
  }
  slider(R2, "Superconductor: Cooper-pair electron density (log₁₀ per m³)", 26, 29.5, 0.05, h.ns, (v) => { h.ns = v; drawH(); }, (v) => v.toFixed(2));
  const st2 = el("div", "", R2);
  note(p2, "Gauge the symmetry and the Goldstone boson is no longer a separate particle: it becomes the longitudinal polarisation of the force carrier, which turns massive. The count of degrees of freedom is the same before and after (4 = 2 + 2 = 3 + 1). In a superconductor the photon acquires a mass this way, so magnetic fields die off within the London depth (tens of nanometres): the Meissner effect. In the Standard Model the same mechanism gives the W and Z their masses.");
  function drawH() {
    const mA = h.e * h.v, me = 9.1093837e-31, mu0 = 1.25663706e-6, qe = 1.602176634e-19, lamL = Math.sqrt(me / (mu0 * 10 ** h.ns * qe * qe));
    stats(st2, [["Vector mass m_A = e v", mA.toFixed(3), "the eaten Goldstone is its 3rd polarisation"], ["Range of the force", mA > 0 ? (1 / mA).toFixed(2) : "∞", "1/m_A: a massive carrier gives a short range"], ["London penetration depth", `${(lamL * 1e9).toFixed(1)} nm`, "the photon's mass inside a superconductor"]]);
  }
  drawH();
}
