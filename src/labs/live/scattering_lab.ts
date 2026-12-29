// Phase shifts and resonances: scatter a wave off a spherical well — phase shifts, cross-section, and the wave itself.
import { C, Plot, bench, cols, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";
import { inkColor, signedColor } from "../qm";

/** Spherical Bessel j_l and y_l, l = 0..lmax, at x > 0 (Miller downward recurrence for j, upward for y). */
function sphJY(lmax: number, x: number): [Float64Array, Float64Array] {
  const y = new Float64Array(lmax + 1), j = new Float64Array(lmax + 1);
  y[0] = -Math.cos(x) / x;
  if (lmax >= 1) y[1] = -Math.cos(x) / (x * x) - Math.sin(x) / x;
  for (let l = 1; l < lmax; l++) y[l + 1] = ((2 * l + 1) / x) * y[l] - y[l - 1];
  let jp1 = 0, jl = 1e-30;
  for (let l = Math.floor(lmax + 20 + x) + 10; l > 0; l--) {
    const jm1 = ((2 * l + 1) / x) * jl - jp1;
    jp1 = jl; jl = jm1;
    if (Math.abs(jl) > 1e200) { jl *= 1e-200; jp1 *= 1e-200; for (let q = 0; q <= lmax; q++) j[q] *= 1e-200; }
    if (l - 1 <= lmax) j[l - 1] = jl;
  }
  const j0 = Math.sin(x) / x, j1 = Math.sin(x) / (x * x) - Math.cos(x) / x;
  const sc = Math.abs(j0) > Math.abs(j1) ? j0 / (j[0] || 1) : j1 / (j[1] || 1);
  for (let q = 0; q <= lmax; q++) j[q] *= sc;
  return [j, y];
}
const dJY = (l: number, f: Float64Array, x: number) => (l === 0 ? -f[1] : f[l - 1] - ((l + 1) / x) * f[l]);

const psCache: Record<string, { ks: number[]; d: number[][] }> = {};
/** Phase shifts δ_l(k) for an attractive square well of depth V0, radius 1 (ħ²/2m = 1, E = k²). */
function phaseShifts(V0: number, lmax = 6, kmax = 6, nk = 500) {
  const key = `${V0}|${lmax}`;
  if (psCache[key]) return psCache[key];
  const k = [...linspace(0.01, kmax, nk), ...linspace(kmax, 80, 300).slice(1)];
  const d = Array.from({ length: lmax + 1 }, () => new Array(k.length).fill(0));
  k.forEach((kv, i) => {
    const K = Math.sqrt(kv * kv + V0), [jk, yk] = sphJY(lmax + 1, kv), [jK] = sphJY(lmax + 1, K);
    for (let l = 0; l <= lmax; l++) {
      const beta = (K * dJY(l, jK, K)) / jK[l];
      d[l][i] = Math.atan((kv * dJY(l, jk, kv) - beta * jk[l]) / (kv * dJY(l, yk, kv) - beta * yk[l]));
    }
  });
  for (const row of d) {
    // unwrap 2δ from high k (where δ → 0) downwards, then pin δ(∞) to 0
    for (let i = row.length - 2; i >= 0; i--) { let a = 2 * row[i]; const b = 2 * row[i + 1]; while (a - b > Math.PI) a -= 2 * Math.PI; while (a - b < -Math.PI) a += 2 * Math.PI; row[i] = a / 2; }
    const sh = Math.round(row[row.length - 1] / Math.PI) * Math.PI;
    for (let i = 0; i < row.length; i++) row[i] -= sh;
  }
  return (psCache[key] = { ks: k.slice(0, nk), d: d.map((r) => r.slice(0, nk)) });
}
function legendre(lmax: number, c: number) {
  const P = [1, c];
  for (let l = 1; l < lmax; l++) P.push(((2 * l + 1) * c * P[l] - l * P[l - 1]) / (l + 1));
  return P.slice(0, lmax + 1);
}
/** ψ on the x–z plane for a plane wave e^(ikz) scattered by the well (incident + scattered, partial waves to lmax). */
export function scatterMap(V0: number, kk: number, n = 151, R = 7, lmax = 10) {
  const { ks, d } = phaseShifts(V0, lmax);
  let i = 0;
  ks.forEach((v, q) => { if (Math.abs(v - kk) < Math.abs(ks[i] - kk)) i = q; });
  const k = ks[i], dl = d.map((r) => r[i]), K = Math.sqrt(k * k + V0), xs = linspace(-R, R, n);
  const [jka, yka] = sphJY(lmax, k), [jKa] = sphJY(lmax, K);
  const A = dl.map((dd, l) => (Math.cos(dd) * jka[l] - Math.sin(dd) * yka[l]) / jKa[l]);
  const re = xs.map(() => new Array(n).fill(0)), im = xs.map(() => new Array(n).fill(0));
  xs.forEach((z, a) => xs.forEach((x, b) => {
    const r = Math.hypot(x, z) + 1e-6, P = legendre(lmax, z / r), inside = r < 1;
    let pr = Math.cos(k * z), pi = Math.sin(k * z);
    const [jo, yo] = sphJY(lmax, k * r), [ji] = inside ? sphJY(lmax, K * r) : [jo];
    for (let l = 0; l <= lmax; l++) {
      const e = [Math.cos(dl[l]), Math.sin(dl[l])];
      // inside: e^{iδ} A j_l(Kr) − j_l(kr); outside: i e^{iδ} sin δ (j_l + i y_l)
      let tr: number, ti: number;
      if (inside) { tr = e[0] * A[l] * ji[l] - jo[l]; ti = e[1] * A[l] * ji[l]; }
      else { const s = Math.sin(dl[l]), hr = jo[l], hi = yo[l]; const ar = -e[1] * s, ai = e[0] * s; tr = ar * hr - ai * hi; ti = ar * hi + ai * hr; }
      // × i^l (2l + 1) P_l
      const f = (2 * l + 1) * P[l], m = l % 4, [cr, ci] = m === 0 ? [tr, ti] : m === 1 ? [-ti, tr] : m === 2 ? [-tr, -ti] : [ti, -tr];
      pr += f * cr; pi += f * ci;
    }
    re[a][b] = pr; im[a][b] = pi;
  }));
  return { xs, re, im, k };
}
const LCOL = [C.cyan, C.violet, C.pink, C.amber, C.green, C.red, C.muted];

export function mount(root: HTMLElement) {
  const s = { V0: 8, k: 1, show: "Re ψ (a snapshot of the wave)" };
  const rig = bench(root, () => import("../scenes/lobes"), { kind: "scatter" as const, r: [] as number[], k: 1 }, { title: "Scattering from a small target", line: "The solid shape shows how much goes in each direction. Raise k and it is thrown forwards." });
  const row = controls(root);
  slider(row, "Well depth V₀ (units ħ²/2ma²)", 0, 60, 0.25, s.V0, (v) => { s.V0 = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Wave number k (units 1/a)", 0.05, 6, 0.01, s.k, (v) => { s.k = v; draw(); }, (v) => v.toFixed(2));
  const [t1, t2] = tabs(root, ["Phase shifts and cross-section", "The scattered wave"], () => draw());
  const [L, R] = cols(t1, [1.2, 1]);
  const dp = new Plot(L, { w: 480, h: 290, x: [0, 6], y: [-1, 1], title: "Phase shifts and cross-section", yLabel: "δ_l / π", margin: { l: 52, r: 16, t: 34, b: 10 } });
  const sp = new Plot(L, { w: 480, h: 270, x: [0, 6], y: [0, 1], xLabel: "k", yLabel: "σ (units a²)", margin: { l: 52, r: 16, t: 8, b: 46 } });
  const pp = new Plot(R, { w: 360, h: 360, x: [-1, 1], y: [-1, 1], title: "dσ/dΩ: beam along 0°", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
  pp.svg.classList.add("square");
  const st = el("div", "", R), vd = el("div", "", t1);
  seg(controls(t2), "Show", ["Re ψ (a snapshot of the wave)", "|ψ|² (time-averaged intensity)", "Scattered part only"], s.show, (v) => { s.show = v; draw(); });
  const [L2, R2] = cols(t2, [1.5, 1]);
  const mp = new Plot(L2, { w: 520, h: 540, x: [-7, 7], y: [-7, 7], title: "Wave arriving from below", xLabel: "x / a", yLabel: "z / a" });
  mp.svg.classList.add("square");
  note(R2, "The incoming plane wave travels up the page. The well bends and delays it (that delay <i>is</i> the phase shift), and an outgoing spherical wave spreads from it. Behind the well, incident and scattered waves interfere to cast a <b>shadow</b>; the 'Scattered part only' view shows the circular ripples on their own. At a resonance the wave piles up inside the well.");
  const st2 = el("div", "", R2);
  let mapKey = "", map: ReturnType<typeof scatterMap>;
  const th = linspace(0, Math.PI, 361), ring = linspace(0, 2 * Math.PI, 100);
  function draw() {
    if (t2.classList.contains("on")) {
      const key = `${s.V0}|${s.k}`;
      if (key !== mapKey) { mapKey = key; map = scatterMap(s.V0, s.k); }
      const { xs, re, im, k } = map;
      let z: number[][], col = signedColor, signed = true;
      if (s.show.startsWith("Re")) z = re;
      else if (s.show.startsWith("|")) { z = re.map((r, a) => r.map((v, b) => v * v + im[a][b] ** 2)); col = inkColor; signed = false; }
      else z = re.map((r, a) => r.map((v) => v - Math.cos(k * xs[a])));
      const zl = Math.max(...z.flat().map(Math.abs)) || 1;
      mp.clear();
      mp.heat(xs, xs, signed ? z.map((r) => r.map((v) => 0.5 + v / (2 * zl))) : z, col, signed ? 1 : zl);
      mp.line(ring.map(Math.sin), ring.map(Math.cos), { color: C.amber, width: 2.5 });
      stats(st2, [["ka", k.toFixed(2), "partial waves up to l ≈ ka matter"], ["Wavelength", `${((2 * Math.PI) / k).toFixed(2)} a`, "compared with the well size"]]);
      return;
    }
    const { ks, d } = phaseShifts(s.V0);
    let i = 0;
    ks.forEach((v, q) => { if (Math.abs(v - s.k) < Math.abs(ks[i] - s.k)) i = q; });
    const sig = d.map((r, l) => r.map((dd, q) => ((4 * Math.PI) / ks[q] ** 2) * (2 * l + 1) * Math.sin(dd) ** 2));
    const nb = Math.round(d[0][0] / Math.PI);
    const dmin = Math.min(...d.flat()) / Math.PI, dmax = Math.max(...d.flat()) / Math.PI;
    dp.setRange([0, 6], [Math.min(-0.1, dmin - 0.1), dmax + 0.15]); dp.clear();
    d.forEach((r, l) => dp.line(ks, r.map((v) => v / Math.PI), { color: LCOL[l], width: 2.4 }));
    dp.vline(s.k, { color: C.text, width: 1.2 });
    dp.legend(d.map((_, l) => ({ label: `l = ${l}`, color: LCOL[l] })));
    const cum = ks.map(() => 0), sorted = ks.map((_, q) => sig.reduce((a, r) => a + r[q], 0)).sort((a, b) => a - b);
    const top = Math.min(sorted[Math.floor(0.99 * (sorted.length - 1))] * 1.1 + 1, 60);
    sp.setRange([0, 6], [0, top]); sp.clear();
    sig.forEach((r, l) => {
      const lo = cum.slice(), hi = cum.map((c, q) => c + r[q]);
      sp.poly([...ks, ...ks.slice().reverse()], [...hi.map((v) => Math.min(v, top * 2)), ...lo.map((v) => Math.min(v, top * 2)).reverse()], { fill: LCOL[l], opacity: 0.35 });
      sp.line(ks, hi, { color: LCOL[l], width: 0.8 });
      hi.forEach((v, q) => (cum[q] = v));
    });
    sp.vline(s.k, { color: C.text, width: 1.2 });
    // differential cross-section, drawn as a polar curve mirrored about the beam
    const P = th.map((t) => legendre(d.length - 1, Math.cos(t)));
    const ds = th.map((_, q) => { let fr = 0, fi = 0; d.forEach((r, l) => { const dd = r[i], w = ((2 * l + 1) * Math.sin(dd) * P[q][l]) / ks[i]; fr += w * Math.cos(dd); fi += w * Math.sin(dd); }); return fr * fr + fi * fi; });
    const rm = Math.max(...ds) * 1.12 || 1; rig.set({ r: ds.filter((_, q) => q % 3 === 0), k: s.k });
    pp.setRange([-rm, rm], [-rm, rm]); pp.clear();
    for (const f of [0.25, 0.5, 0.75, 1]) pp.circle(0, 0, (rm / 1.12) * f, { color: "#e3dfd4", width: 1, dash: "" });
    for (let a = 0; a < 8; a++) { const t = (a * Math.PI) / 4; pp.line([0, (rm / 1.12) * Math.cos(t)], [0, (rm / 1.12) * Math.sin(t)], { color: "#e3dfd4", width: 1 }); pp.text(rm * 1.0 * Math.cos(t), rm * 1.0 * Math.sin(t), `${a * 45}°`, { size: 9.5, color: C.muted }); }
    const cx = [...th.map((t, q) => ds[q] * Math.cos(t)), ...th.slice().reverse().map((t, q) => ds[ds.length - 1 - q] * Math.cos(t))];
    const cy = [...th.map((t, q) => ds[q] * Math.sin(t)), ...th.slice().reverse().map((t, q) => -ds[ds.length - 1 - q] * Math.sin(t))];
    pp.poly(cx, cy, { fill: "rgba(122,79,176,0.12)", color: C.violet, width: 3 });
    pp.arrow(-rm * 0.95, 0, -rm * 0.55, 0, { color: C.amber, width: 2, label: "beam", ly: rm * 0.08 });
    const now = sig.map((r) => r[i]), signow = now.reduce((a, b) => a + b, 0), dom = now.indexOf(Math.max(...now));
    stats(st, [["Cross-section σ", `${signow.toFixed(2)} a²`, `geometric πa² = ${Math.PI.toFixed(2)}`], ["Dominant wave", `l = ${dom}`, `δ = ${(d[dom][i] / Math.PI).toFixed(2)}π`], ["Bound states (s-wave)", String(nb), "Levinson: δ₀(0) = n_b π"]]);
    // a resonance: δ_l rising steeply through π/2 for l ≥ 1
    const slope = d.map((r) => { const a = Math.max(0, i - 1), b = Math.min(r.length - 1, i + 1); return (r[b] - r[a]) / (ks[b] - ks[a]); });
    const res = d.map((_, l) => l).filter((l) => l >= 1 && Math.sin(d[l][i]) ** 2 > 0.7 && slope[l] > 1);
    if (res.length) verdict(vd, "win", `<b>On a resonance in l = ${res[0]}.</b> The phase shift is rising steeply through π/2: the wave is briefly trapped behind the centrifugal barrier (a quasi-bound state), giving a sharp Breit–Wigner peak in the cross-section.`);
    else { vd.innerHTML = ""; note(vd, "At low energy only l = 0 (s-waves) matters, because higher l are held off by the centrifugal barrier: σ → 4πa_s² with a_s the scattering length. Each time the well gets deep enough to hold a new bound state, δ₀(0) jumps by π (Levinson's theorem). Look for the dip where δ₀ passes through π: almost no scattering at all, the Ramsauer–Townsend effect."); }
  }
  draw();
}
