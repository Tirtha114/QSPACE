// H₂ in STO-3G: restricted and unrestricted Hartree–Fock versus full CI, built from Gaussian integrals on the fly.
import { C, Plot, bench, controls, el, linspace, note, slider, stats, tabs } from "../kit";
import { erf } from "../qm";

const HARTREE_EV = 27.211386, AL0 = [0.109818, 0.405771, 2.22766], CO = [0.444635, 0.535328, 0.154329];
/** Boys function F₀(t). */
const boys0 = (t: number) => (t > 1e-10 ? 0.5 * Math.sqrt(Math.PI / t) * erf(Math.sqrt(t)) : 1);

/** Overlap, core Hamiltonian and two-electron integrals (ij|kl) for two STO-3G 1s functions a distance R apart. */
function integrals(R: number, zeta: number) {
  const al = AL0.map((a) => a * zeta * zeta), nrm = al.map((a, i) => ((2 * a) / Math.PI) ** 0.75 * CO[i]), Cn = [0, R];
  const S = [[0, 0], [0, 0]], Hc = [[0, 0], [0, 0]], pref: { p: number[][]; P: number[][]; w: number[][] }[][] = [[], []];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const p: number[][] = [], P: number[][] = [], w: number[][] = [], d2 = (Cn[i] - Cn[j]) ** 2;
    let s = 0, T = 0, V = 0;
    for (let a = 0; a < 3; a++) {
      p.push([]); P.push([]); w.push([]);
      for (let b = 0; b < 3; b++) {
        const pp = al[a] + al[b], q = (al[a] * al[b]) / pp, PP = (al[a] * Cn[i] + al[b] * Cn[j]) / pp, nn = nrm[a] * nrm[b], ov = (Math.PI / pp) ** 1.5 * Math.exp(-q * d2);
        s += nn * ov; T += nn * q * (3 - 2 * q * d2) * ov;
        for (const c of Cn) V += nn * ((-2 * Math.PI) / pp) * Math.exp(-q * d2) * boys0(pp * (PP - c) ** 2);
        p[a].push(pp); P[a].push(PP); w[a].push(nn * Math.exp(-q * d2));
      }
    }
    S[i][j] = s; Hc[i][j] = T + V; pref[i][j] = { p, P, w };
  }
  const eri = (i: number, j: number, k: number, l: number) => {
    const A = pref[i][j], B = pref[k][l];
    let s = 0;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) for (let d = 0; d < 3; d++) {
      const pp = A.p[a][b], qq = B.p[c][d];
      s += ((A.w[a][b] * B.w[c][d] * 2 * Math.PI ** 2.5) / (pp * qq * Math.sqrt(pp + qq))) * boys0(((pp * qq) / (pp + qq)) * (A.P[a][b] - B.P[c][d]) ** 2);
    }
    return s;
  };
  const G: number[] = [];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) G.push(eri(i, j, k, l));
  return { S, Hc, G };
}
const cache = new Map<number, ReturnType<typeof curvesFor>>();
function curvesFor(zeta: number) {
  const Rs = linspace(0.5, 6, 111), th = linspace(0, Math.PI / 2, 181), out = { R: Rs, rhf: [] as number[], uhf: [] as number[], fci: [] as number[], c2: [] as number[], eg: [] as number[], eu: [] as number[], atom: 0 };
  for (const R of Rs) {
    const { S, Hc, G } = integrals(R, zeta), s = S[0][1];
    const g = [1, 1].map((v) => v / Math.sqrt(2 * (1 + s))), u = [1, -1].map((v) => v / Math.sqrt(2 * (1 - s)));
    const h1 = (x: number[], y: number[]) => x[0] * (Hc[0][0] * y[0] + Hc[0][1] * y[1]) + x[1] * (Hc[1][0] * y[0] + Hc[1][1] * y[1]);
    const g2 = (x: number[], y: number[], z: number[], w: number[]) => { let r = 0, q = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (let l = 0; l < 2; l++) r += x[i] * y[j] * z[k] * w[l] * G[q++]; return r; };
    const vnn = 1 / R, Jgg = g2(g, g, g, g), Juu = g2(u, u, u, u), Jgu = g2(g, g, u, u), Kgu = g2(g, u, u, g);
    const erhf = 2 * h1(g, g) + Jgg + vnn, e2 = 2 * h1(u, u) + Juu + vnn;
    // 2×2 CI between σg² and σu²: lowest eigenvalue and the σu² weight of its eigenvector
    const mid = (erhf + e2) / 2, rad = Math.sqrt(((erhf - e2) / 2) ** 2 + Kgu * Kgu), w0 = mid - rad, vy = w0 - erhf, c2 = Kgu === 0 && vy === 0 ? 0 : vy * vy / (Kgu * Kgu + vy * vy);
    // UHF: α orbital cos θ g + sin θ u, β orbital cos θ g − sin θ u
    let best = erhf;
    for (const t of th) { const x = g.map((v, i) => Math.cos(t) * v + Math.sin(t) * u[i]), y = g.map((v, i) => Math.cos(t) * v - Math.sin(t) * u[i]); best = Math.min(best, h1(x, x) + h1(y, y) + g2(x, x, y, y) + vnn); }
    out.rhf.push(erhf); out.fci.push(w0); out.uhf.push(best); out.c2.push(c2); out.eg.push(h1(g, g) + Jgg); out.eu.push(h1(u, u) + 2 * Jgu - Kgu);
  }
  // isolated hydrogen atom in the same basis: one-centre core energy, removing the far nucleus' −1/R pull
  out.atom = integrals(1e3, zeta).Hc[0][0] + 1 / 1e3;
  return out;
}
const curves = (zeta: number) => { if (!cache.has(zeta)) cache.set(zeta, curvesFor(zeta)); return cache.get(zeta)!; };

