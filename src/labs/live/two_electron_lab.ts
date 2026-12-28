// The many-electron problem: two electrons solved exactly, the Born–Oppenheimer separation, and the exponential wall.
import { C, Plot, cols, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";
import { inkColor } from "../qm";
import { HA, lanczos, sincT } from "../chem";
import { sci } from "../solid";

const N = 61;
export interface Pair { x: number[]; psi: Float64Array; phi: Float64Array; E: number; EHF: number; occ: number }
/** Two electrons in one dimension with softened Coulomb forces 1/√(x² + 1): exact singlet ground state and Hartree–Fock. */
export function pair(V: (x: number) => number, lam: number, L = 9): Pair {
  const x = linspace(-L, L, N), h = x[1] - x[0], T = sincT(N, h), v = x.map(V), w = Array.from({ length: N }, (_, i) => 1 / Math.sqrt((i * h) ** 2 + 1));
  const one = (f: Float64Array, extra?: Float64Array) => { const o = new Float64Array(N); for (let i = 0; i < N; i++) { let s = (v[i] + (extra ? extra[i] : 0)) * f[i]; const t = T[i]; for (let j = 0; j < N; j++) s += t[j] * f[j]; o[i] = s; } return o; };
  let phi = Float64Array.from(x, (q) => Math.exp(-3 * V(q)) - 1), J = new Float64Array(N), e = 0;
  for (let it = 0; it < 200; it++) { const r = lanczos((f) => one(f, J), phi, 40); const d = Math.abs(r.E - e); e = r.E; phi = r.v; const n = new Float64Array(N); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) n[i] += lam * w[Math.abs(i - j)] * phi[j] ** 2; J = J.map((q, i) => (it ? q + 0.35 * (n[i] - q) : n[i])); if (d < 1e-10) break; }
  let Jm = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) Jm += lam * w[Math.abs(i - j)] * phi[i] ** 2 * phi[j] ** 2; const hp = one(phi), EHF = 2 * hp.reduce((s, q, i) => s + q * phi[i], 0) + Jm;
  const st = new Float64Array(N * N); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) st[i * N + j] = phi[i] * phi[j] * (1 - 0.3 * lam * w[Math.abs(i - j)] / (1 + lam)) + 0.02 * Math.exp(-((x[i] + x[j]) ** 2) / 8 - (x[i] - x[j]) ** 2 / 40);
  const { E, v: psi } = lanczos((f) => { const o = new Float64Array(N * N); for (let i = 0; i < N; i++) { const t = T[i]; for (let k = 0; k < N; k++) { const a = t[k], q = i * N, p = k * N; for (let j = 0; j < N; j++) o[q + j] += a * f[p + j]; } for (let j = 0; j < N; j++) { let s = 0; const q = i * N, u = T[j]; for (let k = 0; k < N; k++) s += u[k] * f[q + k]; o[q + j] += s + (v[i] + v[j] + lam * w[Math.abs(i - j)]) * f[q + j]; } } return o; }, st, 70);
  const nat = lanczos((f) => { const a = new Float64Array(N), b = new Float64Array(N); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) a[i] += psi[i * N + j] * f[j]; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) b[i] -= psi[i * N + j] * a[j]; return b; }, phi, 30);
  return { x, psi, phi, E, EHF, occ: -2 * nat.E };
}
const atomV = (Z: number) => (x: number) => -Z / Math.sqrt(x * x + 1), molV = (R: number) => (x: number) => -1 / Math.sqrt((x - R / 2) ** 2 + 1) - 1 / Math.sqrt((x + R / 2) ** 2 + 1);
/** Morse levels of H₂ with nuclei of mass M (electron masses); energies in hartree above the well bottom. */
export function morse(M: number) { const De = 0.17447, a = 1.0282, mu = M / 2, w = a * Math.sqrt((2 * De) / mu), xe = w / (4 * De), out: number[] = []; for (let v = 0; v < 400; v++) { const e = w * (v + 0.5) - w * xe * (v + 0.5) ** 2; if (e > De || (out.length && e <= out[out.length - 1])) break; out.push(e); } return { De, a, w, levels: out, rot: 1 / (2 * mu * 1.4011 ** 2) }; }
const lg = (n: number) => { let s = 0; for (let i = 2; i <= n; i++) s += Math.log10(i); return s; }, choose = (n: number, k: number) => lg(n) - lg(k) - lg(n - k);

