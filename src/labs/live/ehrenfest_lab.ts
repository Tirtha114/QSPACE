// Ehrenfest and the classical limit: a quantum packet and a Newtonian particle start together; shrink ħ to keep them together longer.
import { C, Plot, cols, controls, el, fft, note, seg, select, slider, stats, tabs } from "../kit";

const POTS: Record<string, [(x: number) => number, (x: number) => number]> = {
  "Harmonic  V = x²/2": [(x) => 0.5 * x * x, (x) => -x],
  "Quartic  V = x⁴/4": [(x) => 0.25 * x ** 4, (x) => -(x ** 3)],
  "Soft well  V = −2/cosh²x": [(x) => -2 / Math.cosh(x) ** 2, (x) => (-4 * Math.tanh(x)) / Math.cosh(x) ** 2],
};

function run(name: string, hb: number, x0: number, tEnd = 25, nf = 126) {
  const [Vf, Ff] = POTS[name], N = 2048, L = 16, dx = L / N;
  const x = Array.from({ length: N }, (_, i) => -L / 2 + i * dx), k = Array.from({ length: N }, (_, i) => (2 * Math.PI * (i < N / 2 ? i : i - N)) / L);
  const s0 = Math.sqrt(hb / 2), A = (2 * Math.PI * s0 * s0) ** -0.25;
  const re = Float64Array.from(x.map((xx) => A * Math.exp(-((xx - x0) ** 2) / (4 * s0 * s0)))), im = new Float64Array(N);
  const dt = 0.01, nsteps = Math.round(tEnd / dt), every = Math.floor(nsteps / (nf - 1));
  const hvr = x.map((xx) => Math.cos((-0.5 * Vf(xx) * dt) / hb)), hvi = x.map((xx) => Math.sin((-0.5 * Vf(xx) * dt) / hb));
  const kr = k.map((kk) => Math.cos(-0.5 * hb * kk * kk * dt)), ki = k.map((kk) => Math.sin(-0.5 * hb * kk * kk * dt));
  const Fx = x.map(Ff);
  const out = { xs: x.filter((_, i) => i % 8 === 0), t: [] as number[], carpet: [] as number[][], mx: [] as number[], sx: [] as number[], cl: [] as number[], F: [] as number[], Fat: [] as number[] };
  let X = x0, P = 0;
  const mulV = () => { for (let i = 0; i < N; i++) { const a = re[i], b = im[i]; re[i] = a * hvr[i] - b * hvi[i]; im[i] = a * hvi[i] + b * hvr[i]; } };
  for (let s = 0; s <= nsteps; s++) {
    if (s % every === 0) {
      let tot = 0; const d = new Float64Array(N);
      for (let i = 0; i < N; i++) { d[i] = re[i] * re[i] + im[i] * im[i]; tot += d[i]; }
      tot *= dx;
      let m = 0, f = 0; for (let i = 0; i < N; i++) { d[i] /= tot; m += x[i] * d[i] * dx; f += Fx[i] * d[i] * dx; }
      let v = 0; for (let i = 0; i < N; i++) v += (x[i] - m) ** 2 * d[i] * dx;
      out.t.push(s * dt); out.mx.push(m); out.sx.push(Math.sqrt(Math.max(v, 0))); out.F.push(f); out.Fat.push(Ff(m)); out.cl.push(X);
      out.carpet.push(Array.from(d).filter((_, i) => i % 8 === 0));
    }
    if (s < nsteps) {
      mulV(); fft(re, im);
      for (let i = 0; i < N; i++) { const a = re[i], b = im[i]; re[i] = a * kr[i] - b * ki[i]; im[i] = a * ki[i] + b * kr[i]; }
      fft(re, im, true); mulV();
      P += 0.5 * dt * Ff(X); X += dt * P; P += 0.5 * dt * Ff(X);
    }
  }
  return out;
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { name: "Quartic  V = x⁴/4", hb: 0.1, x0: 1.5 };
  const row = controls(p);
  const sx0 = slider(row, "Start x₀", 0.5, 2, 0.1, s.x0, (v) => { s.x0 = v; go(); }, (v) => v.toFixed(1), true);
  select(row, "Potential", Object.keys(POTS), s.name, (v) => { s.name = v; s.x0 = v.startsWith("Soft") ? 1 : 1.5; sx0.set(s.x0); go(); });
  row.prepend(row.lastElementChild!);
  seg(row, "Size of ħ (relative)", [0.02, 0.05, 0.1, 0.2, 0.4, 0.8], s.hb, (v) => { s.hb = v; go(); });
  const [L, R] = cols(p, [1.2, 1]);
  const cp = new Plot(L, { w: 480, h: 540, x: [-3.2, 3.2], y: [0, 25], title: "|ψ(x,t)|², Newton in amber", xLabel: "x", yLabel: "time" });
  const xp = new Plot(R, { w: 420, h: 280, x: [0, 25], y: [-2, 2], title: "Centre and spread", xLabel: "time", yLabel: "x" });
  const fp = new Plot(R, { w: 420, h: 250, x: [0, 25], y: [-2, 2], title: "⟨F(x)⟩ vs F(⟨x⟩)", xLabel: "time", yLabel: "force" });
  const st = el("div", "", p), nt = note(p, "");
  function go() {
    const r = run(s.name, s.hb, s.x0);
    let tE: number | null = null;
    for (let i = 0; i < r.t.length; i++) if (Math.abs(r.mx[i] - r.cl[i]) > 0.15 * s.x0) { tE = r.t[i]; break; }
    const lim = Math.max(3.2, s.x0 + 1.3);
    cp.setRange([-lim, lim], [0, 25]); cp.clear();
    const sel = r.xs.map((x, j) => [x, j] as [number, number]).filter(([x]) => Math.abs(x) <= lim);
    cp.heat(sel.map((a) => a[0]), r.t, r.carpet.map((row) => sel.map(([, j]) => Math.sqrt(row[j]))), (u) => { const st2 = [[255, 255, 255], [238, 244, 249], [156, 192, 222], [31, 111, 168], [15, 43, 69]], pos = [0, 0.08, 0.3, 0.6, 1]; let j = 0; while (j < 3 && u > pos[j + 1]) j++; const t = (u - pos[j]) / (pos[j + 1] - pos[j]); return st2[j].map((c, q) => c + (st2[j + 1][q] - c) * t) as [number, number, number]; });
    cp.line(r.cl, r.t, { color: C.amber, width: 2.4 }); cp.line(r.mx, r.t, { color: C.pink, width: 1.6, dash: "2 3" });
    if (tE) cp.hline(tE, { color: C.red, width: 1.2, label: "they part ways" });
    cp.legend([{ label: "classical", color: C.amber }, { label: "⟨x⟩", color: C.pink, dash: "2 3" }]);
    const ymx = Math.max(...r.cl.map(Math.abs), ...r.mx.map(Math.abs), ...r.sx) * 1.15;
    xp.setRange([0, 25], [-ymx, ymx]); xp.clear();
    xp.line(r.t, r.cl, { color: C.amber, width: 3.5 }); xp.line(r.t, r.mx, { color: C.pink, width: 2 }); xp.line(r.t, r.sx, { color: C.cyan, width: 1.6, dash: "2 3" });
    xp.legend([{ label: "Newton x(t)", color: C.amber }, { label: "quantum ⟨x⟩", color: C.pink }, { label: "spread Δx", color: C.cyan, dash: "2 3" }]);
    const fm = Math.max(...r.F.map(Math.abs), ...r.Fat.map(Math.abs)) * 1.15 || 1;
    fp.setRange([0, 25], [-fm, fm]); fp.clear();
    fp.line(r.t, r.F, { color: C.violet, width: 2.5 }); fp.line(r.t, r.Fat, { color: C.green, width: 1.6, dash: "6 4" });
    fp.legend([{ label: "⟨F(x)⟩", color: C.violet }, { label: "F(⟨x⟩)", color: C.green, dash: "6 4" }]);
    stats(st, [["Ehrenfest time", tE ? tE.toFixed(1) : "> 25", "when ⟨x⟩ leaves Newton's path"], ["Initial width", Math.sqrt(s.hb / 2).toFixed(3), "√(ħ/2): minimum-uncertainty packet"], ["Largest spread", Math.max(...r.sx).toFixed(2), "maximum Δx reached"]]);
    nt.innerHTML = s.name.startsWith("Harmonic") ? "For the harmonic oscillator the force is linear, so ⟨F(x)⟩ = F(⟨x⟩) exactly and the centre follows Newton <b>forever</b>, whatever ħ is. That is special to linear forces."
      : "Ehrenfest's theorem says d⟨p⟩/dt = ⟨F(x)⟩, the <i>average</i> force over the packet, not the force at the average position. Once the packet is wide enough for F to curve across it, the two differ and the centre drifts from Newton. A smaller ħ means a narrower packet and a later break-up, roughly like log(1/ħ) for chaotic motion and like 1/√ħ here. In the quartic well, look further: the packet collapses and later partly <b>revives</b>.";
  }
  go();
}