export function mount(root: HTMLElement) {
  const s = { zeta: 1.24, Rm: 1.4 };
  const rig = bench(root, () => import("../scenes/molecule"), { kind: "pair" as const, R: s.Rm, zeta: s.zeta }, { title: "The two orbitals of H₂", line: "Both electrons start in the bonding orbital. Stretch the bond and the other gets mixed in." });
  const row = controls(root);
  slider(row, "Slater exponent ζ of the 1s orbital", 1, 1.5, 0.01, s.zeta, (v) => { s.zeta = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Bond length R for the readouts (bohr)", 0.6, 6, 0.05, s.Rm, (v) => { s.Rm = v; draw(); }, (v) => v.toFixed(2));
  const [t1, t2] = tabs(root, ["Potential energy curves", "Orbitals and configurations"], () => draw());
  const ep = new Plot(t1, { w: 760, h: 440, x: [0.5, 6], y: [-1.2, -0.5], title: "H₂ potential energy curves, STO-3G", xLabel: "R (bohr)", yLabel: "energy (hartree)" });
  const cp = new Plot(t2, { w: 760, h: 260, x: [0.5, 6], y: [0, 0.55], title: "Static correlation grows as the bond stretches", yLabel: "CI weight", margin: { l: 56, r: 16, t: 34, b: 10 } });
  const op = new Plot(t2, { w: 760, h: 220, x: [0.5, 6], y: [-1, 1], xLabel: "R (bohr)", yLabel: "orbital energy (Ha)", margin: { l: 56, r: 16, t: 8, b: 46 } });
  const st = el("div", "", root);
  note(root, "Every number here comes from Gaussian integrals evaluated on the fly (overlap, kinetic, nuclear attraction and two-electron repulsion via the Boys function). Restricted Hartree–Fock keeps both electrons in σ_g, which is half ionic at all distances, so it climbs far above two separated atoms. Mixing in σ_u² (full CI in this minimal basis) or letting the spins break symmetry (UHF, beyond the Coulson–Fischer point near 2.3 bohr) fixes dissociation. A minimal basis still misses much of the binding: compare the Morse curve.");
  function draw() {
    rig.set({ R: s.Rm, zeta: s.zeta });
    const d = curves(s.zeta), R = d.R, morse = R.map((r) => -1 + 0.1745 * ((1 - Math.exp(-1.03 * (r - 1.401))) ** 2 - 1));
    if (t1.classList.contains("on")) {
      ep.clear();
      ep.hline(2 * d.atom, { color: C.violet, dash: "2 3", label: "2 H atoms (this basis)", anchor: "end" });
      ep.vline(s.Rm, { color: C.muted, width: 1, dash: "" });
      ep.line(R, morse, { color: C.muted, width: 1.5, dash: "2 3" });
      ep.line(R, d.rhf, { color: C.pink, width: 3 });
      ep.line(R, d.uhf, { color: C.amber, width: 2.5, dash: "6 4" });
      ep.line(R, d.fci, { color: C.cyan, width: 3 });
      ep.legend([{ label: "RHF", color: C.pink }, { label: "UHF", color: C.amber, dash: "6 4" }, { label: "full CI (this basis)", color: C.cyan }, { label: "Morse fit to experiment", color: C.muted, dash: "2 3" }]);
    } else {
      cp.clear();
      cp.hline(0.5, { color: C.muted, dash: "2 3" });
      cp.line(R, d.c2, { color: C.violet, width: 3 });
      cp.legend([{ label: "weight of σ_u² in the CI ground state", color: C.violet }], "tl");
      const all = [...d.eg, ...d.eu];
      op.setRange([0.5, 6], [Math.min(...all) - 0.05, Math.max(...all) + 0.05]); op.clear();
      op.line(R, d.eg, { color: C.cyan, width: 2 }); op.line(R, d.eu, { color: C.pink, width: 2 });
      op.legend([{ label: "ε(σ_g), RHF", color: C.cyan }, { label: "ε(σ_u), RHF", color: C.pink }]);
    }
    let k = 0, im = 0;
    R.forEach((r, i) => { if (Math.abs(r - s.Rm) < Math.abs(R[k] - s.Rm)) k = i; if (d.fci[i] < d.fci[im]) im = i; });
    stats(st, [["E(RHF) at R", `${d.rhf[k].toFixed(4)} Ha`, "−1.1167 at 1.4 bohr, ζ = 1.24"], ["E(full CI) at R", `${d.fci[k].toFixed(4)} Ha`, `correlation ${(1000 * (d.fci[k] - d.rhf[k])).toFixed(1)} mHa`], ["CI equilibrium", `${R[im].toFixed(2)} bohr`, `D_e = ${(HARTREE_EV * (2 * d.atom - d.fci[im])).toFixed(2)} eV (exp. 4.75)`], ["RHF error at 6 bohr", `${(HARTREE_EV * (d.rhf[110] - d.fci[110])).toFixed(2)} eV`, "ionic H⁻H⁺ contamination"]]);
  }
  draw();
}
