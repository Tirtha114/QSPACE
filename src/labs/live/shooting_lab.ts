// Shooting for eigenvalues (Numerov), and the double well's tunnelling splitting.
import { C, Plot, button, cols, controls, el, linspace, note, select, slider, stats, tabs, toggle, tridiagEig, verdict } from "../kit";
import { numerov } from "../qm";

const POTS: Record<string, (x: number) => number> = {
  "Harmonic  V = x²/2": (x) => 0.5 * x * x,
  "Finite well  (depth 6, width 3)": (x) => (Math.abs(x) < 1.5 ? 0 : 6),
  "V-shaped  V = 2|x|": (x) => 2 * Math.abs(x),
  "Quartic  V = x⁴/4": (x) => 0.25 * x ** 4,
};
/** Finite-difference levels on [−L, L] with N points: energies and unit-normalised (∫ψ² = 1) eigenfunctions. */
function levels(Vf: (x: number) => number, L = 6, N = 700, k = 8) {
  const x = linspace(-L, L, N), h = x[1] - x[0], V = x.map(Vf);
  const { E, U } = tridiagEig(Float64Array.from(V.map((v) => v + 1 / (h * h))), new Float64Array(N - 1).fill(-0.5 / (h * h)), k);
  const Us = U.map((u) => { const s = 1 / Math.sqrt(h); let big = 0; u.forEach((v, i) => { if (Math.abs(v) > Math.abs(u[big])) big = i; }); const sg = u[big] < 0 ? -1 : 1; return Array.from(u, (v) => sg * s * v); });
  return { x, V, E, U: Us };
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Shoot", "Double well and tunnelling splitting"]);
  {
    let name = Object.keys(POTS)[0], lv = levels(POTS[name]), E = lv.E[0] + 0.25;
    const row = controls(p1);
    select(row, "Potential", Object.keys(POTS), name, (v) => { name = v; lv = levels(POTS[name]); E = +(lv.E[0] + 0.25).toFixed(3); setupSlider(); draw(); });
    const srow = controls(p1);
    let sE: ReturnType<typeof slider>;
    const Emax = () => Math.min(lv.E[lv.E.length - 1] + 0.5, 12, name.startsWith("Finite") ? 5.99 : 99);
    function setupSlider() {
      srow.innerHTML = "";
      sE = slider(srow, "Trial energy E", 0.05, +Emax().toFixed(3), 0.001, E, (v) => { E = v; draw(); }, (v) => v.toFixed(3));
      const b = el("div", "ctl", srow); button(b, "Snap to nearest level", () => { let best = lv.E[0]; for (const e of lv.E) if (Math.abs(e - E) < Math.abs(best - E)) best = e; E = +best.toFixed(3); sE.set(E); draw(); });
    }
    setupSlider();
    const [L, R] = cols(p1, [1.5, 1]);
    const mp = new Plot(L, { w: 560, h: 460, x: [-6, 6], y: [0, 1], title: "ψ(x) at height E; green ticks: allowed E", xLabel: "x", yLabel: "energy" });
    const tp = new Plot(R, { w: 420, h: 290, x: [0, 1], y: [-1.15, 1.15], title: "Tail at the far edge, every E", xLabel: "trial energy E", yTicks: [{ v: -1, label: "−∞" }, { v: 0, label: "0" }, { v: 1, label: "+∞" }] });
    const st = el("div", "", R), vd = el("div", "", p1);
    let tailCache = "";
    function draw() {
      const { x, V, E: Ev } = lv, em = Emax(), psi = numerov(x, V, E);
      let inside = 0; psi.forEach((v, i) => { if (V[i] <= E) inside = Math.max(inside, Math.abs(v)); });
      const y = Array.from(psi, (v) => v / Math.max(inside || 1, 1e-300)), disp = y.map((v) => Math.max(-3, Math.min(3, v)));
      const gap = Math.min(...Ev.slice(1, 4).map((e, i) => e - Ev[i])), amp = 0.42 * gap;
      mp.setRange([x[0], x[x.length - 1]], [0, em * 1.15]); mp.clear();
      mp.line(x, V.map((v) => Math.min(v, em * 1.15)), { color: C.muted, width: 2.5, fill: "rgba(138,143,152,0.10)" });
      for (const e of Ev) if (e < em) mp.line([x[x.length - 1] - 0.9, x[x.length - 1]], [e, e], { color: C.green, width: 3 });
      mp.hline(E, { color: C.amber, width: 1.5 });
      mp.line(x, disp.map((v) => E + amp * v), { color: C.violet, width: 3 });
      const blown = disp.map((v, i) => (Math.abs(y[i]) >= 3 ? E + amp * v : NaN));
      if (blown.some(isFinite)) mp.line(x, blown, { color: C.red, width: 4 });
      if (tailCache !== name) {
        tailCache = name;
        const Es = linspace(0.05, em, 400);
        const tail = Es.map((e) => { const P = numerov(x, V, e); let inn = 0; for (let i = 0; i <= x.length / 2; i++) inn = Math.max(inn, Math.abs(P[i])); return Math.tanh(P[P.length - 1] / Math.max(inn, 1e-300) / 5); });
        (tp as any)._tail = [Es, tail];
      }
      const [Es, tail] = (tp as any)._tail as number[][];
      tp.setRange([0.05, em], [-1.15, 1.15]); tp.clear();
      tp.line(Es, tail, { color: C.violet, width: 2.5 });
      Ev.filter((e) => e < em).forEach((e) => tp.point(e, 0, { size: 6, color: C.green, stroke: C.text }));
      tp.vline(E, { color: C.amber });
      let near = 0; Ev.forEach((e, i) => { if (Math.abs(e - E) < Math.abs(Ev[near] - E)) near = i; });
      const ins = Array.from(psi).filter((_, i) => V[i] <= E);
      let nodes = 0; for (let i = 1; i < ins.length; i++) if (Math.sign(ins[i]) !== Math.sign(ins[i - 1]) && ins[i] !== 0) nodes++;
      stats(st, [["Nearest level", `E${near} = ${Ev[near].toFixed(3)}`, `off by ${E - Ev[near] >= 0 ? "+" : "−"}${Math.abs(E - Ev[near]).toFixed(3)}`], ["Nodes inside", String(nodes), "level n has n nodes"]]);
      if (Math.abs(y[y.length - 1]) < 3) verdict(vd, "win", "<b>Bound state found.</b> The wavefunction dies away on both sides: this energy is allowed.");
      else verdict(vd, "info", "Between two allowed energies the tail flips from +∞ to −∞, so each sign change in the right-hand plot is an eigenvalue. Computers find energy levels exactly this way (the <b>shooting method</b>). " + (name.startsWith("Harmonic") ? "Harmonic levels land on ½, 3⁄2, 5⁄2, …" : ""));
    }
    draw();
  }
  {
    const s = { Vb: 4, b: 1.4, left: false };
    const row = controls(p2);
    slider(row, "Barrier height V_b", 0.5, 10, 0.25, s.Vb, (v) => { s.Vb = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Well position ±b", 0.8, 2.2, 0.05, s.b, (v) => { s.b = v; draw(); }, (v) => v.toFixed(2));
    toggle(row, "Show (ψ₀ + ψ₁)/√2: starts on the left", false, (v) => { s.left = v; draw(); });
    const [L, R] = cols(p2, [1.3, 1]);
    const wp = new Plot(L, { w: 520, h: 440, x: [-5, 5], y: [0, 1], title: "", xLabel: "x", yLabel: "energy" });
    const sp = new Plot(R, { w: 420, h: 280, x: [0, 1], y: [0, 1.05], title: "Start left: probability sloshes", xLabel: "time" });
    const lp = new Plot(R, { w: 420, h: 240, x: [0.5, 10], y: [1e-6, 1], yLog: true, title: "Splitting vs barrier (log)", xLabel: "V_b" });
    const st = el("div", "", p2);
    note(p2, "The two lowest states are the even and odd combinations of 'particle in the left well' and 'particle in the right well'. Their tiny energy difference sets how fast a particle started on one side tunnels to the other: the ammonia maser oscillates this way at 24 GHz. Raising the barrier shrinks ΔE <b>exponentially</b> (a straight line on the log plot), just as WKB predicts.");
    let splitCache = "", splits: number[] = [];
    function draw() {
      const dw = (Vb: number, b: number) => (x: number) => Vb * ((x / b) ** 2 - 1) ** 2;
      const { x, V, E, U } = levels(dw(s.Vb, s.b), 5, 700, 4), dE = E[1] - E[0];
      const ytop = Math.max(s.Vb * 1.5, E[1] + 1);
      wp.o.title = `Two lowest levels: ΔE = ${dE.toExponential(2)}`; wp.setRange([-5, 5], [0, ytop]); wp.clear();
      wp.line(x, V.map((v) => Math.min(v, s.Vb * 1.6)), { color: C.muted, width: 2.5, fill: "rgba(138,143,152,0.10)" });
      const sc = (0.35 * Math.max(s.Vb, 1.5)) / Math.max(...U[0].map(Math.abs), ...U[1].map(Math.abs), 1e-9);
      [[0, C.cyan, "ψ₀ even"], [1, C.pink, "ψ₁ odd"]].forEach(([j, col]) => { const jj = j as number; wp.hline(E[jj], { color: col as string, width: 1, dash: "2 3" }); wp.line(x, U[jj].map((u) => E[jj] + sc * u), { color: col as string, width: 2.6 }); });
      if (s.left) wp.line(x, U[0].map((u, i) => E[0] + (sc * (u + U[1][i])) / Math.SQRT2), { color: C.amber, width: 2.4 });
      wp.legend([{ label: "ψ₀ even", color: C.cyan }, { label: "ψ₁ odd", color: C.pink }, ...(s.left ? [{ label: "(ψ₀ + ψ₁)/√2", color: C.amber }] : [])]);
      const Tt = (2 * Math.PI) / dE, tt = linspace(0, 2 * Tt, 400), PL = tt.map((t) => Math.cos((dE * t) / 2) ** 2);
      sp.setRange([0, 2 * Tt], [0, 1.05]); sp.clear();
      sp.line(tt, PL, { color: C.cyan, width: 3, fill: "rgba(31,111,168,0.14)" }); sp.line(tt, PL.map((v) => 1 - v), { color: C.pink, width: 3 });
      sp.legend([{ label: "left", color: C.cyan }, { label: "right", color: C.pink }]);
      if (splitCache !== String(s.b)) { splitCache = String(s.b); splits = linspace(0.5, 10, 20).map((v) => { const r = levels(dw(v, s.b), 5, 400, 2); return r.E[1] - r.E[0]; }); }
      const vbs = linspace(0.5, 10, 20);
      lp.setRange([0.5, 10], [Math.min(...splits, dE) / 2, Math.max(...splits, dE) * 2]); lp.clear();
      lp.line(vbs, splits, { color: C.violet, width: 2.5 }); vbs.forEach((v, i) => lp.point(v, splits[i], { size: 3, color: C.violet, stroke: "none" }));
      lp.point(s.Vb, dE, { size: 7, color: C.amber, stroke: C.text });
      stats(st, [["Splitting ΔE", dE.toExponential(3), "E₁ − E₀"], ["Tunnelling time", (Math.PI / dE).toPrecision(3), "πħ/ΔE: left → right"], ["Barrier", s.Vb.toFixed(2), `ground level at ${E[0].toFixed(3)}`]]);
    }
    draw();
  }
}
