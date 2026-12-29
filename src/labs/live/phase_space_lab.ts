// Phase space and least action: a cloud of starting points flows without changing its area (Liouville),
// and bending a path shows the classical one makes the action stationary.
import { C, Plot, bench, cols, controls, el, linspace, note, player, rng, seg, select, sfmt, slider, stats, tabs, toggle, verdict } from "../kit";
import { levelCurves, phaseColor, signedColor, trapz } from "../qm";

type Kind = "Harmonic oscillator" | "Pendulum" | "Double well";
const Vf = (k: Kind, x: number) => (k === "Harmonic oscillator" ? 0.5 * x * x : k === "Pendulum" ? 1 - Math.cos(x) : 0.5 * (x * x - 1) ** 2);
const Ff = (k: Kind, x: number) => (k === "Harmonic oscillator" ? -x : k === "Pendulum" ? -Math.sin(x) : -2 * x * (x * x - 1));

function step(k: Kind, X: Float64Array, P: Float64Array, dt: number, g: number) {
  for (let i = 0; i < X.length; i++) {
    if (g === 0) { P[i] += 0.5 * dt * Ff(k, X[i]); X[i] += dt * P[i]; P[i] += 0.5 * dt * Ff(k, X[i]); }
    else { P[i] += dt * (Ff(k, X[i]) - g * P[i]); X[i] += dt * P[i]; }
  }
}
/** Evolve a disc of points; refine the edge adaptively wherever it stretches, so its area stays measurable. */
function flow(k: Kind, x0: number, p0: number, r: number, g: number, tEnd = 12, nf = 61) {
  const dt = 0.01, every = Math.round(tEnd / dt) / (nf - 1), R = rng(7), ni = 380;
  const rr = Array.from({ length: ni }, () => r * Math.sqrt(R())), tt = Array.from({ length: ni }, () => 2 * Math.PI * R());
  const IX = Float64Array.from([...rr.map((v, i) => x0 + v * Math.cos(tt[i])), x0]), IP = Float64Array.from([...rr.map((v, i) => p0 + v * Math.sin(tt[i])), p0]);
  let th = linspace(0, 2 * Math.PI, 601).slice(0, 600);
  let BX = Float64Array.from(th.map((t) => x0 + r * Math.cos(t))), BP = Float64Array.from(th.map((t) => p0 + r * Math.sin(t)));
  const bounds = [[BX.slice(), BP.slice()]], inner = [[IX.slice(), IP.slice()]];
  for (let f = 1; f < nf; f++) {
    for (let s = 0; s < every; s++) { step(k, BX, BP, dt, g); step(k, IX, IP, dt, g); }
    for (let pass = 0; pass < 4; pass++) {
      const bad: number[] = [];
      for (let i = 0; i < th.length; i++) { const j = (i + 1) % th.length; if (Math.hypot(BX[j] - BX[i], BP[j] - BP[i]) > 0.05) bad.push(i); }
      if (!bad.length || th.length > 9000) break;
      const tm = bad.map((i) => 0.5 * (th[i] + (i + 1 === th.length ? 2 * Math.PI : th[i + 1])));
      const NX = Float64Array.from(tm.map((t) => x0 + r * Math.cos(t))), NP = Float64Array.from(tm.map((t) => p0 + r * Math.sin(t)));
      for (let s = 0; s < f * every; s++) step(k, NX, NP, dt, g);
      const all = [...th.map((t, i) => [t, BX[i], BP[i]]), ...tm.map((t, i) => [t, NX[i], NP[i]])].sort((a, b) => a[0] - b[0]);
      th = all.map((a) => a[0]); BX = Float64Array.from(all.map((a) => a[1])); BP = Float64Array.from(all.map((a) => a[2]));
    }
    bounds.push([BX.slice(), BP.slice()]); inner.push([IX.slice(), IP.slice()]);
  }
  return { bounds, inner, ang: rr.map((v, i) => Math.atan2(Math.sin(tt[i]), Math.cos(tt[i]))) };
}
const shoelace = (x: ArrayLike<number>, p: ArrayLike<number>) => { let s = 0; for (let i = 0; i < x.length; i++) { const j = (i + 1) % x.length; s += x[i] * p[j] - p[i] * x[j]; } return Math.abs(s) / 2; };
const wrapA = (x: number) => ((((x + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
function closed(x: ArrayLike<number>, p: ArrayLike<number>, wrap: boolean): [number[], number[]] {
  const X = [...Array.from(x), x[0]], P = [...Array.from(p), p[0]];
  if (!wrap) return [X, P];
  const xo: number[] = [], po: number[] = [];
  X.map(wrapA).forEach((v, i, a) => { if (i && Math.abs(v - a[i - 1]) > Math.PI) { xo.push(NaN); po.push(NaN); } xo.push(v); po.push(P[i]); });
  return [xo, po];
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Phase-space flow (Liouville)", "Least action"]);
  {
    const s = { kind: "Pendulum" as Kind, x0: 0, p0: 1.6, fric: false };
    const rig = bench(p1, () => import("../scenes/pendulum"), { kind: s.kind as string, x: [] as number[], id: "" }, { title: "The machine behind the picture", line: "It starts at your x₀ with momentum p₀, and follows the amber point below." });
    const row = controls(p1);
    const sx = slider(row, "Start x₀", -3, 3, 0.1, s.x0, (v) => { s.x0 = v; run(); }, (v) => v.toFixed(1), true);
    const sp = slider(row, "Start p₀", -2.2, 2.2, 0.1, s.p0, (v) => { s.p0 = v; run(); }, (v) => v.toFixed(1), true);
    select(row, "System", ["Harmonic oscillator", "Pendulum", "Double well"], s.kind, (v) => {
      s.kind = v as Kind; s.x0 = v === "Double well" ? -1 : 0; s.p0 = v === "Pendulum" ? 1.6 : 0.9; sx.set(s.x0); sp.set(s.p0); run();
    });
    row.prepend(row.lastElementChild!);
    toggle(row, "Friction (−γp, not Hamiltonian)", false, (v) => { s.fric = v; run(); });
    const [L, R] = cols(p1, [1.55, 1]);
    const pl = new Plot(L, { w: 600, h: 520, x: [-3.2, 3.2], y: [-2.6, 2.6], title: "Phase space", xLabel: "x", yLabel: "p" });
    const pctl = el("div", "", L);
    const ap = new Plot(R, { w: 420, h: 250, x: [0, 12], y: [0, 1.25], title: "Area ÷ starting area", xLabel: "time" });
    const st = el("div", "", R), vd = el("div", "", p1);
    let data: ReturnType<typeof flow>, lc: [number[], number[]], sepc: [number[], number[]] | null, frameNo = 0;
    const draw = (i: number) => {
      frameNo = i;
      const wrap = s.kind === "Pendulum", lim = wrap ? Math.PI : 3.2;
      pl.setRange([-lim, lim], [-2.6, 2.6]); pl.o.xLabel = "x" + (wrap ? "  (angle, wrapped)" : ""); pl.o.title = "Phase space: press ▶"; pl.clear();
      pl.line(lc[0], lc[1], { color: "rgba(31,111,168,0.28)", width: 1 });
      if (sepc) pl.line(sepc[0], sepc[1], { color: C.amber, width: 2, dash: "6 5" });
      const [b0x, b0p] = closed(data.bounds[0][0], data.bounds[0][1], wrap);
      pl.line(b0x, b0p, { color: C.text, width: 1.2, dash: "2 3" });
      const [ix, ip] = data.inner[i];
      for (let k = 0; k < ix.length - 1; k++) pl.point(wrap ? wrapA(ix[k]) : ix[k], ip[k], { size: 2.4, color: phaseColor(data.ang[k]), stroke: "none", opacity: 0.85 });
      const [bx, bp] = closed(data.bounds[i][0], data.bounds[i][1], wrap);
      pl.line(bx, bp, { color: C.violet, width: 2.4 });
      const cx = data.inner.slice(0, i + 1).map((f) => (wrap ? wrapA(f[0][ix.length - 1]) : f[0][ix.length - 1])), cp = data.inner.slice(0, i + 1).map((f) => f[1][ix.length - 1]);
      const cxs: number[] = [], cps: number[] = [];
      cx.forEach((v, k) => { if (k && Math.abs(v - cx[k - 1]) > Math.PI) { cxs.push(NaN); cps.push(NaN); } cxs.push(v); cps.push(cp[k]); });
      pl.line(cxs, cps, { color: C.amber, width: 1.6 });
      pl.point(cx[cx.length - 1], cp[cp.length - 1], { size: 6, color: C.amber, stroke: C.text });
    };
    const play = player(pctl, 61, draw, (i) => `t = ${((12 * i) / 60).toFixed(1)}`, 14);
    function run() {
      const g = s.fric ? 0.18 : 0;
      data = flow(s.kind, s.x0, s.p0, 0.32, g);
      const wrap = s.kind === "Pendulum", lim = wrap ? Math.PI : 3.2, gx = linspace(-lim, lim, 900), gV = gx.map((x) => Vf(s.kind, x));
      const sep = s.kind === "Pendulum" ? 2 : s.kind === "Double well" ? 0.5 : null;
      const lev: number[] = []; for (let e = 0.25; e <= 4.001; e += 0.25) if (!(sep && Math.abs(e - sep) < 1e-9)) lev.push(e);
      lc = levelCurves(gV, gx, lev, 2.6); sepc = sep ? levelCurves(gV, gx, [sep], 2.6) : null;
      play.reset(61); rig.set({ kind: s.kind, x: data.inner.map((f) => f[0][f[0].length - 1]), id: JSON.stringify(s) });
      const areas = data.bounds.map(([x, p]) => shoelace(x, p)), tt = linspace(0, 12, 61);
      ap.clear(); ap.line(tt, areas.map((a) => a / areas[0]), { color: C.violet, width: 3, fill: "rgba(122,79,176,0.10)" }); ap.hline(1, { color: C.muted, dash: "2 3" });
      const last = data.inner[60], n = last[0].length - 1;
      const en = Array.from({ length: n }, (_, k) => 0.5 * last[1][k] ** 2 + Vf(s.kind, last[0][k])), mean = en.reduce((a, b) => a + b, 0) / n;
      const spread = Math.sqrt(en.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
      stats(st, [["Area now", `${(areas[60] / areas[0]).toFixed(3)} × start`, "Liouville: exactly 1 without friction"], ["Energy of centre", (0.5 * last[1][n] ** 2 + Vf(s.kind, last[0][n])).toFixed(3), `started at ${(0.5 * s.p0 ** 2 + Vf(s.kind, s.x0)).toFixed(3)}`], ["Spread of energies", spread.toFixed(3), "points keep their own energy"]]);
      if (s.fric) verdict(vd, "lose", "<b>Friction breaks Liouville's theorem.</b> The cloud shrinks onto the resting point: information about where each point started is lost. Hamiltonian flow never does this, and neither does the Schrödinger equation (unitarity is its quantum twin).");
      else if (sep) verdict(vd, "info", "The dashed amber curve is the <b>separatrix</b>, the boundary between different kinds of motion. Start the cloud straddling it and it is torn into a long filament, yet its area never changes. Points near the separatrix take ever longer to go round, which is what stretches the cloud.");
      else verdict(vd, "info", "For the harmonic oscillator every point goes round in the same time, so the cloud turns rigidly like a clock hand. Quantum mechanically this is why oscillator wave packets never spread (see the <i>Oscillator phase space</i> lab).");
    }
    run();
  }
  {
    const s = { free: true, T: 2, a: 0.4, b: 0 };
    const row = controls(p2);
    seg(row, "System", [[1, "Free particle"], [0, "Harmonic oscillator (ω = 1)"]], 1, (v) => { s.free = v === 1; draw(); });
    slider(row, "Travel time T", 0.5, 6, 0.05, s.T, (v) => { s.T = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Wiggle a (× sin πt/T)", -1, 1, 0.02, s.a, (v) => { s.a = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Wiggle b (× sin 2πt/T)", -1, 1, 0.02, s.b, (v) => { s.b = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p2, [1, 1]);
    const pp = new Plot(L, { w: 460, h: 420, x: [0, 2], y: [-1.5, 2.5], title: "Paths from x = 0 to x = 1 in time T", xLabel: "time t", yLabel: "position x" });
    const mp = new Plot(R, { w: 420, h: 420, x: [-1, 1], y: [-1, 1], title: "Extra action ΔS over (a, b)", xLabel: "a", yLabel: "b" });
    const st = el("div", "", p2), vd = el("div", "", p2);
    function draw() {
      const w = s.free ? 0 : 1, T = s.T, t = linspace(0, T, 801);
      if (!s.free && Math.abs(Math.sin(T)) < 0.04) { verdict(vd, "info", "At T = π the start and end points are a half-period apart: every path of the oscillator that starts at x = 0 is back at x = 0, so no classical path reaches x = 1. Move T a little."); return; }
      const xcl = t.map((u) => (w ? Math.sin(u) / Math.sin(T) : u / T)), vcl = t.map((u) => (w ? Math.cos(u) / Math.sin(T) : 1 / T));
      const path = (a: number, b: number) => {
        const x = t.map((u, i) => xcl[i] + a * Math.sin((Math.PI * u) / T) + b * Math.sin((2 * Math.PI * u) / T));
        const v = t.map((u, i) => vcl[i] + a * (Math.PI / T) * Math.cos((Math.PI * u) / T) + b * ((2 * Math.PI) / T) * Math.cos((2 * Math.PI * u) / T));
        return { S: trapz(v.map((vv, i) => 0.5 * vv * vv - 0.5 * w * w * x[i] * x[i]), t), x };
      };
      const { S, x } = path(s.a, s.b), Scl = path(0, 0).S;
      const k1 = (T / 4) * ((Math.PI / T) ** 2 - w * w), k2 = (T / 4) * (((2 * Math.PI) / T) ** 2 - w * w);
      const ymin = Math.min(-0.3, ...x, ...xcl) - 0.2, ymax = Math.max(1.3, ...x, ...xcl) + 0.2;
      pp.setRange([0, T], [ymin, ymax]); pp.clear();
      for (let aa = -1; aa <= 1.0001; aa += 0.25) pp.line(t, t.map((u, i) => xcl[i] + aa * Math.sin((Math.PI * u) / T)), { color: "rgba(138,143,152,0.25)", width: 1 });
      pp.line(t, x, { color: C.violet, width: 3 }); pp.line(t, xcl, { color: C.amber, width: 4 });
      pp.point(0, 0, { size: 6, color: C.text }); pp.point(T, 1, { size: 6, color: C.text });
      pp.legend([{ label: "your path", color: C.violet }, { label: "classical path", color: C.amber }], "tl");
      mp.clear();
      const aa = linspace(-1, 1, 81), Z = aa.map((b) => aa.map((a) => k1 * a * a + k2 * b * b)), zabs = Math.max(...Z.flat().map(Math.abs)) || 1;
      mp.heat(aa, aa, Z.map((r) => r.map((v) => 0.5 + v / (2 * zabs))), signedColor, 1);
      mp.point(0, 0, { size: 7, color: C.amber, stroke: C.text }); mp.point(s.a, s.b, { size: 7, color: C.violet, stroke: C.text });
      stats(st, [["S of your path", S.toFixed(4), "∫(½ẋ² − V) dt"], ["S classical", Scl.toFixed(4), "the stationary value"], ["ΔS", sfmt(S - Scl, 4), `= ${k1.toFixed(3)}·a² + ${k2.toFixed(3)}·b²`], ["Cross terms", "none", "first-order change vanishes"]]);
      if (k1 < 0 || k2 < 0) verdict(vd, "lose", `<b>Stationary, but not a minimum.</b> With T = ${T.toFixed(2)} longer than half a period (π), wiggling along <i>a</i> <b>lowers</b> the action (pink valley): the true path is a saddle point. That is why the principle is called <i>stationary</i> action, not least action.`);
      else verdict(vd, "win", "<b>The classical path is the minimum.</b> Every wiggle adds action, and only in proportion to its square: the first-order change is zero, which is exactly the Euler–Lagrange equation.");
    }
    draw();
  }
}
