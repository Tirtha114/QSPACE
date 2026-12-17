// Klein paradox and Zitterbewegung: a relativistic electron passes a huge step, and a localised one trembles at 2E/ħ.
import { C, Plot, cols, controls, el, fft, linspace, note, slider, stats, tabs, toggle, verdict } from "../kit";
import { inkColor } from "../qm";

/** Transmission through a potential step of height V0 for a 1D Dirac particle (m = c = ħ = 1). */
function kleinT(E: number, V0: number) {
  const p = Math.sqrt(E * E - 1), Ep = E - V0;
  if (Math.abs(Ep) <= 1) return 0;
  const q = Math.sqrt(Ep * Ep - 1), kap = Math.abs((q / (Ep + 1)) * ((E + 1) / p));
  return (4 * kap) / (1 + kap) ** 2;
}

/** Free 1D Dirac packet (H = σx p + σz) started in the upper spinor component; exact evolution in momentum space. */
export function zbRun(p0: number, sig: number, project: boolean, tmax = 12, nt = 241) {
  const N = 2048, L = 120, dx = L / N, x = Array.from({ length: N }, (_, i) => -L / 2 + i * dx);
  const p = Array.from({ length: N }, (_, i) => (2 * Math.PI * (i < N / 2 ? i : i - N)) / L), E = p.map((v) => Math.sqrt(v * v + 1));
  let ar = Float64Array.from(x, (v) => Math.exp((-v * v) / (4 * sig * sig)) * Math.cos(p0 * v)), ai = Float64Array.from(x, (v) => Math.exp((-v * v) / (4 * sig * sig)) * Math.sin(p0 * v));
  fft(ar, ai);
  let br = new Float64Array(N), bi = new Float64Array(N);
  // positive-energy projector P+ = (1 + H/E)/2 applied to (a, b)
  const proj = (a: [Float64Array, Float64Array], b: [Float64Array, Float64Array]) => {
    const ur = new Float64Array(N), ui = new Float64Array(N), vr = new Float64Array(N), vi = new Float64Array(N);
    for (let k = 0; k < N; k++) {
      ur[k] = 0.5 * (a[0][k] + (a[0][k] + b[0][k] * p[k]) / E[k]); ui[k] = 0.5 * (a[1][k] + (a[1][k] + b[1][k] * p[k]) / E[k]);
      vr[k] = 0.5 * (b[0][k] + (a[0][k] * p[k] - b[0][k]) / E[k]); vi[k] = 0.5 * (b[1][k] + (a[1][k] * p[k] - b[1][k]) / E[k]);
    }
    return [ur, ui, vr, vi];
  };
  if (project) [ar, ai, br, bi] = proj([ar, ai], [br, bi]);
  let nrm = 0, pos = 0;
  const [ur, ui, vr, vi] = proj([ar, ai], [br, bi]);
  for (let k = 0; k < N; k++) { nrm += ar[k] ** 2 + ai[k] ** 2 + br[k] ** 2 + bi[k] ** 2; pos += ur[k] ** 2 + ui[k] ** 2 + vr[k] ** 2 + vi[k] ** 2; }
  const ts = linspace(0, tmax, nt), mx: number[] = [], carpet: number[][] = [];
  for (const t of ts) {
    // a(t) = c a − i s (p b + a),  b(t) = c b − i s (p a − b),  c = cos Et, s = sin(Et)/E
    const xr = new Float64Array(N), xi = new Float64Array(N), yr = new Float64Array(N), yi = new Float64Array(N);
    for (let k = 0; k < N; k++) {
      const c = Math.cos(E[k] * t), s = Math.sin(E[k] * t) / E[k];
      const mr = p[k] * br[k] + ar[k], mi = p[k] * bi[k] + ai[k], nr = p[k] * ar[k] - br[k], ni = p[k] * ai[k] - bi[k];
      xr[k] = c * ar[k] + s * mi; xi[k] = c * ai[k] - s * mr; yr[k] = c * br[k] + s * ni; yi[k] = c * bi[k] - s * nr;
    }
    fft(xr, xi, true); fft(yr, yi, true);
    const d = new Float64Array(N);
    let tot = 0;
    for (let i = 0; i < N; i++) { d[i] = xr[i] ** 2 + xi[i] ** 2 + yr[i] ** 2 + yi[i] ** 2; tot += d[i]; }
    let m = 0;
    for (let i = 0; i < N; i++) { d[i] /= tot * dx; m += x[i] * d[i] * dx; }
    mx.push(m);
    carpet.push(Array.from(d).filter((_, i) => i % 4 === 0));
  }
  return { xs: x.filter((_, i) => i % 4 === 0), ts, carpet, mx, pos: pos / nrm };
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Klein paradox", "Zitterbewegung"], (i) => { if (i === 1) drawZ(); });
  {
    const s = { E: 1.6, V0: 3 };
    const row = controls(p1);
    slider(row, "Electron energy E (units mc², rest energy included)", 1.05, 4, 0.01, s.E, (v) => { s.E = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Step height V₀ (units mc²)", 0, 8, 0.05, s.V0, (v) => { s.V0 = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1, 1.15]);
    const bp = new Plot(L, { w: 400, h: 430, x: [-5, 5], y: [-3, 9.5], title: "Bands either side of the step", xLabel: "position", yLabel: "energy (mc²)" });
    const tp = new Plot(R, { w: 460, h: 430, x: [0, 8], y: [0, 1.05], title: "Transmission through the step", xLabel: "step height V₀ (mc²)", yLabel: "transmitted fraction" });
    const st = el("div", "", p1), vd = el("div", "", p1);
    const vv = linspace(0, 8, 801);
    function draw() {
      const { E, V0 } = s, T = kleinT(E, V0), Ep = E - V0, zone = Ep > 1 ? "ordinary" : Ep >= -1 ? "total reflection" : "Klein zone", top = 9.5, bot = -3;
      bp.clear();
      const rect = (x0: number, x1: number, y0: number, y1: number, fill: string) => bp.poly([x0, x1, x1, x0], [y0, y0, y1, y1], { fill });
      rect(-5, 0, 1, top, "rgba(31,111,168,0.18)"); rect(-5, 0, bot, -1, "rgba(209,73,91,0.18)");
      rect(0, 5, V0 + 1, top, "rgba(31,111,168,0.18)"); rect(0, 5, bot, V0 - 1, "rgba(209,73,91,0.18)");
      bp.line([-5, 0, 0, 5], [0, 0, V0, V0], { color: C.text, width: 2 });
      bp.line([-5, 5], [E, E], { color: C.amber, width: 3 });
      bp.text(-2.5, Math.min(top - 0.6, 5.5), "electrons", { color: C.cyan });
      bp.text(-2.5, -2, "filled Dirac sea", { color: C.pink });
      bp.text(2.5, Math.max(V0 - 2, bot + 0.5), "sea, lifted by V₀", { color: C.pink });
      bp.legend([{ label: "potential V(x)", color: C.text }, { label: "electron energy", color: C.amber }]);
      tp.clear();
      const a = Math.max(0, E - 1);
      tp.poly([a, E + 1, E + 1, a], [0, 0, 1.05, 1.05], { fill: "rgba(192,57,43,0.07)" });
      tp.poly([E + 1, 8, 8, E + 1], [0, 0, 1.05, 1.05], { fill: "rgba(122,79,176,0.07)" });
      tp.text(a + 0.08, 1.0, "total reflection", { anchor: "start", size: 11, color: C.red });
      if (E + 1 < 7.2) tp.text(7.92, 1.0, "Klein zone", { anchor: "end", size: 11, color: C.violet });
      tp.line(vv, vv.map((v) => kleinT(E, v)), { color: C.violet, width: 3 });
      tp.point(V0, T, { size: 6.5, color: C.amber, stroke: C.text });
      stats(st, [["Zone", zone, "E − V₀ vs ±mc²"], ["Transmitted", T.toFixed(3), "4κ/(1+κ)²"], ["Reflected", (1 - T).toFixed(3), "R = 1 − T"]]);
      if (zone === "Klein zone") verdict(vd, "win", "<b>The Klein paradox.</b> The step is higher than E + mc², yet a large fraction gets through. On the far side the electron's energy lines up with the lifted <i>negative-energy sea</i>, so it continues as a hole: a positron moving the other way. A one-particle theory cannot describe this; quantum field theory (pair creation at the step) can. The same physics lets electrons in graphene pass any barrier head-on.");
      else { vd.innerHTML = ""; note(vd, "Below the Klein zone the Dirac electron behaves like a Schrödinger one: partial reflection above the step, total reflection (evanescent decay) when E − V₀ falls in the gap between −mc² and +mc²."); }
    }
    draw();
  }
  const z = { sig: 0.8, p0: 0.5, proj: false };
  const row = controls(p2);
  slider(row, "Packet width (Compton wavelengths ħ/mc)", 0.3, 4, 0.05, z.sig, (v) => { z.sig = v; drawZ(); }, (v) => v.toFixed(2), true);
  slider(row, "Average momentum (mc)", 0, 2, 0.05, z.p0, (v) => { z.p0 = v; drawZ(); }, (v) => v.toFixed(2), true);
  toggle(row, "Positive energies only", false, (v) => { z.proj = v; drawZ(); });
  const [L, R] = cols(p2, [1, 1.2]);
  const cp = new Plot(L, { w: 400, h: 470, x: [-14, 14], y: [0, 12], title: "Density, ⟨x⟩ in amber", xLabel: "x (ħ/mc)", yLabel: "time (ħ/mc²)" });
  const xp = new Plot(R, { w: 460, h: 320, x: [0, 12], y: [-1, 1], title: "The trembling centre", xLabel: "time (ħ/mc²)", yLabel: "⟨x⟩" });
  const st = el("div", "", R), vd = el("div", "", p2);
  function drawZ() {
    if (!p2.classList.contains("on")) return;
    const { xs, ts, carpet, mx, pos } = zbRun(z.p0, z.sig, z.proj);
    const keep = xs.map((x, j) => [x, j] as [number, number]).filter(([x]) => Math.abs(x) <= 14);
    cp.clear();
    cp.heat(keep.map((a) => a[0]), ts, carpet.map((r) => keep.map(([, j]) => Math.sqrt(r[j]))), inkColor);
    cp.line(mx, ts, { color: C.amber, width: 2 });
    // least-squares slope of ⟨x⟩(t), as in numpy.polyfit(t, x, 1)
    const n = ts.length, mt = ts.reduce((a, b) => a + b, 0) / n, mm = mx.reduce((a, b) => a + b, 0) / n;
    const slope = ts.reduce((a, t, i) => a + (t - mt) * (mx[i] - mm), 0) / ts.reduce((a, t) => a + (t - mt) ** 2, 0);
    const drift = ts.map((t) => t * slope), lo = Math.min(...mx, ...drift), hi = Math.max(...mx, ...drift), pad = 0.08 * (hi - lo || 1);
    xp.setRange([0, 12], [lo - pad, hi + pad]); xp.clear();
    xp.line(ts, mx, { color: C.violet, width: 2.5 });
    xp.line(ts, drift, { color: C.muted, width: 2, dash: "2 3" });
    xp.legend([{ label: "⟨x⟩(t)", color: C.violet }, { label: "steady drift", color: C.muted, dash: "2 3" }], "tl");
    const jit = mx.map((m, i) => m - drift[i]).slice(Math.floor(n / 3)), amp = (Math.max(...jit) - Math.min(...jit)) / 2;
    stats(st, [["Tremble frequency", `≈ ${(2 * Math.sqrt(1 + z.p0 * z.p0)).toFixed(2)} mc²/ħ`, "2E/ħ: positive ↔ negative energy beat"], ["Tremble amplitude", `${amp.toFixed(3)} ħ/mc`, "about half a Compton wavelength at most"], ["Positive-energy part", pos.toFixed(3), "of the starting state"]]);
    if (z.proj) verdict(vd, "win", "<b>No tremble.</b> With only positive energies there is nothing for them to beat against: ⟨x⟩ moves smoothly. Zitterbewegung is interference between electron and positron components.");
    else { vd.innerHTML = ""; note(vd, "A packet narrower than about a Compton wavelength cannot be built from positive energies alone. The negative-energy part beats against the positive one at frequency 2E/ħ ≈ 10²¹ Hz, so ⟨x⟩ jitters by about ħ/2mc ≈ 0.2 pm. Never seen directly for electrons, it has been simulated with trapped ions (2010)."); }
  }
}
