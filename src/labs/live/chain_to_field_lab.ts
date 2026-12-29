// Chain to field: beads on springs become a continuous field as they get closer — waves, dispersion, and a mass term.
import { C, Plot, bench, cols, controls, el, fft, linspace, note, player, seg, select, slider, stats, tabs } from "../kit";

/** N beads (spacing a = 1/N on a unit ring, unit wave speed); pinning gives a field mass m (ω² = m² + …). */
function chainRun(N: number, msq: number, mode: number, kind: string, nframes = 61) {
  const a = 1 / N, j = Array.from({ length: N }, (_, i) => i);
  const ks = j.map((i) => (2 * Math.PI * (i < N / 2 ? i : i - N)) * 1), w = ks.map((k) => Math.sqrt(msq + (2 / a) ** 2 * Math.sin((k * a) / 2) ** 2));
  const u0 = kind === "Normal mode" ? j.map((i) => Math.cos((2 * Math.PI * mode * i) / N)) : j.map((i) => Math.exp(-((((i - N / 2) * a) / 0.04) ** 2)));
  const T = kind === "Normal mode" ? ((2 * Math.PI) / w[mode]) * 2 : 0.5, ts = linspace(0, T, nframes);
  const Ur = Float64Array.from(u0), Ui = new Float64Array(N);
  fft(Ur, Ui);
  // each mode just oscillates: u(t) = Re IFFT[U₀ cos ωt]
  const frames = ts.map((t) => { const a2 = Ur.map((v, k) => v * Math.cos(w[k] * t)), b2 = Ui.map((v, k) => v * Math.cos(w[k] * t)); fft(a2, b2, true); return Array.from(a2); });
  return { x: j.map((i) => i * a), ts, frames, ks, w };
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { kind: "Normal mode", N: 32, m: 0, mode: 2 };
  const rig = bench(p, () => import("../scenes/lattice"), { kind: "beads" as const, frames: [] as number[][], id: "" }, { title: "Beads on springs", line: "Add beads and the chain turns into a smooth, continuous field." });
  const row = controls(p);
  select(row, "Start with", ["Normal mode", "A pluck"], s.kind, (v) => { s.kind = v; modeCtl.el.style.display = v === "Normal mode" ? "" : "none"; run(); });
  seg(row, "Number of beads N", [8, 16, 32, 64, 128], s.N, (v) => { s.N = v; run(); });
  slider(row, "Pinning → field mass m", 0, 30, 0.5, s.m, (v) => { s.m = v; run(); }, (v) => v.toFixed(1));
  const modeCtl = slider(row, "Mode number", 1, 8, 1, s.mode, (v) => { s.mode = v; run(); });
  const cp = new Plot(p, { w: 760, h: 340, x: [0, 1], y: [-1.3, 1.3], title: "The chain: press ▶", xLabel: "position along the ring", yLabel: "displacement" });
  let r = chainRun(s.N, 0, s.mode, s.kind), amp = 1;
  const pl = player(p, 61, (i) => frame(i), (i) => `t = ${r.ts[i].toFixed(3)}`, 20);
  const [L, R] = cols(p, [1.2, 1]);
  const dp = new Plot(L, { w: 480, h: 400, x: [-1, 1], y: [0, 1], title: "Dispersion: chain vs continuum", xLabel: "wave number k", yLabel: "frequency ω" });
  const st = el("div", "", R);
  note(R, "For long waves (small k) the chain obeys ω ≈ √(k² + m²), the Klein–Gordon dispersion law: the beads have become a field. Short waves feel the graininess and bend over at k = π/a, a built-in <b>ultraviolet cutoff</b>, which is exactly what a lattice does for quantum field theory. Pinning each bead to the floor opens a gap: the field acquires a <b>mass</b>. Pluck it with m > 0 and the wave leaves a ringing wake inside its light cone.");
  function frame(i: number) {
    const u = r.frames[i].map((v) => v / amp), N = s.N;
    cp.clear();
    cp.line([0, 1], [0, 0], { color: "#d4cfc2", width: 1 });
    cp.line(r.x, u, { color: C.cyan, width: 1.6 });
    r.x.forEach((x, q) => cp.point(x, u[q], { size: Math.max(2, (14 - Math.floor(N / 12)) / 2), color: C.violet, stroke: C.text }));
  }
  function run() {
    r = chainRun(s.N, s.m * s.m, s.mode, s.kind);
    amp = Math.max(...r.frames.flat().map(Math.abs)) || 1; rig.set({ frames: r.frames.map((f) => f.map((v) => v / amp)), id: JSON.stringify(s) });
    const N = s.N, a = 1 / N, kk = linspace(-Math.PI * N, Math.PI * N, 600);
    const all = kk.map((k) => Math.sqrt(s.m * s.m + k * k));
    dp.setRange([kk[0], kk[kk.length - 1]], [0, Math.max(...all) * 1.05]); dp.clear();
    dp.line(kk, all, { color: C.text, width: 2, dash: "2 3" });
    dp.line(kk, kk.map((k) => Math.sqrt(s.m * s.m + (2 / a) ** 2 * Math.sin((k * a) / 2) ** 2)), { color: C.violet, width: 3 });
    r.ks.forEach((k, q) => dp.point(k, r.w[q], { size: 3, color: C.cyan, stroke: "none" }));
    if (s.kind === "Normal mode") dp.point(r.ks[s.mode], r.w[s.mode], { size: 7, color: C.amber, stroke: C.text });
    dp.legend([{ label: "continuum ω = √(k² + m²)", color: C.text, dash: "2 3" }, { label: "chain", color: C.violet }, { label: "allowed modes", color: C.cyan }], "tl");
    stats(st, [["Bead spacing a", `1/${N}`, "the field is the a → 0 limit"], ["Highest frequency", Math.max(...r.w).toFixed(1), "2/a: the chain's cutoff"], ["Gap at k = 0", s.m.toFixed(1), "the mass: ω(0) = m"]]);
    pl.reset(61);
  }
  run();
}
