// Quantum Hall: broaden Landau levels with disorder and watch Hall plateaus and Shubnikov–de Haas peaks form.
import { C, Plot, bench, controls, el, linspace, note, slider, stats, tabs } from "../kit";
import { erf } from "../qm";

const KB = 8.617333e-5, HW = 1.728, DEG = 4.836, RK = 25.8128; // ħω_c (meV/T, GaAs), LL degeneracy (10¹⁰ cm⁻²/T), h/e² (kΩ)
const cache = new Map<string, ReturnType<typeof qhall>>();
/** Phenomenological model: Gaussian-broadened spin-degenerate Landau levels, μ fixed by the density at each field. */
export function qhall(dens: number, gam: number, T: number) {
  const key = `${dens}|${gam}|${T}`;
  if (cache.has(key)) return cache.get(key)!;
  const n = dens * 10, B = linspace(0.3, 12, 500), E = linspace(-3, 70, 2200), dE = E[1] - E[0], kT = KB * 1e3 * T, wext = gam / 4;
  const sxy: number[] = [], sxx: number[] = [], g = new Float64Array(E.length), pre = new Float64Array(E.length + 1);
  for (const b of B) {
    const levels: number[] = [];
    for (let k = 0; k < 200; k++) { const l = HW * b * (k + 0.5); if (l < E[E.length - 1] + 5 * gam) levels.push(l); }
    g.fill(0);
    const norm = (DEG * b) / (gam * Math.sqrt(2 * Math.PI)), reach = 8 * gam;
    for (const l of levels) { const i0 = Math.max(0, Math.ceil((l - reach - E[0]) / dE)), i1 = Math.min(E.length - 1, Math.floor((l + reach - E[0]) / dE)); for (let i = i0; i <= i1; i++) g[i] += norm * Math.exp(-(((E[i] - l) / gam) ** 2) / 2); }
    for (let i = 0; i < E.length; i++) pre[i + 1] = pre[i] + g[i];
    // filled(μ) = trapz(g·f, E); f is 1 below μ − 60kT and 0 above μ + 60kT (as clipped in the original)
    const filled = (mu: number) => {
      const a = Math.max(0, Math.ceil((mu - 60 * kT - E[0]) / dE)), c = Math.min(E.length - 1, Math.floor((mu + 60 * kT - E[0]) / dE));
      let s = pre[a];
      for (let i = a; i <= c; i++) s += g[i] / (1 + Math.exp(Math.max(-60, Math.min(60, (E[i] - mu) / kT))));
      const f0 = 1 / (1 + Math.exp(Math.max(-60, Math.min(60, (E[0] - mu) / kT)))), fL = 1 / (1 + Math.exp(Math.max(-60, Math.min(60, (E[E.length - 1] - mu) / kT))));
      return dE * (s - 0.5 * (g[0] * f0 + g[E.length - 1] * fL));
    };
    let lo = E[0], hi = E[E.length - 1];
    for (let it = 0; it < 45; it++) { const mu = 0.5 * (lo + hi); if (filled(mu) < n) lo = mu; else hi = mu; }
    const mu = 0.5 * (lo + hi), weff = Math.sqrt(wext ** 2 + (1.8 * kT) ** 2);
    sxy.push(2 * levels.reduce((a, l) => a + 0.5 * (1 + erf((mu - l) / (Math.SQRT2 * weff))), 0));
    sxx.push(levels.reduce((a, l) => a + Math.exp(-(((mu - l) / weff) ** 2) / 2), 0));
  }
  const den = sxx.map((x, i) => x * x + sxy[i] ** 2), out = { B, rxy: sxy.map((v, i) => (v / den[i]) * RK), rxx: sxx.map((v, i) => (v / den[i]) * RK), nu: B.map((b) => n / ((DEG / 2) * b)) };
  cache.set(key, out);
  return out;
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { dens: 3, gam: 0.25, T: 0.3 };
  const rig = bench(p, () => import("../scenes/hall_bar"), { B: [] as number[], rxy: [] as number[], rxx: [] as number[], nu: [] as number[] }, { title: "Hall bar in a magnet", line: "The field sweeps up and down. On a plateau, current runs along the edges without resistance." });
  const row = controls(p);
  slider(row, "Electron density (10¹¹ cm⁻²)", 1, 8, 0.1, s.dens, (v) => { s.dens = v; draw(); }, (v) => v.toFixed(1), true);
  slider(row, "Disorder broadening Γ (meV)", 0.05, 1, 0.05, s.gam, (v) => { s.gam = v; draw(); }, (v) => v.toFixed(2), true);
  slider(row, "Temperature (K)", 0.05, 15, 0.05, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(2), true);
  const hp = new Plot(p, { w: 760, h: 330, x: [0.3, 12], y: [0, RK / 1.6], title: "Hall and longitudinal resistance of a GaAs 2D electron gas", yLabel: "R_xy (kΩ)", margin: { l: 56, r: 16, t: 34, b: 10 } });
  const xp = new Plot(p, { w: 760, h: 190, x: [0.3, 12], y: [0, 1], xLabel: "B (T)", yLabel: "R_xx (kΩ, arb.)", margin: { l: 56, r: 16, t: 8, b: 46 } });
  const st = el("div", "", p);
  note(p, "Each Landau level is broadened by disorder; only states near its centre (a narrow 'extended' band) carry current. While the Fermi level crosses the localised tails, the Hall resistance stays pinned at h/νe² and R_xx vanishes. Heat it up or add disorder and the plateaus shrink back toward the classical straight line. This is a phenomenological model with spin-degenerate levels; real samples also show odd and fractional plateaus.");
  function draw() {
    const r = qhall(s.dens, s.gam, s.T); rig.set({ B: r.B, rxy: r.rxy, rxx: r.rxx, nu: r.nu }); const kT = KB * 1e3 * s.T;
    hp.clear();
    for (const nu of [2, 4, 6, 8, 10]) hp.hline(RK / nu, { color: C.amber, width: 1, dash: "2 3", label: `ν = ${nu}`, anchor: "end" });
    hp.line(r.B, r.nu.map((v) => RK / v), { color: C.muted, width: 1.5, dash: "2 3" });
    hp.line(r.B, r.rxy, { color: C.cyan, width: 3 });
    hp.legend([{ label: "Hall resistance R_xy", color: C.cyan }, { label: "classical B/ne", color: C.muted, dash: "2 3" }, { label: "longitudinal R_xx", color: C.pink }], "tl");
    xp.setRange([0.3, 12], [0, Math.max(...r.rxx) * 1.08 || 1]); xp.clear();
    xp.line(r.B, r.rxx, { color: C.pink, width: 2 });
    stats(st, [["Filling factor ν = 2 at", `${((s.dens * 10) / DEG).toFixed(2)} T`, "ν = nh/eB (spin degenerate: plateaus at even ν)"], ["Plateau ν = 2", "12.906 kΩ", "h/2e², independent of the sample"], ["ħω_c at 5 T", `${(HW * 5).toFixed(1)} meV`, `vs Γ = ${s.gam.toFixed(2)} meV and k_BT = ${kT.toFixed(2)} meV`]]);
  }
  draw();
}
