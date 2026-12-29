// Rabi oscillations: drive a two-level atom near resonance and compare the exact answer with first-order theory.
import { C, Plot, type V3, View3D, bench, cols, controls, el, linspace, note, slider, stats, tabs } from "../kit";

function levelsSvg(om: number, de: number) {
  const off = Math.max(-26, Math.min(26, -6 * de)), t = (x: number, y: number, s: string, col: string = C.text, size = 12) => `<text x="${x}" y="${y}" font-size="${size}" fill="${col}">${s}</text>`;
  // a wavy photon line from the ground level up to the laser level
  let wave = "", y0 = 158, y1 = 44 + off;
  for (let i = 0; i <= 80; i++) { const u = i / 80, y = y0 + (y1 - y0) * u; wave += `${i ? "L" : "M"}${(110 + 5 * Math.sin(2 * Math.PI * 7 * u)).toFixed(1)},${y.toFixed(1)}`; }
  const head = (x: number, y: number, col: string) => `<path d="M${x - 4.5} ${y + 8} L${x} ${y} L${x + 4.5} ${y + 8}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 360 200" class="chart" style="max-width:380px" role="img" aria-label="Two-level atom and laser">
  <rect x="6" y="6" width="348" height="188" rx="14" fill="${C.paper}" stroke="${C.line}"/>
  <line x1="60" y1="40" x2="200" y2="40" stroke="${C.text}" stroke-width="2.4"/><line x1="60" y1="160" x2="200" y2="160" stroke="${C.text}" stroke-width="2.4"/>
  ${t(215, 44, "|e⟩", C.text, 14)}${t(215, 164, "|g⟩", C.text, 14)}
  <line x1="70" y1="${40 + off}" x2="190" y2="${40 + off}" stroke="${C.amber}" stroke-width="1.4" stroke-dasharray="4 3"/>
  <path d="${wave}" fill="none" stroke="${C.pink}" stroke-width="2"/>${head(110, y1, C.pink)}
  ${t(70, 104, "laser ω", C.pink)}
  <line x1="160" y1="160" x2="160" y2="43" stroke="${C.muted}" stroke-width="1.2"/>${head(160, 42, C.muted)}${t(166, 104, "ω₀", C.muted)}
  ${Math.abs(de) > 0.01 ? t(250, 40 + off / 2 + 4, `δ/2π = ${de >= 0 ? "+" : "−"}${Math.abs(de).toFixed(2)} MHz`, C.amber, 11) : ""}${t(250, 120, `Ω/2π = ${om.toFixed(2)} MHz`, C.pink, 11)}
</svg>`;
}
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * u)).join(",")})`;
const CY = [31, 111, 168], VI = [122, 79, 176], PK = [209, 73, 91];

export function mount(root: HTMLElement) {
  const s = { om: 1, de: 0, tmax: 3 };
  const rig = bench(root, () => import("../scenes/ion_trap"), { ...s }, { title: "One ion in a trap", line: "The laser drives the ion up and down. Pink glow: excited. Slowed down about a million times." });
  const row = controls(root);
  slider(row, "Rabi frequency Ω/2π (MHz)", 0.05, 5, 0.05, s.om, (v) => { s.om = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Detuning δ/2π (MHz)", -5, 5, 0.05, s.de, (v) => { s.de = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Duration (μs)", 0.5, 10, 0.5, s.tmax, (v) => { s.tmax = v; draw(); }, (v) => v.toFixed(1));
  const [A, B] = cols(root, [1, 2.2]);
  const svg = el("div", "", A), st = el("div", "", B);
  const [t1, t2, t3] = tabs(root, ["Population in time", "On the Bloch sphere", "Resonance line"], () => draw());
  const pp = new Plot(t1, { w: 760, h: 380, x: [0, 3], y: [0, 1.6], title: "Probability of finding the atom excited", xLabel: "time (μs)", yLabel: "P(excited)" });
  const v3 = new View3D(t2, 460);
  note(t2, "In the frame rotating with the laser, the drive is a steady 'field' along the amber axis, and the atom's Bloch vector simply precesses around it (blue at the start, pink at the end). On resonance the axis lies in the equator, so the circle passes through the south pole |e⟩: complete transfer. Detuning tilts the axis, and the circle never reaches the bottom.");
  const lp = new Plot(t3, { w: 760, h: 380, x: [-6, 6], y: [0, 1.05], title: " ", xLabel: "detuning δ/2π (MHz)", yLabel: "P(excited)" });
  note(root, "On resonance the population swings all the way up and back at frequency Ω (amber lines mark the π pulses). Detuning makes the swing faster and smaller. First-order perturbation theory agrees only while the excited probability is small; at resonance it grows like t² and soon predicts probabilities above 1 (red zone). The resonance line narrows as the pulse gets longer: the time–energy uncertainty relation at work.");
  function draw() {
    const W = 2 * Math.PI * s.om, D = 2 * Math.PI * s.de, Wg = Math.hypot(W, D), t = linspace(0, s.tmax, 600);
    svg.innerHTML = levelsSvg(s.om, s.de); rig.set(s);
    stats(st, [["Generalised Rabi frequency", `${(Wg / (2 * Math.PI)).toFixed(2)} MHz`, "√(Ω² + δ²)/2π"], ["Largest transfer", ((W / Wg) ** 2).toFixed(3), "Ω²/(Ω² + δ²)"], ["π-pulse length", `${(1 / (2 * s.om)).toFixed(3)} μs`, "Ωt = π flips the atom"], ["First order valid until", `≈${(0.3 / s.om).toFixed(2)} μs`, "while P ≪ 1"]]);
    if (t1.classList.contains("on")) {
      const exact = t.map((u) => (W / Wg) ** 2 * Math.sin((Wg * u) / 2) ** 2);
      const first = t.map((u) => (Math.abs(D) < 1e-9 ? ((W * W) / 4) * u * u : (W * W * Math.sin((D * u) / 2) ** 2) / (D * D)));
      pp.setRange([0, s.tmax], [0, 1.6]); pp.clear();
      pp.poly([0, s.tmax, s.tmax, 0], [1, 1, 1.6, 1.6], { fill: "rgba(192,57,43,0.06)" });
      pp.hline(1, { color: C.muted, dash: "2 3" });
      for (let k = 1; k < 30; k += 2) { const tp = (k * Math.PI) / Wg; if (tp > s.tmax) break; pp.vline(tp, { color: C.amber, width: 1, dash: "2 3" }); }
      pp.line(t, exact, { color: C.cyan, width: 3, fill: "rgba(31,111,168,0.14)" });
      pp.line(t, first.map((v) => Math.min(v, 1.6)), { color: C.pink, width: 2, dash: "6 4" });
      pp.legend([{ label: "exact (Rabi)", color: C.cyan }, { label: "first-order perturbation theory", color: C.pink, dash: "6 4" }]);
    } else if (t2.classList.contains("on")) {
      // Rodrigues rotation of v0 = (0, 0, 1) about n = (Ω, 0, −δ)/Ω_g
      const n: V3 = [W / Wg, 0, -D / Wg], traj = t.map((u) => { const a = Wg * u, c = Math.cos(a), sn = Math.sin(a), nd = n[2]; return [n[1] * sn + (1 - c) * n[0] * nd, -n[0] * sn + (1 - c) * n[1] * nd, c + (1 - c) * n[2] * nd] as V3; });
      v3.clear();
      v3.line([[0, 0, -1.2], [0, 0, 1.2]], C.muted, 1.5);
      v3.text([0.05, 0, 1.32], "|g⟩", C.text, 14); v3.text([0.05, 0, -1.4], "|e⟩", C.text, 14);
      v3.line([[0, 0, 0], [1.25 * n[0], 0, 1.25 * n[2]]], C.amber, 4);
      for (let i = 0; i + 1 < traj.length; i += 3) { const u = i / (traj.length - 1); v3.line([traj[i], traj[Math.min(i + 3, traj.length - 1)]], u < 0.5 ? mix(CY, VI, u * 2) : mix(VI, PK, (u - 0.5) * 2), 4); }
      v3.points([traj[traj.length - 1]], C.pink, 5);
      v3.draw();
    } else {
      const tp = 1 / (2 * s.om), dd = linspace(-6 * s.om, 6 * s.om, 600);
      lp.o.title = `Excitation after a π pulse (${tp.toFixed(2)} μs) vs detuning`;
      lp.setRange([-6 * s.om, 6 * s.om], [0, 1.05]); lp.clear();
      lp.line(dd, dd.map((x) => { const d2 = (2 * Math.PI * x) ** 2; return ((W * W) / (W * W + d2)) * Math.sin((Math.sqrt(W * W + d2) * tp) / 2) ** 2; }), { color: C.violet, width: 3, fill: "rgba(122,79,176,0.12)" });
      lp.vline(s.de, { color: C.pink, dash: "2 3" });
    }
  }
  draw();
}
