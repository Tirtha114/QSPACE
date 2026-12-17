// Oscillator phase space: Wigner portraits of number, coherent, squeezed and cat states, turning like a clock hand.
import { C, Plot, type V3, View3D, cols, controls, el, linspace, note, select, slider, stats, tabs, verdict } from "../kit";
import { hermiteFunctions, trapz } from "../qm";

const STATES = ["Number state |n⟩", "Coherent state |α⟩", "Squeezed state", "Cat state |α⟩ + |−α⟩"];
const NMAX = 60;
const S_FOCK = linspace(-12, 12, 2401), H_FOCK = hermiteFunctions(NMAX, S_FOCK);

/** Fock coefficients [re, im] of the chosen state (ħ = m = ω = 1). */
function coeffs(kind: string, n: number, amp: number, ang: number, r: number): [Float64Array, Float64Array] {
  const cr = new Float64Array(NMAX + 1), ci = new Float64Array(NMAX + 1);
  if (kind === STATES[0]) { cr[n] = 1; return [cr, ci]; }
  const a = (ang * Math.PI) / 180, x0 = Math.SQRT2 * amp * Math.cos(a), p0 = Math.SQRT2 * amp * Math.sin(a), h = S_FOCK[1] - S_FOCK[0];
  const pr = new Float64Array(S_FOCK.length), pi = new Float64Array(S_FOCK.length);
  S_FOCK.forEach((s, i) => {
    let re = 0, im = 0;
    const g = (sgn: number) => { const m = Math.PI ** -0.25 * Math.exp(-((s - sgn * x0) ** 2) / 2); re += m * Math.cos(sgn * p0 * s); im += m * Math.sin(sgn * p0 * s); };
    if (kind === STATES[1]) g(1);
    else if (kind === STATES[2]) { const e = Math.exp(2 * r), m = (e / Math.PI) ** 0.25 * Math.exp((-e * (s - x0) ** 2) / 2); re = m * Math.cos(p0 * s); im = m * Math.sin(p0 * s); }
    else { g(1); g(-1); }
    pr[i] = re; pi[i] = im;
  });
  let nn = 0;
  for (let k = 0; k <= NMAX; k++) { let a1 = 0, b1 = 0; for (let i = 0; i < S_FOCK.length; i++) { a1 += H_FOCK[k][i] * pr[i]; b1 += H_FOCK[k][i] * pi[i]; } cr[k] = a1 * h; ci[k] = b1 * h; nn += cr[k] ** 2 + ci[k] ** 2; }
  nn = Math.sqrt(nn);
  for (let k = 0; k <= NMAX; k++) { cr[k] /= nn; ci[k] /= nn; }
  return [cr, ci];
}
/** Wigner function W[p][x] on an n×n grid over [−lim, lim]², after time θ = ωt. */
function wigner(c: [Float64Array, Float64Array], theta: number, lim = 5.5, n = 111) {
  const h = 0.05, s: number[] = [];
  for (let v = -2 * lim - 1; v <= 2 * lim + 1 + h / 2; v += h) s.push(v);
  const H = hermiteFunctions(NMAX, s), pr = new Float64Array(s.length), pi = new Float64Array(s.length);
  for (let k = 0; k <= NMAX; k++) {
    const ph = -(k + 0.5) * theta, a = c[0][k] * Math.cos(ph) - c[1][k] * Math.sin(ph), b = c[0][k] * Math.sin(ph) + c[1][k] * Math.cos(ph);
    if (a === 0 && b === 0) continue;
    for (let i = 0; i < s.length; i++) { pr[i] += a * H[k][i]; pi[i] += b * H[k][i]; }
  }
  const xs = linspace(-lim, lim, n), ps = linspace(-lim, lim, n), M = Math.round(lim / h);
  const W = ps.map(() => new Array(n).fill(0));
  xs.forEach((x, ix) => {
    const ci = Math.round((x - s[0]) / h);
    for (let j = -M; j <= M; j++) {
      const up = ci + j, dn = ci - j;
      if (up < 0 || dn < 0 || up >= s.length || dn >= s.length) continue;
      // conj(ψ(x+y)) ψ(x−y)
      const re = pr[up] * pr[dn] + pi[up] * pi[dn], im = pr[up] * pi[dn] - pi[up] * pr[dn];
      ps.forEach((p, ip) => { const a = 2 * p * j * h; W[ip][ix] += re * Math.cos(a) - im * Math.sin(a); });
    }
  });
  for (const row of W) for (let i = 0; i < n; i++) row[i] *= h / Math.PI;
  return { xs, ps, W };
}
const DIV = [[143, 34, 50], [209, 73, 91], [255, 255, 255], [31, 111, 168], [18, 63, 97]];
const divColor = (u: number) => { const f = Math.max(0, Math.min(1, u)) * 4, i = Math.min(3, Math.floor(f)), t = f - i; return DIV[i].map((c, k) => c + (DIV[i + 1][k] - c) * t) as [number, number, number]; };

