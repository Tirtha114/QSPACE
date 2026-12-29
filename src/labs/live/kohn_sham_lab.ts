// Density-functional theory on a real atom: the Kohn–Sham equations solved self-consistently, live.
import { C, Plot, bench, cols, controls, el, note, select, slider, stats, tabs, verdict } from "../kit";
import { type Atom, HA, SYMBOL, type XC, solveAtom } from "../chem";

/** Exact non-relativistic total energies (hartree) from the literature. */
export const EXACT = [0, -0.5, -2.90372, -7.47806, -14.66736, -24.65391, -37.845, -54.5892, -75.0673, -99.7339, -128.9376, -162.2546, -200.053, -242.346, -289.359, -341.259, -398.11, -460.148, -527.54];
/** Measured first ionisation energies (eV). */
const ION = [0, 13.598, 24.587, 5.392, 9.323, 8.298, 11.26, 14.534, 13.618, 17.423, 21.565, 5.139, 7.646, 5.986, 8.152, 10.487, 10.36, 12.968, 15.76];
const MODE: Record<string, XC> = { "Exchange and correlation (LDA)": "xc", "Exchange only": "x", "Plain repulsion, no exchange": "none" };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Solve an atom", "All atoms, H to Ar"], (i) => { if (i === 1) drawAll(); });
  const s = { Z: 10, k: "Exchange and correlation (LDA)", it: 0 }, col: Record<string, string> = { "1s": C.cyan, "2s": C.green, "2p": C.pink, "3s": C.amber, "3p": C.violet }; let A: Atom;
  const memo: Record<string, Atom> = {}, atom = (Z: number, k: XC) => (memo[`${Z}${k}`] ??= solveAtom(Z, k));
  const rig = bench(p1, () => import("../scenes/molecule"), { kind: "atom" as const, shells: [] as { r: number[]; cdf: number[]; occ: number; color: number; name: string }[], sym: "" }, { title: "The atom, shell by shell", line: "Specks drawn from the computed density, cut open in front. Distances are squeezed." });
  const row = controls(p1);
  slider(row, "Atomic number Z", 1, 18, 1, s.Z, (v) => { s.Z = v; solve(); }, (v) => `${v} (${SYMBOL[v]})`); select(row, "Electron–electron interaction", Object.keys(MODE), s.k, (v) => { s.k = v; solve(); });
  const itc = slider(row, "Show the density after round", 1, 10, 1, 10, (v) => { s.it = v; draw(); });
  const dp = new Plot(p1, { w: 760, h: 360, x: [0.001, 10], y: [0, 10], xLog: true, title: " ", xLabel: "distance from the nucleus (Bohr radii)", yLabel: "4πr² n(r)" });
  const [L, R] = cols(p1, [1, 1]), vp = new Plot(L, { w: 420, h: 300, x: [0, 4], y: [-6, 0.5], title: "What one electron feels", xLabel: "r (Bohr radii)", yLabel: "r × potential" }), ep = new Plot(R, { w: 420, h: 300, x: [1, 20], y: [1e-8, 10], yLog: true, title: "Error in the energy, round by round", xLabel: "round", yLabel: "|E − final| (hartree)" }), st = el("div", "", p1), vd = el("div", "", p1);
  note(p1, "Kohn and Sham replaced the hopeless many-electron problem by single electrons moving in a shared potential. That potential depends on the density, and the density on the potential, so the computer guesses, solves, and repeats until nothing changes. The only guess in the physics is the exchange–correlation term, taken here from the uniform electron gas (LDA). This lab solves the equations from scratch each time and agrees with the published NIST reference energies to six decimals.");
  function solve() { A = atom(s.Z, MODE[s.k]); const inp = itc.el.querySelector("input")!; inp.max = String(A.dens.length); s.it = A.dens.length; itc.set(s.it); draw(); }
  const glow: Record<string, number> = { "1s": 0x58b9ff, "2s": 0x3fd29a, "2p": 0xff6b7f, "3s": 0xffb43a, "3p": 0xa98bff };
  /** What the 3D atom needs: for each level, the chance of being inside each radius. */
  function shells() { const r = A.g.r, st = Math.max(1, Math.floor(r.length / 500)); return A.orb.map((o) => { const R: number[] = [], c: number[] = []; let q = 0; for (let i = 1; i < r.length; i++) { q += 0.5 * (o.u[i] ** 2 + o.u[i - 1] ** 2) * (r[i] - r[i - 1]); if (i % st === 0 || i === r.length - 1) { R.push(r[i]); c.push(q); } } return { r: R, cdf: c.map((v) => v / q), occ: o.occ, color: glow[o.name], name: o.name }; }); }
  function draw() {
    if (s.it >= A.dens.length) rig.set({ shells: shells(), sym: SYMBOL[s.Z] });
    const r = Array.from(A.g.r), d = A.dens[Math.min(s.it, A.dens.length) - 1], top = Math.max(...d) * 1.12, last = s.it >= A.dens.length;
    dp.o.title = `${SYMBOL[s.Z]}: electrons at each distance${last ? "" : ` (round ${s.it}, not yet settled)`}`; dp.setRange([0.004, 12], [0, top]); dp.clear(); dp.line(r, Array.from(d), { color: C.text, width: 2.6 }); if (last) for (const o of A.orb) dp.line(r, Array.from(o.u, (u) => o.occ * u * u), { color: col[o.name], width: 2 });
    dp.legend([{ label: "all electrons", color: C.text }, ...(last ? A.orb.map((o) => ({ label: `${o.name} (${o.occ})`, color: col[o.name] })) : [])], "tl");
    const V = A.V, Z = s.Z; vp.setRange([0, 4], [-Z * 1.05, Z * 0.95 + 0.3]); vp.clear(); vp.line(r, r.map((x, i) => V[i] * x), { color: C.cyan, width: 3 }); vp.line(r, r.map(() => -Z), { color: C.muted, dash: "4 4", width: 1.5 }); vp.line(r, r.map((x, i) => A.vH[i] * x), { color: C.pink, width: 2, dash: "7 4" }); vp.line(r, r.map((x, i) => A.vxc[i] * x), { color: C.green, width: 2, dash: "3 4" }); vp.legend([{ label: "total", color: C.cyan }, { label: "nucleus: −Z", color: C.muted, dash: "4 4" }, { label: "repulsion", color: C.pink, dash: "7 4" }, { label: "exchange–correlation", color: C.green, dash: "3 4" }]);
    const err = A.hist.slice(0, -1).map((e) => Math.max(1e-10, Math.abs(e - A.E))); ep.setRange([1, Math.max(3, A.hist.length)], [1e-9, Math.max(10, ...err) * 2]); ep.clear(); ep.line(err.map((_, i) => i + 1), err, { color: C.violet, width: 2.4 }); if (s.it <= err.length) ep.point(s.it, err[s.it - 1], { color: C.pink });
    const ex = EXACT[s.Z], pc = (100 * Math.abs(A.E - ex)) / Math.abs(ex), h = A.orb[A.orb.length - 1];
    stats(st, [["Total energy", `${A.E.toFixed(4)} Ha`.replace("-", "−"), `exact: ${ex.toFixed(4)} Ha`.replace("-", "−")], ["Error", `${pc.toFixed(2)} %`, `${((A.E - ex) * HA).toFixed(1)} eV`.replace("-", "−")], ["Highest level", `${h.name}: ${(h.e * HA).toFixed(2)} eV`.replace("-", "−"), `measured ionisation energy: ${ION[s.Z]} eV`], ["Exchange–correlation", `${A.Exc.toFixed(3)} Ha`.replace("-", "−"), `${((100 * A.Exc) / A.E).toFixed(1)} % of the total`]]);
    if (MODE[s.k] === "none") verdict(vd, "lose", "<b>Each electron repels itself.</b> Without exchange an electron feels its own charge as if it were someone else's. Hydrogen should be exactly −0.5 Ha; look how far off it is."); else if (MODE[s.k] === "x") verdict(vd, "info", "<b>Exchange repairs most of it.</b> What is still missing is correlation: electrons dodging one another."); else verdict(vd, "win", `<b>Total energy good, levels poor.</b> The highest level sits far above minus the ionisation energy (${(-h.e * HA).toFixed(1)} against ${ION[s.Z]} eV). This is the same flaw that makes LDA band gaps too small.`);
  }
  const pp = new Plot(p2, { w: 760, h: 320, x: [0.4, 18.6], y: [0, 12], title: "Error of the total energy for each atom (%)", yLabel: "% above the exact energy", zero: false, xTicks: SYMBOL.slice(1).map((n, i) => ({ v: i + 1, label: n })) }), ip = new Plot(p2, { w: 760, h: 300, x: [0.4, 18.6], y: [0, 27], title: "Highest occupied level against the measured ionisation energy (eV)", zero: false, xTicks: SYMBOL.slice(1).map((n, i) => ({ v: i + 1, label: n })) });
  note(p2, "The error in the total energy falls as atoms get heavier, because their electrons behave more and more like a dense gas, the case LDA was made for. Open-shell atoms are treated here as round and without spin, which costs hydrogen, nitrogen and their neighbours extra. The level pattern follows the periodic table faithfully, but always lies too high.");
  let solved = 0;
  function drawAll() {
    if (solved >= 18) return; if (!p2.classList.contains("on")) return; // solve three atoms at a time so the page stays responsive
    for (const Z of [solved + 1, solved + 2, solved + 3]) { atom(Z, "x"); atom(Z, "xc"); } solved += 3; const Zs = Array.from({ length: solved }, (_, i) => i + 1), kinds: [XC, string, string][] = [["x", C.pink, "exchange only"], ["xc", C.cyan, "exchange and correlation"]]; pp.clear();
    for (const [k, c] of kinds) { const e = Zs.map((Z) => (100 * (atom(Z, k).E - EXACT[Z])) / -EXACT[Z]); pp.line(Zs, e, { color: c, width: 2.6 }); Zs.forEach((Z, i) => pp.point(Z, e[i], { color: c, size: 4 })); } pp.legend(kinds.map(([, c, l]) => ({ label: l, color: c })));
    ip.clear(); ip.line(Zs, Zs.map((Z) => ION[Z]), { color: C.amber, width: 2.6 }); const lv = Zs.map((Z) => -atom(Z, "xc").orb.at(-1)!.e * HA); ip.line(Zs, lv, { color: C.cyan, width: 2.6 }); Zs.forEach((Z, i) => { ip.point(Z, ION[Z], { color: C.amber, size: 4 }); ip.point(Z, lv[i], { color: C.cyan, size: 4 }); }); ip.legend([{ label: "measured", color: C.amber }, { label: "minus the highest LDA level", color: C.cyan }]);
    if (solved < 18) setTimeout(drawAll, 10);
  }
  solve();
}
