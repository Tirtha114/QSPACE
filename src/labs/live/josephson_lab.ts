// Josephson junction: integrate the RSJ model, irradiate it with microwaves, and interfere two junctions in a SQUID.
import { C, Plot, bench, controls, el, linspace, note, select, slider, stats, tabs } from "../kit";

const cache = new Map<string, { i: number[]; v: number[] }>();
/** Overdamped RSJ junction dφ/dτ = i + i_ac sin Ωτ − sin φ, by RK4; returns the time-averaged voltage for each bias. */
export function rsjIV(iac: number, om: number, npts = 161) {
  const key = `${iac}|${om}`;
  if (cache.has(key)) return cache.get(key)!;
  const i = linspace(0, 3, npts), period = (2 * Math.PI) / om, T = Math.max(250, 40 * period), dt = Math.min(0.05, period / 40), steps = Math.floor(T / dt), start = Math.floor(steps * 0.3);
  const v = i.map((ib) => {
    let phi = 0, tau = 0, phi0 = 0, tau0 = 0;
    const f = (p: number, t: number) => ib + iac * Math.sin(om * t) - Math.sin(p);
    for (let s = 0; s < steps; s++) {
      const k1 = f(phi, tau), k2 = f(phi + 0.5 * dt * k1, tau + 0.5 * dt), k3 = f(phi + 0.5 * dt * k2, tau + 0.5 * dt), k4 = f(phi + dt * k3, tau + dt);
      phi += (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4); tau += dt;
      if (s === start) { phi0 = phi; tau0 = tau; }
    }
    return (phi - phi0) / (tau - tau0);
  });
  const out = { i, v };
  cache.set(key, out);
  return out;
}

export function mount(root: HTMLElement) {
  const [t1, t2] = tabs(root, ["I–V and Shapiro steps", "SQUID interference"], (k) => { if (k === 1) drawS(); });
  {
    const s = { iac: 0.8, om: 0.8 };
    const rig = bench(t1, () => import("../scenes/junction"), { i: [] as number[], v: [] as number[], ...s }, { title: "One Josephson junction", line: "The current is swept up and down. Under microwaves the voltage climbs in steps." });
    const row = controls(t1);
    slider(row, "Microwave amplitude I_ac / I_c", 0, 2, 0.05, s.iac, (v) => { s.iac = v; draw(); }, (v) => v.toFixed(2), true);
    slider(row, "Drive frequency Ω (units of 2eI_cR/ħ)", 0.3, 2, 0.05, s.om, (v) => { s.om = v; draw(); }, (v) => v.toFixed(2), true);
    const pl = new Plot(t1, { w: 760, h: 440, x: [0, 3], y: [0, 3.1], title: "Current against time-averaged voltage (overdamped junction)", xLabel: "V / I_cR", yLabel: "I / I_c" });
    const st = el("div", "", t1);
    note(t1, "Without microwaves the junction carries supercurrent up to I_c at zero voltage, then follows V = R√(I² − I_c²). Under irradiation the phase locks to the drive and the current is flat over a range of bias at voltages V = nhf/2e: Shapiro steps, whose positions depend only on frequency and fundamental constants. Arrays of such junctions define the volt.");
    const vv = linspace(0, 3, 200);
    function draw() {
      const { i, v } = rsjIV(s.iac, s.om); rig.set({ i, v, ...s });
      pl.clear();
      for (let n = 1; n < 6; n++) if (n * s.om < 3) pl.vline(n * s.om, { color: C.amber, width: 1, dash: "2 3" });
      pl.line(vv, vv.map((x) => Math.sqrt(1 + x * x)), { color: C.muted, width: 1.5, dash: "2 3" });
      pl.line(v, i, { color: C.cyan, width: 2.5 });
      v.forEach((x, k) => pl.point(x, i[k], { size: 1.8, color: C.cyan, stroke: "none" }));
      pl.legend([{ label: "RSJ simulation", color: C.cyan }, { label: "undriven: V = R√(I² − I_c²)", color: C.muted, dash: "2 3" }], "tl");
      const width = (n: number) => { const sel = i.filter((_, k) => Math.abs(v[k] - n * s.om) < 0.02); return sel.length ? Math.max(...sel) - Math.min(...sel) : 0; };
      stats(st, [...[0, 1, 2].map((n): [string, string, string] => [`Step n = ${n}`, `ΔI = ${width(n).toFixed(2)} I_c`, `at V = ${n}·ħΩ/2e`]), ["Frequency–voltage", "483.6 GHz/mV", "K_J = 2e/h, exact in SI"]]);
    }
    draw();
  }
  const q = { asym: 0, mode: "DC SQUID (two junctions)" };
  const rig2 = bench(t2, () => import("../scenes/squid"), { asym: 0, dc: true }, { title: "A SQUID", line: "Flux through the hole puts the two arms in and out of step. Brighter dots: more supercurrent." });
  const row = controls(t2);
  slider(row, "Junction asymmetry (I₁ − I₂)/(I₁ + I₂)", 0, 0.9, 0.05, q.asym, (v) => { q.asym = v; drawS(); }, (v) => v.toFixed(2));
  select(row, "Device", ["DC SQUID (two junctions)", "Single wide junction (Fraunhofer)"], q.mode, (v) => { q.mode = v; drawS(); });
  const sp = new Plot(t2, { w: 760, h: 400, x: [-3, 3], y: [0, 1.05], title: " ", xLabel: "Φ / Φ₀", yLabel: "I_c / I_c(0)" });
  const st2 = el("div", "", t2);
  note(t2, "Two junctions in a loop act like a double slit for Cooper-pair waves: the flux through the loop shifts their relative phase, and the maximum supercurrent oscillates with period one flux quantum. A single wide junction gives the single-slit Fraunhofer pattern.");
  const phi = linspace(-3, 3, 1200);
  function drawS() {
    if (!t2.classList.contains("on")) return;
    const dc = q.mode.startsWith("DC"), i1 = 0.5 * (1 + q.asym), i2 = 0.5 * (1 - q.asym); rig2.set({ asym: q.asym, dc });
    const ic = phi.map((f) => (dc ? Math.sqrt((i1 - i2) ** 2 + 4 * i1 * i2 * Math.cos(Math.PI * f) ** 2) : Math.abs(f === 0 ? 1 : Math.sin(Math.PI * f) / (Math.PI * f))));
    sp.o.title = dc ? "SQUID critical current: I_c(Φ) = √((I₁−I₂)² + 4I₁I₂cos²(πΦ/Φ₀))" : "Single junction: I_c(Φ) = I_c0 |sin(πΦ/Φ₀)/(πΦ/Φ₀)|";
    sp.clear();
    sp.line(phi, ic, { color: C.violet, width: 3, fill: "rgba(122,79,176,.10)" });
    stats(st2, [["Period", "Φ₀ = h/2e", "2.07 × 10⁻¹⁵ Wb"], ["Modulation depth", dc ? (1 - Math.abs(q.asym)).toFixed(2) : "full", "minimum I_c = |I₁ − I₂|"], ["Sensitivity", "~10⁻⁶ Φ₀/√Hz", "femtotesla magnetometry"]]);
  }
}