export function mount(root: HTMLElement) {
  const [p1, p2, p3] = tabs(root, ["Two electrons, exactly", "Heavy nuclei, light electrons", "The exponential wall"]);
  {
    const s = { sys: "atom", R: 5, lam: 1, x1: 1 }, row = controls(p1); let P: Pair;
    seg(row, "System", [["atom", "atom (Z = 2)"], ["mol", "molecule"]], s.sys, (v) => { s.sys = v; rc.el.style.display = v === "mol" ? "" : "none"; solve(); });
    const rc = slider(row, "Distance between the nuclei", 0, 9, 0.5, s.R, (v) => { s.R = v; solve(); }, (v) => v.toFixed(1), true); rc.el.style.display = "none";
    slider(row, "Strength of the repulsion", 0, 2, 0.1, s.lam, (v) => { s.lam = v; solve(); }, (v) => v.toFixed(1), true); slider(row, "Put electron 1 at x =", -5, 5, 0.1, s.x1, (v) => { s.x1 = v; cut(); }, (v) => v.toFixed(1));
    const [L, R] = cols(p1, [1, 1]), a = new Plot(L, { w: 380, h: 380, x: [-6, 6], y: [-6, 6], title: "Exact: chance of (x₁, x₂)", xLabel: "x₁", margin: { l: 34, r: 26, t: 34, b: 46 } }), b = new Plot(R, { w: 380, h: 380, x: [-6, 6], y: [-6, 6], title: "Hartree–Fock: chance of (x₁, x₂)", xLabel: "x₁", margin: { l: 34, r: 26, t: 34, b: 46 } }), c = new Plot(p1, { w: 760, h: 250, x: [-6, 6], y: [0, 1], title: "Where electron 2 is, once electron 1 is fixed", xLabel: "x₂" }), st = el("div", "", p1), vd = el("div", "", p1);
    note(p1, "Two electrons on a line, repelling each other, solved with no approximation. Along the diagonal both are at the same place, and the exact picture is thinner there: they avoid each other. Hartree–Fock gives each electron only the average of the other, so its picture is a plain product and knows nothing of dodging. The missing energy is called correlation energy. Pull a molecule apart and the failure becomes total: the exact electrons sit one on each side, while Hartree–Fock still puts both on the same side half of the time.");
    const g = linspace(-6, 6, 90);
    function solve() {
      P = pair(s.sys === "atom" ? atomV(2) : molV(s.R), s.lam); const L0 = P.x[0], h = P.x[1] - P.x[0], at = (f: (i: number, j: number) => number) => g.map((y) => g.map((x) => { const u = (x - L0) / h, v = (y - L0) / h, i = Math.floor(u), j = Math.floor(v), p = u - i, q = v - j; return (1 - p) * (1 - q) * f(i, j) + p * (1 - q) * f(i + 1, j) + (1 - p) * q * f(i, j + 1) + p * q * f(i + 1, j + 1); }));
      const za = at((i, j) => P.psi[i * N + j] ** 2 / h / h), zb = at((i, j) => (P.phi[i] * P.phi[j]) ** 2 / h / h), mx = Math.max(...za.map((r) => Math.max(...r)), ...zb.map((r) => Math.max(...r))); a.clear(); a.heat(g, g, za, inkColor, mx); b.clear(); b.heat(g, g, zb, inkColor, mx);
      const Ec = P.E - P.EHF; stats(st, [["Exact energy", `${P.E.toFixed(4)} Ha`.replace("-", "−"), "of the electrons, in this one-dimensional model"], ["Hartree–Fock", `${P.EHF.toFixed(4)} Ha`.replace("-", "−"), "always higher"], ["Correlation energy", `${(Ec * HA).toFixed(2)} eV`.replace("-", "−"), "what the average field misses"], ["Electrons in the main orbital", P.occ.toFixed(3), "exactly 2 in Hartree–Fock"]]);
      if (s.lam === 0) verdict(vd, "info", "<b>No repulsion.</b> Both pictures agree: independent electrons are exactly a product."); else if (P.occ > 1.9) verdict(vd, "win", "<b>Weakly correlated.</b> One orbital holds nearly both electrons, so Hartree–Fock is a good start."); else verdict(vd, "lose", "<b>Strongly correlated.</b> No single orbital describes this state. More than one arrangement is needed from the outset."); cut();
    }
    function cut() {
      const i = Math.round((s.x1 - P.x[0]) / (P.x[1] - P.x[0])), h = P.x[1] - P.x[0]; let n = 0; for (let j = 0; j < N; j++) n += P.psi[i * N + j] ** 2; const y = P.x.map((_, j) => P.psi[i * N + j] ** 2 / n / h), z = Array.from(P.phi, (q) => (q * q) / h); c.setRange([-6, 6], [0, Math.max(...y, ...z) * 1.25]); c.clear(); c.vline(s.x1, { color: C.amber, label: "electron 1" }); c.line(P.x, z, { color: C.muted, width: 2, dash: "6 4" }); c.line(P.x, y, { color: C.cyan, width: 3 }); c.legend([{ label: "exact", color: C.cyan }, { label: "Hartree–Fock", color: C.muted, dash: "6 4" }]);
    }
    solve();
  }
  {
    let lm = Math.log10(1836.15); slider(controls(p2), "Mass of each nucleus (electron masses)", 0.5, 5, 0.01, lm, (v) => { lm = v; draw(); }, (v) => (10 ** v < 100 ? (10 ** v).toFixed(1) : (10 ** v).toFixed(0)));
    const [L, R] = cols(p2, [1.1, 1]), a = new Plot(L, { w: 440, h: 380, x: [0.6, 6], y: [0, 6], title: "Vibrations of the H₂ bond", xLabel: "bond length (Bohr radii)", yLabel: "energy (eV)" }), b = new Plot(R, { w: 400, h: 380, x: [3, 1e5], y: [1e-5, 100], xLog: true, yLog: true, title: "Three energy scales", xLabel: "nuclear mass / electron mass", yLabel: "eV" }), st = el("div", "", p2), vd = el("div", "", p2);
    note(p2, "A proton is 1836 times heavier than an electron, so the electrons rearrange long before the nuclei have moved. That lets us solve the electrons with the nuclei held still, and use the energy as a landscape for the nuclei to move in: the curve on the left. The three kinds of motion separate as 1 : √(m/M) : m/M. Make the nuclei as light as electrons and the scales run together: the idea of a molecule with a shape is lost.");
    const M = Array.from({ length: 60 }, (_, i) => 10 ** (0.5 + (4.5 * i) / 59));
    function draw() {
      const m = 10 ** lm, q = morse(m), r = linspace(0.6, 6, 300), V = (x: number) => q.De * (1 - Math.exp(-q.a * (x - 1.4011))) ** 2 * HA; a.clear(); a.line(r, r.map((x) => Math.min(20, V(x))), { color: C.cyan, width: 3 }); const every = Math.max(1, Math.ceil(q.levels.length / 40)); q.levels.forEach((e, i) => { if (i % every) return; const E = e * HA, u = Math.sqrt(e / q.De), x0 = 1.4011 - Math.log(1 + u) / q.a, x1 = u < 1 ? 1.4011 - Math.log(1 - u) / q.a : 6; a.line([x0, Math.min(6, x1)], [E, E], { color: i ? C.pink : C.violet, width: i ? 1.3 : 2.4 }); }); a.hline(q.De * HA, { color: C.muted, label: "bond breaks", anchor: "end" });
      const el0 = 11.4; b.clear(); b.line(M, M.map(() => el0), { color: C.cyan, width: 3 }); b.line(M, M.map((k) => morse(k).w * HA), { color: C.pink, width: 3 }); b.line(M, M.map((k) => morse(k).rot * HA), { color: C.green, width: 3 }); b.vline(m, { color: C.violet }); b.legend([{ label: "electronic", color: C.cyan }, { label: "vibration", color: C.pink }, { label: "rotation", color: C.green }], "tl"); b.vline(1836, { color: C.amber, label: "proton" });
      const n = q.levels.length; stats(st, [["Vibrational quantum", `${(q.w * HA).toFixed(3)} eV`, Math.abs(m - 1836) < 60 ? "measured for H₂: 0.546 eV" : "ħω = a√(2D/μ)"], ["Zero-point energy", n ? `${(q.levels[0] * HA).toFixed(3)} eV` : "no bound state", "motion that never stops"], ["Bound vibrations", String(n), "in this simple Morse model; real H₂ has 15"], ["Rotational quantum", `${(q.rot * HA * 1000).toPrecision(3)} meV`, "ħ²/2μr²"]]);
      const f = (q.w * HA) / el0; if (f < 0.1) verdict(vd, "win", `<b>Safe to separate.</b> A vibration costs ${(100 * f).toFixed(1)}% of an electronic excitation.`); else verdict(vd, "lose", `<b>The separation breaks down.</b> A vibration now costs ${(100 * f).toFixed(0)}% of an electronic excitation, so electrons and nuclei move together.`);
    }
    draw();
  }
  const s = { n: 10, k: 4 }, row = controls(p3); slider(row, "Number of electrons N", 2, 100, 2, s.n, (v) => { s.n = v; draw(); }); slider(row, "Orbitals per electron", 1, 10, 1, s.k, (v) => { s.k = v; draw(); });
  const wp = new Plot(p3, { w: 760, h: 400, x: [2, 100], y: [0, 100], title: "How much must be stored", xLabel: "number of electrons", yLabel: "log₁₀ (how many numbers)" }), st = el("div", "", p3); note(p3, "The exact wavefunction needs a number for every arrangement of all electrons at once, and the count multiplies with each electron added. Walter Kohn called this the exponential wall. The density, by contrast, is a function of one position however many electrons there are. The practical methods trade exactness for growth by a power: Hartree–Fock and density-functional theory about N³ to N⁴, coupled cluster with triples N⁷.");
  function draw() {
    const n = linspace(2, 100, 50), det = (q: number) => 2 * choose(Math.round((s.k * q) / 2) + Math.round(q / 2), Math.round(q / 2)), y = n.map((q) => 3 * q); wp.setRange([2, 100], [0, 120]); wp.clear(); wp.line(n, y, { color: C.pink, width: 3 }); wp.line(n, n.map(det), { color: C.cyan, width: 3 }); wp.line(n, n.map(() => 3), { color: C.green, width: 3 }); wp.hline(80, { color: C.amber, label: "atoms in the visible universe", anchor: "end" }); wp.hline(15, { color: C.muted, label: "a very large computer's memory", anchor: "end" }); wp.vline(s.n, { color: C.violet });
    wp.legend([{ label: "wavefunction, 10 points per direction", color: C.pink }, { label: "arrangements in these orbitals", color: C.cyan }, { label: "density on the same grid", color: C.green }], "tl"); const p = (e: number) => (e < 15 ? sci(10 ** e) : `10${String(Math.round(e)).replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c])}`);
    stats(st, [["Wavefunction on the grid", p(3 * s.n), "numbers: 10 to the power 3N"], ["Arrangements", p(det(s.n)), `ways to fill ${s.k * s.n + s.n} spin orbitals`], ["Density", "1000", "numbers, for any N"], ["Doubling N costs CCSD(T)", "128 ×", "2⁷; density-functional theory about 8 ×"]]);
  }
  draw();
}
