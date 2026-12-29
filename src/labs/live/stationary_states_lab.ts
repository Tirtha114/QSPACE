// Stationary-state explorer: energy levels, wavefunctions and probability densities in three classic potentials.
import { C, Plot, bench, controls, el, linspace, note, seg, select, slider, stats, tabs, toggle, tridiagEig } from "../kit";
import { hermiteFunctions } from "../qm";

const POTS = ["Infinite square well", "Harmonic oscillator", "Finite square well"];
const PAL = [C.cyan, C.violet, C.pink, C.amber, C.green];
const LVL = "rgba(148,163,184,.55)", WALL = "rgba(58,64,72,0.85)", FORBID = "rgba(192,57,43,0.06)";

/** Finite square well of width 1 and depth V0 (energies in units of E₁ = π²ħ²/2mL² of the infinite well). */
function finiteWell(V0: number, N = 900) {
  const x = linspace(-1, 2, N), h = x[1] - x[0], V = x.map((v) => (v > 0 && v < 1 ? 0 : V0)), t = 1 / (Math.PI ** 2 * h * h);
  const { E, U } = tridiagEig(Float64Array.from(V, (v) => v + 2 * t), new Float64Array(N - 1).fill(-t), Math.ceil(Math.sqrt(V0)) + 3);
  const nb = Math.max(1, E.filter((v) => v < V0).length);
  const Us = U.slice(0, nb).map((u) => {
    let im = 0;
    u.forEach((v, i) => { if (Math.abs(v) > Math.abs(u[im])) im = i; });
    const sg = (u[im] < 0 ? -1 : 1) / Math.sqrt(h);
    return Array.from(u, (v) => v * sg);
  });
  return { x, V, E: E.slice(0, nb), U: Us, h };
}

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { pot: POTS[0], sq: false, all: false, nIW: 3, nHO: 2, V0: 30, nFW: 2 };
  const rig = bench(p, () => import("../scenes/wave3d"), { x: [] as number[], frames: [] as ArrayLike<number>[], V: [0], amp: 1, fps: 14, loop: true, id: "" }, { title: "One stationary state", line: "The whole wave turns like a skipping rope, and its size at each place never changes." });
  /** Hand the state on show to the 3D view: ψ(x) turning through one full phase. x from −1 to 1, V from 0 to 1. */
  const turn = (x: number[], y: ArrayLike<number>, V: number[], id: string) => { const top = Math.max(...Array.from(y, Math.abs)) || 1; rig.set({ x, V, amp: top, id, frames: Array.from({ length: 40 }, (_, f) => { const c = Math.cos((f * Math.PI) / 20), q = -Math.sin((f * Math.PI) / 20), o = new Float32Array(2 * x.length); for (let i = 0; i < x.length; i++) { o[2 * i] = y[i] * c; o[2 * i + 1] = y[i] * q; } return o; }) }); };
  const row = controls(p), dyn = controls(p);
  select(row, "Potential", POTS, s.pot, (v) => { s.pot = v; build(); draw(); });
  seg(row, "Plot", ["ψ(x)", "|ψ(x)|²"], "ψ(x)", (v) => { s.sq = v !== "ψ(x)"; draw(); });
  toggle(row, "All levels", false, (v) => { s.all = v; draw(); });
  const pl = new Plot(p, { w: 760, h: 480, x: [0, 1], y: [0, 1], title: " ", xLabel: " ", yLabel: " " });
  const st = el("div", "", p);
  note(p, "Each stationary state has a fixed energy and a fixed shape; only its phase turns in time. The n-th state has n − 1 nodes (n for the oscillator, counting from 0). Beyond the turning points (shaded) the wavefunction does not stop dead but decays: the particle is sometimes found where classically it cannot be. In the finite well that leak makes every level slightly lower than its infinite-well partner (grey bars).");
  let fw = finiteWell(s.V0), fwNb = 0;
  function build() {
    dyn.innerHTML = "";
    if (s.pot === POTS[0]) slider(dyn, "Quantum number n", 1, 10, 1, s.nIW, (v) => { s.nIW = v; draw(); });
    else if (s.pot === POTS[1]) slider(dyn, "Quantum number n", 0, 10, 1, s.nHO, (v) => { s.nHO = v; draw(); });
    else {
      slider(dyn, "Depth V₀ (units of E₁)", 5, 80, 1, s.V0, (v) => { s.V0 = v; fw = finiteWell(v); if (fw.E.length !== fwNb) levelSlider(); draw(); });
      levelSlider();
    }
  }
  let lvlEl: HTMLElement | null = null;
  function levelSlider() {
    lvlEl?.remove();
    fwNb = fw.E.length;
    s.nFW = Math.min(s.nFW, fwNb);
    lvlEl = fwNb > 1 ? slider(dyn, "Level", 1, fwNb, 1, s.nFW, (v) => { s.nFW = v; draw(); }).el : null;
  }
  // a curve E + scale·y with, for densities, a light fill down to its own energy line
  function curve(x: number[], E: number, y: number[], col: string, on: boolean) {
    const ys = y.map((v) => E + v);
    if (s.sq) pl.poly([...x, ...x.slice().reverse()], [...ys, ...x.map(() => E)], { fill: on ? "rgba(209,73,91,0.14)" : "rgba(31,111,168,0.08)" });
    pl.line(x, ys, { color: on ? C.pink : col, width: on ? 3 : 1.6 });
  }
  function draw() {
    if (s.pot === POTS[0]) {
      const n = s.nIW, x = linspace(0, 1, 600), E = (k: number) => k * k, top = s.all ? 105 : E(Math.min(n + 2, 11)) * 1.1;
      { const X = linspace(-0.15, 1.15, 400); turn(X.map((v) => (v - 0.5) / 0.65), X.map((v) => (v > 0 && v < 1 ? Math.sin(n * Math.PI * v) : 0)), X.map((v) => (v > 0 && v < 1 ? 0 : 1.3)), `box${n}`); }
      Object.assign(pl.o, { title: `Infinite well: Eₙ = n² E₁; n = ${n} has ${n - 1} node${n === 2 ? "" : "s"}`, xLabel: "x / L", yLabel: "Energy (units of E₁)" });
      pl.setRange([-0.15, 1.15], [0, top]); pl.clear();
      pl.poly([-0.15, 0, 0, -0.15], [0, 0, top, top], { fill: WALL }); pl.poly([1, 1.15, 1.15, 1], [0, 0, top, top], { fill: WALL });
      for (let k = 1; k <= 10; k++) pl.hline(E(k), { color: k === n ? C.cyan : LVL, width: k === n ? 2 : 1, dash: k === n ? "" : "2 3" });
      for (const k of s.all ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [n]) {
        const psi = x.map((v) => Math.SQRT2 * Math.sin(k * Math.PI * v)), sc = (0.42 * (E(k + 1) - E(k))) / (s.sq ? 2 : 1.414);
        curve(x, E(k), psi.map((v) => sc * (s.sq ? v * v : v)), PAL[k % 5], k === n);
      }
      stats(st, [["Energy", `${E(n)} E₁`, "Eₙ = n²π²ħ²/2mL²"], ["Nodes", String(n - 1), "interior zeros"], ["⟨x⟩", "L/2", "by symmetry"], ["Δx", `${Math.sqrt(1 / 12 - 1 / (2 * n * n * Math.PI ** 2)).toFixed(3)} L`, "position spread"]]);
    } else if (s.pot === POTS[1]) {
      const n = s.nHO, x = linspace(-6, 6, 800), V = x.map((v) => 0.5 * v * v), H = hermiteFunctions(10, x), tp = Math.sqrt(2 * n + 1), top = s.all ? 11.5 : n + 3;
      turn(x.map((v) => v / 6), H[n], V.map((v) => v / 14), `ho${n}`);
      Object.assign(pl.o, { title: "Harmonic oscillator: Eₙ = (n + ½)ħω; shaded: classically forbidden", xLabel: "x  (units of √(ħ/mω))", yLabel: "Energy (units of ħω)" });
      pl.setRange([-6, 6], [0, top]); pl.clear();
      pl.poly([-6, -tp, -tp, -6], [0, 0, top, top], { fill: FORBID }); pl.poly([tp, 6, 6, tp], [0, 0, top, top], { fill: FORBID });
      pl.line(x, V, { color: C.text, width: 2.5, fill: "rgba(138,143,152,0.07)" });
      for (let k = 0; k <= 10; k++) pl.hline(k + 0.5, { color: k === n ? C.cyan : LVL, width: k === n ? 2 : 1, dash: k === n ? "" : "2 3" });
      for (const k of s.all ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [n]) curve(x, k + 0.5, Array.from(H[k], (v) => (s.sq ? 1.0 * v * v : 0.6 * v)), PAL[k % 5], k === n);
      for (const sg of [-1, 1]) pl.vline(sg * tp, { color: C.amber, width: 1.5 });
      let tun = 0;
      x.forEach((v, i) => { if (Math.abs(v) > tp) tun += H[n][i] ** 2; });
      tun *= x[1] - x[0];
      stats(st, [["Energy", `${n + 0.5} ħω`, "evenly spaced levels"], ["Nodes", String(n), ""], ["Classically forbidden", `${(100 * tun).toFixed(1)}%`, "probability beyond the turning points"], ["Zero-point energy", "½ ħω", "even for n = 0"]]);
    } else {
      const { x, V, E, U, h } = fw, nb = E.length, n = Math.min(s.nFW, nb), top = s.V0 * 1.12;
      turn(Array.from(x, (v) => (v - 0.5) / 1.5), U[n - 1], Array.from(V, (v) => v / s.V0), `fw${n}|${s.V0}`);
      Object.assign(pl.o, { title: `Finite well, depth ${s.V0} E₁: ${nb} bound state${nb > 1 ? "s" : ""}`, xLabel: "x / L", yLabel: "Energy (units of E₁)" });
      pl.setRange([-1, 2], [0, top]); pl.clear();
      pl.poly([-1, 0, 0, -1], [0, 0, top, top], { fill: FORBID }); pl.poly([1, 2, 2, 1], [0, 0, top, top], { fill: FORBID });
      pl.line(x, V, { color: C.text, width: 2.5 });
      E.forEach((e, k) => {
        pl.hline(e, { color: k === n - 1 ? C.cyan : LVL, width: k === n - 1 ? 2 : 1, dash: k === n - 1 ? "" : "2 3" });
        pl.line([1.05, 1.25], [(k + 1) ** 2, (k + 1) ** 2], { color: C.muted, width: 2, opacity: 0.6 });
      });
      const sc = 0.35 * (nb > 1 ? E[1] - E[0] : 2);
      for (const k of s.all ? E.map((_, i) => i) : [n - 1]) curve(x, E[k], U[k].map((v) => sc * (s.sq ? (v * v) / 2 : v / 1.4)), PAL[(k + 1) % 5], k === n - 1);
      let inside = 0;
      x.forEach((v, i) => { if (v > 0 && v < 1) inside += U[n - 1][i] ** 2; });
      inside *= h;
      stats(st, [["Energy", `${E[n - 1].toFixed(3)} E₁`, `infinite well: ${n * n} E₁ (grey bars)`], ["Bound states", String(nb), "≈ √(V₀/E₁) + 1"], ["Probability outside the well", `${(100 * (1 - inside)).toFixed(1)}%`, "leaks into the walls"]]);
    }
  }
  build(); draw();
}
