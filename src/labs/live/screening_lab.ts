// The electron gas with interactions: its energy, how it screens a charge, and its plasmons.
import { C, Plot, controls, el, linspace, note, select, slider, stats, tabs, toggle } from "../kit";
import { bisect } from "../solid";

const RY = 13.605693;
/** Perdew–Wang (1992) correlation energy per electron of the uniform gas, in Ry. */
export const ecRy = (rs: number) => { const q = Math.sqrt(rs), A = 0.0310907; return -4 * A * (1 + 0.2137 * rs) * Math.log(1 + 1 / (2 * A * (7.5957 * q + 3.5876 * rs + 1.6382 * rs * q + 0.49294 * rs * rs))); };
export const kinRy = (rs: number) => 2.2099 / (rs * rs), exRy = (rs: number) => -0.91633 / rs;
/** Lindhard function F(q/2k_F), equal to 1 at q = 0. */
export const lindhard = (x: number) => (x < 1e-6 ? 1 : Math.abs(x - 1) < 1e-9 ? 0.5 : 0.5 + ((1 - x * x) / (4 * x)) * Math.log(Math.abs((1 + x) / (1 - x))));
/** k_F and k_TF in units of 1/a₀. */
export const kF = (rs: number) => 1.919158 / rs, kTF = (rs: number) => Math.sqrt((4 * kF(rs)) / Math.PI);
/** r·φ(r)/Q for a point charge in the Lindhard (rpa) gas, r in a₀. */
export function screened(rs: number, r: number[]): number[] {
  const kf = kF(rs), k2 = kTF(rs) ** 2, top = 14 * kf, N = 6000, dq = top / N, q = new Float64Array(N), g = new Float64Array(N);
  for (let i = 0; i < N; i++) { q[i] = (i + 0.5) * dq; const chi = (k2 * lindhard(q[i] / (2 * kf))) / q[i] ** 2; g[i] = -chi / (1 + chi) / q[i]; }
  return r.map((R) => { let s = 0; for (let i = 0; i < N; i++) s += Math.sin(q[i] * R) * g[i]; return 1 + (2 / Math.PI) * s * dq; });
}
/** Induced density around a unit positive charge, times r³ (a₀ units): shows Friedel oscillations. */
export function friedel(rs: number, r: number[]): number[] {
  const kf = kF(rs), k2 = kTF(rs) ** 2, top = 14 * kf, N = 6000, dq = top / N, q = new Float64Array(N), g = new Float64Array(N);
  for (let i = 0; i < N; i++) { q[i] = (i + 0.5) * dq; const chi = (k2 * lindhard(q[i] / (2 * kf))) / q[i] ** 2; g[i] = (q[i] * chi) / (1 + chi) * Math.exp(-((q[i] / (9 * kf)) ** 4)); }
  return r.map((R) => { let s = 0; for (let i = 0; i < N; i++) s += Math.sin(q[i] * R) * g[i]; return (R * R * s * dq) / (2 * Math.PI ** 2); });
}
/** Real part of the rpa dielectric function; q in k_F, w in E_F. */
export function epsRe(q: number, w: number, rs: number) {
  const z = q / 2, u = w / (2 * q), L = (a: number) => (1 - a * a) * Math.log(Math.abs((a + 1) / (a - 1)));
  return 1 + ((kTF(rs) / kF(rs)) ** 2 / (q * q)) * (0.5 + (L(z - u) + L(z + u)) / (8 * z));
}
export const plasmaEF = (rs: number) => (Math.sqrt(12) / rs ** 1.5) / (3.68313 / (rs * rs));
/** Plasmon energy at q (units of E_F), or NaN once it has merged with the electron–hole pairs. */
export const plasmon = (q: number, rs: number) => { const lo = q * q + 2 * q + 1e-7; return epsRe(q, lo, rs) >= 0 ? NaN : bisect((w) => epsRe(q, w, rs), lo, lo + 6 * plasmaEF(rs) + 4, 70); };
const METAL: Record<string, [number, string]> = { "Aluminium (r_s 2.07)": [2.07, "15.3"], "Magnesium (r_s 2.66)": [2.66, "10.6"], "Sodium (r_s 3.93)": [3.93, "5.7"], "Potassium (r_s 4.86)": [4.86, "3.7"] };

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["What holds a metal together", "Screening a charge", "Plasmons"], (i) => { if (i === 1) drawS(); if (i === 2) drawP(); });
  {
    let rs = 3.93;
    const row = controls(p1), on = { c: true };
    slider(row, "Electron spacing r_s (Bohr radii)", 1, 10, 0.01, rs, (v) => { rs = v; draw(); }, (v) => v.toFixed(2));
    toggle(row, "Include correlation", on.c, (v) => { on.c = v; draw(); });
    const pl = new Plot(p1, { w: 760, h: 400, x: [1, 10], y: [-6, 8], title: "Energy per electron of a uniform gas", xLabel: "r_s (larger = more dilute)", yLabel: "energy (eV)" }), st = el("div", "", p1);
    note(p1, "Kinetic energy pushes electrons apart; exchange (Pauli keeping equal spins away from each other) pulls the gas together. Their sum already has a minimum near r_s = 4.8. Correlation, the extra dodging between all electrons, deepens it. Real metals sit between about 2 and 6, held together largely by these two quantum effects.");
    const x = linspace(1, 10, 400);
    function draw() {
      const tot = (r: number) => (kinRy(r) + exRy(r) + (on.c ? ecRy(r) : 0)) * RY; pl.clear();
      pl.line(x, x.map((r) => kinRy(r) * RY), { color: C.pink, width: 2, dash: "7 4" }); pl.line(x, x.map((r) => exRy(r) * RY), { color: C.green, width: 2, dash: "7 4" }); if (on.c) pl.line(x, x.map((r) => ecRy(r) * RY), { color: C.amber, width: 2, dash: "3 4" });
      pl.line(x, x.map(tot), { color: C.cyan, width: 3.2 }); pl.vline(rs, { color: C.violet }); pl.point(rs, tot(rs), { color: C.violet, size: 6 });
      for (const [n, [r]] of Object.entries(METAL)) { pl.point(r, tot(r), { size: 4, color: C.ink2 }); pl.text(r, tot(r) - 0.75, n.slice(0, 2) === "Al" ? "Al" : n.slice(0, 2) === "Ma" ? "Mg" : n.slice(0, 2) === "So" ? "Na" : "K", { size: 11 }); }
      pl.legend([{ label: "total", color: C.cyan }, { label: "kinetic", color: C.pink, dash: "7 4" }, { label: "exchange", color: C.green, dash: "7 4" }, ...(on.c ? [{ label: "correlation", color: C.amber, dash: "3 4" }] : [])]);
      const m = bisect((r) => tot(r + 1e-4) - tot(r - 1e-4), 1.5, 9.5);
      stats(st, [["Total", `${tot(rs).toFixed(2)} eV`, `at r_s = ${rs.toFixed(2)}`], ["Kinetic", `${(kinRy(rs) * RY).toFixed(2)} eV`, "2.21/r_s² Ry"], ["Exchange", `${(exRy(rs) * RY).toFixed(2)} eV`, "−0.916/r_s Ry"], ["Lowest energy", `${tot(m).toFixed(2)} eV`, `at r_s = ${m.toFixed(2)}`]]);
    }
    draw();
  }
  let rs2 = 3, rs3 = "Aluminium (r_s 2.07)";
  slider(controls(p2), "Electron spacing r_s (Bohr radii)", 1.5, 6, 0.1, rs2, (v) => { rs2 = v; drawS(); }, (v) => v.toFixed(1));
  const a = new Plot(p2, { w: 760, h: 300, x: [0, 12], y: [-0.1, 1.05], title: "Potential of a positive charge, as a fraction of the bare Q/r", xLabel: "distance (Bohr radii)", yLabel: "φ(r) / (Q/r)" });
  const b = new Plot(p2, { w: 760, h: 260, x: [0, 40], y: [-1, 1], title: "Electron density gathered around it, × r³", xLabel: "distance (Bohr radii)", yLabel: "r³ δn(r)" });
  const st2 = el("div", "", p2);
  note(p2, "Electrons crowd around the charge and hide it within about an ångström. Thomas–Fermi theory gives a smooth exponential. Lindhard's theory allows for the sharp edge of the Fermi sea, and that edge leaves ripples, Friedel oscillations, which fade slowly as 1/r³. Scanning tunnelling microscopes have photographed them around single atoms.");
  function drawS() {
    if (!p2.classList.contains("on")) return;
    const r = linspace(0.02, 12, 240), ph = screened(rs2, r), k = kTF(rs2), r2 = linspace(0.02, 40, 400), fr = friedel(rs2, r2);
    a.clear(); a.line(r, r.map((x) => Math.exp(-k * x)), { color: C.amber, width: 2, dash: "6 4" }); a.line(r, ph, { color: C.cyan, width: 3 }); a.legend([{ label: "Lindhard", color: C.cyan }, { label: "Thomas–Fermi", color: C.amber, dash: "6 4" }]);
    const mx = Math.max(...fr.filter((_, i) => r2[i] > 5).map(Math.abs)) * 2.2; b.setRange([0, 40], [-mx, mx]); b.clear(); b.line(r2, fr, { color: C.violet, width: 2.4 });
    stats(st2, [["Screening length 1/k_TF", `${((0.529177 * 1) / k).toFixed(2)} Å`, `${(1 / k).toFixed(2)} Bohr radii`], ["Ripple wavelength π/k_F", `${((0.529177 * Math.PI) / kF(rs2)).toFixed(2)} Å`, "set by the diameter of the Fermi sphere"], ["Charge hidden", "100 %", "a metal leaves nothing outside"]]);
  }
  select(controls(p3), "Metal", Object.keys(METAL), rs3, (v) => { rs3 = v; drawP(); });
  const c = new Plot(p3, { w: 760, h: 420, x: [0, 2], y: [0, 5], title: "What the electron gas can be excited to do", xLabel: "wavevector q / k_F", yLabel: "energy (eV)" }), st3 = el("div", "", p3);
  note(p3, "The shaded region holds single electron–hole pairs: one electron lifted out of the Fermi sea. Above it runs the plasmon, all electrons sloshing together. Its energy starts high, at ħω_p, because even the longest-wavelength slosh separates charge. When the plasmon curve meets the shaded region it can decay into pairs and stops being a clean oscillation. Measured with electrons fired through thin films.");
  function drawP() {
    if (!p3.classList.contains("on")) return;
    const [rs, meas] = METAL[rs3], EF = (3.68313 / (rs * rs)) * RY, wp = plasmaEF(rs), q = linspace(0, 2, 200), up = q.map((v) => (v * v + 2 * v) * EF), lo = q.map((v) => Math.max(0, v * v - 2 * v) * EF), qp = linspace(0.02, 2, 160), pw = qp.map((v) => plasmon(v, rs) * EF);
    c.setRange([0, 2], [0, wp * EF * 2.4]); c.clear(); c.poly([...q, ...q.slice().reverse()], [...up, ...lo.reverse()], { fill: "rgba(31,111,168,.16)", color: C.cyan });
    c.line(qp, qp.map((v) => EF * Math.sqrt(wp * wp + (3 / 5) * 4 * v * v)), { color: C.muted, dash: "4 4", width: 1.5 }); c.line([0, ...qp], [wp * EF, ...pw], { color: C.pink, width: 3.2 });
    c.legend([{ label: "plasmon (rpa)", color: C.pink }, { label: "small-q formula", color: C.muted, dash: "4 4" }, { label: "electron–hole pairs", color: C.cyan }], "tl");
    const last = pw.findIndex((v) => Number.isNaN(v)), qc = last > 0 ? qp[last - 1] : NaN;
    stats(st3, [["Plasmon energy ħω_p", `${(wp * EF).toFixed(1)} eV`, `measured: ${meas} eV`], ["Fermi energy", `${EF.toFixed(1)} eV`, "free electrons"], ["Dissolves into pairs at", Number.isNaN(qc) ? "beyond the plot" : `q ≈ ${qc.toFixed(2)} k_F`, "Landau damping"]]);
  }
}
