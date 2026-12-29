// Berry phase and Landau–Zener: drag a spin's field round a cone and collect a geometric phase; sweep a crossing too fast and jump.
import { C, Plot, type V3, View3D, cols, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";
import { trapz } from "../qm";

const wrap = (a: number) => ((((a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;

/**
 * Spin ½ in a field of Larmor period 1 whose direction circles a cone of half-angle θ once in `periods` periods.
 * Solved exactly in the frame rotating with the field, where the Hamiltonian is constant (and real).
 */
function berryRun(thetaDeg: number, periods: number, npts = 4001) {
  const th = (thetaDeg * Math.PI) / 180, w = 2 * Math.PI, T = periods, Om = (2 * Math.PI) / T;
  const h0x = -0.5 * w * Math.sin(th), h0z = -0.5 * w * Math.cos(th), hx = h0x, hz = h0z - 0.5 * Om, hn = Math.hypot(hx, hz);
  const a0 = Math.cos(th / 2), b0 = Math.sin(th / 2), ts = linspace(0, T, npts), e: number[] = [], pts: V3[] = [];
  let end = [0, 0, 0, 0];
  const every = Math.max(1, Math.floor(npts / 400));
  ts.forEach((t, i) => {
    // exp(−i Hr t) ψ0 with Hr = hx σx + hz σz
    const c = Math.cos(hn * t), s = Math.sin(hn * t) / hn;
    const ar = c * a0, ai = -s * (hz * a0 + hx * b0), br = c * b0, bi = -s * (hx * a0 - hz * b0);
    // ⟨H0⟩ = h0z(|a|² − |b|²) + 2 h0x Re(a* b), the same in both frames
    e.push(h0z * (ar * ar + ai * ai - br * br - bi * bi) + 2 * h0x * (ar * br + ai * bi));
    // back to the lab frame: a e^(−iφ/2), b e^(+iφ/2), φ = Ω t
    const f = 0.5 * Om * t, cf = Math.cos(f), sf = Math.sin(f);
    const Ar = ar * cf + ai * sf, Ai = ai * cf - ar * sf, Br = br * cf - bi * sf, Bi = bi * cf + br * sf;
    if (i % every === 0 || i === npts - 1) pts.push([2 * (Ar * Br + Ai * Bi), 2 * (Ar * Bi - Ai * Br), Ar * Ar + Ai * Ai - Br * Br - Bi * Bi]);
    if (i === npts - 1) end = [Ar, Ai, Br, Bi];
  });
  const dyn = -trapz(e, ts), ovr = a0 * end[0] + b0 * end[2], ovi = a0 * end[1] + b0 * end[3];
  return { pts, fid: ovr * ovr + ovi * ovi, geo: wrap(Math.atan2(ovi, ovr) - dyn), dyn };
}

/** H = [[vt/2, Δ/2], [Δ/2, −vt/2]] started in the lower level long before the crossing; returns P(lower)(t) and P(jump). */
function lzRun(v: number, gap = 1) {
  const tmax = 40 * Math.max(gap / v, 1 / Math.sqrt(v)), hx = 0.5 * gap;
  const lower = (t: number) => { const hz = 0.5 * v * t, hn = Math.hypot(hz, hx), vec = hz >= 0 ? [hx, -(hz + hn)] : [hn - hz, -hx], n = Math.hypot(vec[0], vec[1]); return [vec[0] / n, vec[1] / n]; };
  let t = -tmax;
  const l0 = lower(t);
  let ar = l0[0], ai = 0, br = l0[1], bi = 0;
  const ts: number[] = [], plow: number[] = [], dtCap = Math.min(0.05 / Math.sqrt(v), 0.05), rec = (2 * tmax) / 600;
  let nxt = t;
  const pl = (tt: number) => { const lo = lower(tt); const re = lo[0] * ar + lo[1] * br, im = lo[0] * ai + lo[1] * bi; return re * re + im * im; };
  while (t < tmax) {
    const hn0 = Math.hypot(0.5 * v * t, hx);
    const dt = Math.min(0.25 / hn0, hn0 > 4 * hx ? dtCap * Math.max(1, hn0 / (2 * hx)) : dtCap, tmax - t);
    const hz = 0.5 * v * (t + dt / 2), hn = Math.hypot(hz, hx), c = Math.cos(hn * dt), sn = Math.sin(hn * dt) / hn;
    // a, b ← c·(a, b) − i sn·(hz a + hx b, hx a − hz b)
    const ur = hz * ar + hx * br, ui = hz * ai + hx * bi, wr = hx * ar - hz * br, wi = hx * ai - hz * bi;
    [ar, ai, br, bi] = [c * ar + sn * ui, c * ai - sn * ur, c * br + sn * wi, c * bi - sn * wr];
    t += dt;
    if (t >= nxt) { ts.push(t); plow.push(pl(t)); nxt += rec; }
  }
  return { ts, plow, pf: 1 - pl(t) };
}
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * u)).join(",")})`;
const GREY = [176, 184, 192], PINK = [209, 73, 91], CYAN = [31, 111, 168];

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Berry phase of a spin", "Landau–Zener crossing"], (i) => { if (i === 1) drawLZ(); });
  {
    const s = { th: 60, per: 256 };
    const row = controls(p1);
    slider(row, "Cone half-angle θ", 0, 180, 5, s.th, (v) => { s.th = v; draw(); }, (v) => `${v}°`);
    seg(row, "Time for one loop (Larmor periods)", [1, 2, 4, 8, 16, 32, 64, 128, 256, 512], s.per, (v) => { s.per = v; draw(); });
    const [L, R] = cols(p1, [1.25, 1]);
    const v3 = new View3D(L, 460);
    el("p", "labnote", L, "<span style='color:#d98e2b'>■</span> field direction and the cap it sweeps; <span style='color:#7a4fb0'>■</span> the spin.");
    const gp = new Plot(R, { w: 400, h: 320, x: [0, 180], y: [-3.4, 3.4], title: "Geometric phase vs cone angle", xLabel: "θ (°)", yLabel: "phase (rad, mod 2π)", yTicks: [{ v: -Math.PI, label: "−π" }, { v: 0, label: "0" }, { v: Math.PI, label: "π" }] });
    const st = el("div", "", R), vd = el("div", "", p1);
    const tt = linspace(0, 180, 181), gg = tt.map((t) => wrap(-Math.PI * (1 - Math.cos((t * Math.PI) / 180))));
    function draw() {
      const { pts, fid, geo, dyn } = berryRun(s.th, s.per), tr = (s.th * Math.PI) / 180;
      const omega = 2 * Math.PI * (1 - Math.cos(tr)), pred = wrap(-omega / 2), ph = linspace(0, 2 * Math.PI, 120);
      v3.clear();
      // the cap of solid angle Ω, as faint rings of latitude
      for (let k = 1; k <= 14; k++) { const v = (tr * k) / 14; v3.line(ph.map((u) => [Math.sin(v) * Math.cos(u), Math.sin(v) * Math.sin(u), Math.cos(v)] as V3), "rgba(217,142,43,0.28)", 1.6); }
      v3.line(ph.map((u) => [Math.sin(tr) * Math.cos(u), Math.sin(tr) * Math.sin(u), Math.cos(tr)] as V3), C.amber, 3.5);
      v3.line(pts, C.violet, 2);
      v3.draw();
      gp.clear();
      // break the theory curve where it wraps from −π to π
      gp.line(tt, gg.map((g, i) => (i && Math.abs(g - gg[i - 1]) > 3 ? NaN : g)), { color: C.amber, width: 3 });
      gp.point(s.th, geo, { size: 6.5, color: C.violet, stroke: C.text });
      gp.legend([{ label: "−Ω/2 (theory)", color: C.amber }, { label: "simulated", color: C.violet }], "tl");
      const sg = (v: number) => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(3)}`;
      stats(st, [["Solid angle Ω", `${(omega / (4 * Math.PI)).toFixed(3)} × 4π`, "area of the amber cap"], ["Berry phase −Ω/2", `${sg(pred)} rad`, "geometry only"], ["Simulated phase", `${sg(geo)} rad`, `after removing the dynamic phase ${dyn.toFixed(1)}`], ["Followed the field", fid.toFixed(4), "1 = perfectly adiabatic"]]);
      if (fid < 0.98) verdict(vd, "lose", "<b>Too fast.</b> The field turned too quickly for the spin to follow, so it wobbles round the field (violet spiral) and the phase no longer matches the adiabatic prediction. Slow the loop down.");
      else { vd.innerHTML = ""; note(vd, Math.abs(wrap(geo - pred)) > 0.02 ? "Close, but not exact: a loop of finite duration leaves the spin tilted slightly behind the field, which changes the enclosed solid angle by an amount that shrinks like 1/(loop time). Make the loop slower and the simulated phase converges on −Ω/2." : "The spin follows the field and returns to where it started, but picks up a phase equal to minus half the solid angle its field swept out. Change how long the loop takes: the dynamic phase changes, the geometric one does not. That makes it robust, and Berry phases underlie topological materials and some proposals for fault-tolerant gates."); }
    }
    draw();
  }
  let v = 1;
  seg(controls(p2), "Sweep rate v (energy per time, gap Δ = 1)", [0.1, 0.2, 0.5, 1, 2, 5, 10, 20], v, (x) => { v = x; drawLZ(); });
  const [L, R] = cols(p2, [1.3, 1]);
  const ep = new Plot(L, { w: 500, h: 300, x: [-1, 1], y: [-1, 1], title: "Avoided crossing (colour: occupation)", yLabel: "energy", margin: { l: 52, r: 16, t: 34, b: 10 } });
  const pp = new Plot(L, { w: 500, h: 200, x: [-1, 1], y: [0, 1.05], xLabel: "time", yLabel: "prob.", margin: { l: 52, r: 16, t: 8, b: 46 } });
  const fp = new Plot(R, { w: 400, h: 300, x: [0.1, 25.12], y: [0, 1.05], xLog: true, title: "Chance of jumping the gap", xLabel: "sweep rate v", yLabel: "P(jump)" });
  const st = el("div", "", R);
  note(p2, "Slowly, the system stays on its own (lower) energy level and smoothly turns into the other state: the adiabatic theorem. Quickly, it cannot react and jumps the gap, staying in its original state. The Landau–Zener formula gives the exact chance of jumping. It governs atomic collisions, molecular reactions, and how fast an adiabatic quantum computer may run.");
  const vv = Array.from({ length: 200 }, (_, i) => 10 ** (-1 + (2.4 * i) / 199));
  function drawLZ() {
    if (!p2.classList.contains("on")) return;
    const { ts, plow, pf } = lzRun(v), theory = Math.exp(-Math.PI / (2 * v)), tm = Math.max(...ts), yl = Math.min(6, 0.5 * v * tm * 1.05);
    ep.setRange([-tm, tm], [-yl, yl]); ep.clear();
    ep.line([-tm, tm], [-0.5 * v * tm, 0.5 * v * tm], { color: C.muted, width: 1.4 });
    ep.line([-tm, tm], [0.5 * v * tm, -0.5 * v * tm], { color: C.muted, width: 1.4, dash: "5 4" });
    ts.forEach((t, i) => {
      const E = 0.5 * Math.hypot(v * t, 1);
      ep.point(t, E, { size: 2.5, color: mix(GREY, PINK, 1 - plow[i]), stroke: "none" });
      ep.point(t, -E, { size: 2.5, color: mix(GREY, CYAN, plow[i]), stroke: "none" });
    });
    ep.legend([{ label: "upper level", color: C.pink }, { label: "lower level", color: C.cyan }, { label: "no coupling", color: C.muted, dash: "5 4" }]);
    pp.setRange([-tm, tm], [0, 1.05]); pp.clear();
    pp.line(ts, plow, { color: C.cyan, width: 2.6 });
    fp.clear();
    fp.line(vv, vv.map((x) => Math.exp(-Math.PI / (2 * x))), { color: C.amber, width: 3 });
    fp.point(v, pf, { size: 6.5, color: C.violet, stroke: C.text });
    fp.legend([{ label: "exp(−πΔ²/2ħv)", color: C.amber }, { label: "simulated", color: C.violet }], "tl");
    stats(st, [["Landau–Zener formula", theory.toFixed(4), "exp(−πΔ²/2ħv)"], ["Simulated", pf.toFixed(4), "stayed on the original line"], ["Regime", theory < 0.1 ? "adiabatic" : theory > 0.9 ? "sudden" : "in between", ""]]);
  }
}
