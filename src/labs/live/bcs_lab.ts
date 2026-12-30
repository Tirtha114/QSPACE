// BCS superconductor: the energy gap, its temperature dependence and the tunnelling spectrum.
import { C, Plot, bench, cols, controls, el, linspace, note, slider, stats, tabs } from "../kit";

const KB_MEV = 0.08617333;
/** Δ(T)/Δ(0): an accurate interpolation of the BCS gap equation solution. */
const bcsGap = (t: number) => (t < 1 ? Math.tanh(1.74 * Math.sqrt(1 / Math.max(t, 1e-6) - 1)) : 0);
/** Principal square root of a complex number. */
function csqrt(re: number, im: number): [number, number] {
  const r = Math.hypot(re, im), a = Math.sqrt((r + re) / 2), b = Math.sqrt(Math.max(0, (r - re) / 2));
  return [a, im < 0 ? -b : b];
}

/** Measured: element, T_c in kelvin, 2Δ(0)/k_BT_c from tunnelling (values as tabulated in Ashcroft and Mermin, Solid State Physics, table 34.3). */
const GAPS: [string, number, number][] = [["Cd", 0.56, 3.2], ["Zn", 0.88, 3.2], ["Al", 1.2, 3.4], ["Tl", 2.39, 3.6], ["In", 3.4, 3.6], ["Sn", 3.72, 3.5], ["Hg", 4.15, 4.6], ["Ta", 4.48, 3.6], ["V", 5.38, 3.4], ["Pb", 7.19, 4.3], ["Nb", 9.26, 3.8]];
export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { Tc: 9.2, tr: 0.3, g: 0.05 };
  const rig = bench(p, () => import("../scenes/levitation"), { t: s.tr, Tc: s.Tc, gap: bcsGap(s.tr) }, { title: "Magnet over a superconductor", line: "Warm the disc past T_c and the magnet drops. Blue lines: its field, kept out of the cold disc." });
  const row = controls(p);
  slider(row, "Critical temperature T_c (K)", 1, 100, 0.1, s.Tc, (v) => { s.Tc = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Temperature T / T_c", 0, 1.2, 0.01, s.tr, (v) => { s.tr = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Broadening Γ (meV)", 0.005, 0.5, 0.005, s.g, (v) => { s.g = v; draw(); }, (v) => v.toFixed(3));
  const st = el("div", "", p);
  const [A, B] = cols(p, [1, 1]);
  const gp = new Plot(A, { w: 420, h: 340, x: [0, 1.2], y: [0, 1.1], title: "Gap closes at T_c", xLabel: "T / T_c", yLabel: "Δ(T) / Δ(0)" });
  const dp = new Plot(B, { w: 420, h: 340, x: [-1, 1], y: [0, 4], title: "Quasiparticle density of states (Dynes)", xLabel: "E (meV)", yLabel: "N_s(E) / N_n" });
  const mp = new Plot(p, { w: 760, h: 300, x: [0.4, 12], y: [2.9, 4.9], xLog: true, title: "Measured: the gap of eleven metals, compared with their critical temperature", xLabel: "T_c (K)", yLabel: "2Δ(0) / k_BT_c" });
  note(p, "Most metals lie close to the value of the simple theory, whatever their critical temperature. Lead and mercury lie well above it: there the electrons couple to the lattice so strongly that the simple theory is no longer enough.");
  note(p, "Cooper pairs condense into a single coherent state. Breaking a pair costs at least 2Δ, which opens a gap in the excitation spectrum with sharp coherence peaks at ±Δ. That gap is what you'd measure in a tunnelling experiment. Default values are for niobium (T_c ≈ 9.2 K).");
  const ts = linspace(0, 1.2, 300);
  function draw() {
    const d0 = 1.764 * KB_MEV * s.Tc, d = d0 * bcsGap(s.tr);
    rig.set({ t: s.tr, Tc: s.Tc, gap: bcsGap(s.tr) });
    stats(st, [["Δ(0)", `${d0.toFixed(3)} meV`, "1.764 k_B T_c"], ["Δ(T)", `${d.toFixed(3)} meV`, `at T = ${(s.tr * s.Tc).toFixed(1)} K`], ["2Δ(0) / k_B T_c", "3.53", "universal BCS ratio"], ["State", s.tr < 1 ? "Superconducting" : "Normal metal", ""]]);
    gp.clear();
    gp.line(ts, ts.map(bcsGap), { color: C.cyan, width: 3, fill: "rgba(31,95,139,.12)" });
    gp.point(s.tr, bcsGap(s.tr), { size: 7, color: C.pink });
    const Em = 4 * Math.max(d0, 1e-3), E = linspace(-Em, Em, 800);
    // N(E) = |Re[z / √(z² − Δ²)]| with z = E + iΓ
    const dos = E.map((e) => { if (d <= 0) return 1; const zr = e, zi = s.g, [qr, qi] = csqrt(zr * zr - zi * zi - d * d, 2 * zr * zi), den = qr * qr + qi * qi; return Math.abs((zr * qr + zi * qi) / den); });
    dp.setRange([-Em, Em], [0, 4]); dp.clear();
    dp.hline(1, { color: C.muted, dash: "2 3" });
    dp.line(E, dos, { color: C.violet, width: 3 });
    mp.clear(); mp.hline(3.528, { color: C.cyan, label: "simple BCS theory: 3.53" });
    GAPS.forEach(([n, tc, r]) => { mp.point(tc, r, { color: C.amber, size: 6 }); mp.text(tc, r + 0.13, n, { size: 11, color: C.ink2 }); }); mp.vline(Math.max(0.4, Math.min(12, s.Tc)), { color: C.pink });
  }
  draw();
}