export function mount(root: HTMLElement) {
  const s = { kind: STATES[3], n: 1, amp: 2, ang: 0, r: 0.7, t: 0 };
  const head = el("div", "lab-panel on", root), row = controls(head), dyn = controls(head);
  select(row, "State", STATES, s.kind, (v) => { s.kind = v; s.amp = v === STATES[2] ? 0 : 2; build(); go(); });
  slider(row, "Elapsed time ωt", 0, 360, 15, s.t, (v) => { s.t = v; go(); }, (v) => `${v}°`);
  function build() {
    dyn.innerHTML = "";
    if (s.kind === STATES[0]) slider(dyn, "n", 0, 10, 1, s.n, (v) => { s.n = v; go(); });
    else {
      slider(dyn, "|α| (distance from centre)", 0, 3, 0.1, s.amp, (v) => { s.amp = v; go(); }, (v) => v.toFixed(1), true);
      slider(dyn, "angle of α", -180, 180, 5, s.ang, (v) => { s.ang = v; go(); }, (v) => `${v}°`, true);
      if (s.kind === STATES[2]) slider(dyn, "Squeezing r", -1.2, 1.2, 0.05, s.r, (v) => { s.r = v; go(); }, (v) => v.toFixed(2), true);
    }
  }
  const [t1, t2, t3] = tabs(root, ["Phase-space map", "3D landscape", "Photon numbers"], () => go());
  const [L, R] = cols(t1, [1.5, 1]);
  // the map with |ψ(x)|² above it and |φ(p)|² beside it, kept side by side so the axes line up
  const [mapCol, sideCol] = cols(L, [0.8, 0.2], true);
  mapCol.parentElement!.style.gap = "4px";
  const top = new Plot(mapCol, { w: 520, h: 120, x: [-5.5, 5.5], y: [0, 1], xTicks: false, yTicks: false, margin: { l: 52, r: 16, t: 8, b: 4 } });
  const map = new Plot(mapCol, { w: 520, h: 480, x: [-5.5, 5.5], y: [-5.5, 5.5], xLabel: "x", yLabel: "p", margin: { l: 52, r: 16, t: 10, b: 46 } });
  const sideP = new Plot(sideCol, { w: 130, h: 600, x: [0, 1], y: [-5.5, 5.5], title: "|φ(p)|²", xTicks: false, yTicks: false, margin: { l: 4, r: 4, t: 130, b: 46 } });
  const st1 = el("div", "", R), vd = el("div", "", t1);
  note(R, "<b>Reading the map.</b> Blue is positive, red is negative. Integrating across p gives the position distribution on top; integrating up x gives the momentum distribution on the right. Time evolution simply <b>rotates</b> the whole picture clockwise at frequency ω, because the classical orbits are circles.");
  const v3 = new View3D(t2, 480, { sphere: false });
  v3.el = 0.6;
  note(t2, "Drag to rotate. The coherent state is a single smooth hill (a minimum-uncertainty Gaussian). The cat state is two hills with a rippled valley between them that dips below zero: the interference that makes it a superposition rather than a coin flip.");
  const bp = new Plot(t3, { w: 760, h: 380, x: [-0.6, 10.6], y: [0, 1], title: "Probability of finding n quanta", xLabel: "n", yLabel: "P(n)" });
  const st3 = el("div", "", t3);
  note(t3, "A coherent state (a laser) has Poisson statistics. A squeezed vacuum contains only <b>even</b> numbers of quanta, because squeezing creates them in pairs. The cat state here, |α⟩ + |−α⟩, is also even-only: the odd numbers cancel between its two halves.");
  let cache = "", c: [Float64Array, Float64Array];
  function go() {
    const key = `${s.kind}|${s.n}|${s.amp}|${s.ang}|${s.r}`;
    if (key !== cache) { cache = key; c = coeffs(s.kind, s.n, s.amp, s.ang, s.r); }
    const pn = Array.from(c[0], (v, k) => v * v + c[1][k] ** 2), nn = pn.map((_, k) => k);
    const mean = pn.reduce((a, p, k) => a + k * p, 0), varN = pn.reduce((a, p, k) => a + k * k * p, 0) - mean * mean;
    if (t3.classList.contains("on")) {
      const last = Math.max(10, ...nn.filter((k) => pn[k] > 1e-4).map((k) => k + 3));
      bp.setRange([-0.6, last - 0.4], [0, Math.max(...pn) * 1.15]); bp.clear();
      bp.bars(nn.slice(0, last), pn.slice(0, last), { color: C.cyan });
      if (s.kind === STATES[1] && s.amp > 0) { const lam = s.amp ** 2; let f = 1; const pois = nn.slice(0, last).map((k) => { if (k) f *= k; return Math.exp(-lam) * lam ** k / f; }); bp.line(nn.slice(0, last), pois, { color: C.amber, width: 2, dash: "2 3" }); pois.forEach((v, k) => bp.point(k, v, { size: 4, color: C.amber })); }
      const Q = mean > 1e-9 ? (varN - mean) / mean : 0;
      stats(st3, [["⟨n⟩", mean.toFixed(3), "mean number"], ["Var(n)", varN.toFixed(3), "Poisson: equal to ⟨n⟩"], ["Mandel Q", `${Q >= 0 ? "+" : "−"}${Math.abs(Q).toFixed(3)}`, "0 coherent, <0 sub-Poisson"]]);
      return;
    }
    const { xs, ps, W } = wigner(c, (s.t * Math.PI) / 180), dx = xs[1] - xs[0];
    const zl = Math.max(...W.flat().map(Math.abs)) || 1;
    if (t2.classList.contains("on")) {
      v3.clear();
      const S = 1 / 5.5, step = 3;
      const col = (w: number) => { const [r, g, b] = divColor(0.5 + w / (2 * zl)); return `rgb(${r | 0},${g | 0},${b | 0})`; };
      for (let i = 0; i < ps.length; i += step) for (let j = 0; j + step < xs.length; j += step) v3.line([[xs[j] * S, ps[i] * S, (W[i][j] / zl) * 0.8], [xs[j + step] * S, ps[i] * S, (W[i][j + step] / zl) * 0.8]] as V3[], col(W[i][j]), 1.3);
      for (let j = 0; j < xs.length; j += step) for (let i = 0; i + step < ps.length; i += step) v3.line([[xs[j] * S, ps[i] * S, (W[i][j] / zl) * 0.8], [xs[j] * S, ps[i + step] * S, (W[i + step][j] / zl) * 0.8]] as V3[], col(W[i][j]), 1.3);
      v3.text([1.1, 0, 0], "x"); v3.text([0, 1.1, 0], "p"); v3.text([0, 0, 0.95], "W");
      v3.draw();
      return;
    }
    const Px = xs.map((_, j) => W.reduce((a, row) => a + row[j], 0) * dx), Pp = W.map((row) => row.reduce((a, v) => a + v, 0) * dx);
    const mx = trapz(xs.map((x, j) => x * Px[j]), xs), mp = trapz(ps.map((p, i) => p * Pp[i]), ps);
    const sx = Math.sqrt(Math.max(trapz(xs.map((x, j) => (x - mx) ** 2 * Px[j]), xs), 0)), sp = Math.sqrt(Math.max(trapz(ps.map((p, i) => (p - mp) ** 2 * Pp[i]), ps), 0));
    const neg = -W.flat().filter((v) => v < 0).reduce((a, v) => a + v, 0) * dx * dx;
    map.clear();
    map.heat(xs, ps, W.map((r) => r.map((v) => 0.5 + v / (2 * zl))), divColor, 1);
    const Rr = Math.hypot(mx, mp);
    if (Rr > 0.3) map.circle(0, 0, Rr, { color: C.amber, dash: "2 3", width: 1.4 });
    top.setRange([-5.5, 5.5], [0, Math.max(...Px) * 1.1]); top.clear(); top.line(xs, Px, { color: C.cyan, width: 2.4, fill: "rgba(31,111,168,0.14)" });
    sideP.setRange([0, Math.max(...Pp) * 1.1], [-5.5, 5.5]); sideP.clear(); sideP.line(Pp, ps, { color: C.violet, width: 2.4 });
    stats(st1, [["Δx · Δp", (sx * sp).toFixed(3), "≥ 0.5 (= ħ/2)"], ["Δx, Δp", `${sx.toFixed(3)}, ${sp.toFixed(3)}`, "the ground state has 0.707 each"], ["Negative volume", neg.toFixed(3), "0 for any classical mixture"], ["⟨n⟩", mean.toFixed(2), "mean energy quanta"]]);
    verdict(vd, neg > 0.01 ? "win" : "", "<b>Negative regions.</b> No probability distribution over positions and momenta can go negative. These red patches are the fingerprint of genuinely quantum interference.");
  }
  build(); go();
}
