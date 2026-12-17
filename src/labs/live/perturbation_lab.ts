// Perturbation theory vs exact: the oscillator with an extra λx⁴ — watch the series work, then fail.
import { C, Plot, cols, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";
import { hermiteFunctions, symEig, symEigvals } from "../qm";

/** x⁴ in the first n oscillator states (x = (a + a†)/√2), computed as the 4th power of the truncated n × n matrix. */
function x4Matrix(n: number) {
  const X = (i: number, j: number) => (j === i + 1 ? Math.sqrt((i + 1) / 2) : j === i - 1 ? Math.sqrt(i / 2) : 0);
  const X2 = Array.from({ length: n }, () => new Float64Array(n)), X4 = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (const k of [i - 1, i + 1]) if (k >= 0 && k < n) for (const j of [k - 1, k + 1]) if (j >= 0 && j < n) X2[i][j] += X(i, k) * X(k, j);
  for (let i = 0; i < n; i++) for (let k = Math.max(0, i - 2); k <= Math.min(n - 1, i + 2); k++) if (X2[i][k]) for (let j = Math.max(0, k - 2); j <= Math.min(n - 1, k + 2); j++) X4[i][j] += X2[i][k] * X2[k][j];
  return X4;
}
const BIG = x4Matrix(90), X4 = BIG.slice(0, 70).map((r) => r.slice(0, 70));
const rsCache: Record<number, number[]> = {};
/** Rayleigh–Schrödinger coefficients E⁽ᵏ⁾ of H = p²/2 + x²/2 + λx⁴ for one level, to order K (exact recursion). */
function rsSeries(level: number, K = 24, M = 220) {
  if (rsCache[level]) return rsCache[level];
  const V = x4Matrix(M + 8).slice(0, M).map((r) => r.slice(0, M));
  const mv = (v: Float64Array) => { const o = new Float64Array(M); for (let i = 0; i < M; i++) { let s = 0; for (let j = Math.max(0, i - 4); j <= Math.min(M - 1, i + 4); j++) s += V[i][j] * v[j]; o[i] = s; } return o; };
  const psi = [new Float64Array(M)];
  psi[0][level] = 1;
  const E = [level + 0.5];
  for (let k = 1; k <= K; k++) {
    const Vp = mv(psi[k - 1]);
    E.push(Vp[level]);
    const nxt = new Float64Array(M);
    for (let i = 0; i < M; i++) {
      if (i === level) continue;
      let r = Vp[i];
      for (let j = 1; j <= k; j++) r -= E[j] * psi[k - j][i];
      nxt[i] = r / (level - i);
    }
    psi.push(nxt);
  }
  return (rsCache[level] = E);
}
const COL = [C.cyan, C.violet, C.pink, C.amber];
const g4 = (v: number) => `${v >= 0 ? "+" : "−"}${String(Number(Math.abs(v).toPrecision(4)))}`;

export function mount(root: HTMLElement) {
  const s = { lmax: 0.3, n: 0 };
  const row = controls(root);
  slider(row, "Largest λ shown", 0.02, 1, 0.01, s.lmax, (v) => { s.lmax = v; draw(); }, (v) => v.toFixed(2));
  seg(row, "Level n", [0, 1, 2, 3], s.n, (v) => { s.n = v; draw(); });
  const st = el("div", "", root);
  const [t1, t2, t3] = tabs(root, ["Energy vs λ", "The levels in the well", "The series to high order"], () => draw());
  const ep = new Plot(t1, { w: 760, h: 400, x: [0, 1], y: [0, 1], title: " ", xLabel: "λ", yLabel: "E / ħω" });
  const wp = new Plot(t2, { w: 760, h: 470, x: [-4.5, 4.5], y: [0, 4], title: " ", xLabel: "x", yLabel: "energy (ħω)" });
  const [L3, R3] = cols(t3, [1, 1]);
  const bp = new Plot(L3, { w: 420, h: 380, x: [0.4, 24.6], y: [1e-3, 10], yLog: true, title: "Size of each term |E⁽ᵏ⁾| λᵏ (blue +, pink −)", xLabel: "order k", yLabel: "|term|" });
  const sp = new Plot(R3, { w: 420, h: 380, x: [-0.5, 24.5], y: [0, 1], title: "Partial sums of the series", xLabel: "terms kept", yLabel: "energy" });
  const st3 = el("div", "", t3), vd3 = el("div", "", t3);
  note(root, "The exact energies come from diagonalising the Hamiltonian in 70 oscillator states. For the ground state the series begins ½ + ¾λ − (21/8)λ² + (333/16)λ³ − …, alternating with rapidly growing coefficients. Second order beats first for small λ and makes things worse once λ is no longer small. Higher levels fail sooner, because ⟨x⁴⟩ grows like n².");
  const H = (l: number) => X4.map((r, i) => r.map((v, j) => l * v + (i === j ? i + 0.5 : 0)));
  function draw() {
    const n = s.n, lm = s.lmax, lams = linspace(0, lm, 60);
    const exact = lams.map((l) => symEigvals(H(l), n + 1)[n]);
    const e1 = 0.75 * (2 * n * n + 2 * n + 1);
    let e2 = 0;
    for (let m = 0; m < 90; m++) if (m !== n) e2 += BIG[m][n] ** 2 / (n - m);
    const first = lams.map((l) => n + 0.5 + e1 * l), second = lams.map((l, i) => first[i] + e2 * l * l), ex = exact[exact.length - 1];
    const err1 = Math.abs(first[59] - ex) / ex, err2 = Math.abs(second[59] - ex) / ex;
    stats(st, [["First-order coefficient", `+${e1.toFixed(4)}`, "⟨n|x⁴|n⟩"], ["Second-order coefficient", `${e2 >= 0 ? "+" : "−"}${Math.abs(e2).toFixed(4)}`, "Σ |⟨m|x⁴|n⟩|²/(n−m)"], [`Error at λ = ${lm.toFixed(2)}`, `${(100 * err1).toFixed(1)}% / ${(100 * err2).toFixed(1)}%`, "first / second order"], ["Exact energy", ex.toFixed(4), "units of ħω"]]);
    if (t1.classList.contains("on")) {
      const all = [...exact, ...first, ...second];
      ep.o.title = `Energy of level n = ${n} for H = p²/2 + x²/2 + λx⁴`;
      ep.setRange([0, lm], [Math.min(...all) - 0.05, Math.max(...all) + 0.05]); ep.clear();
      ep.line(lams, exact, { color: C.cyan, width: 3 });
      ep.line(lams, first, { color: C.amber, width: 2, dash: "6 4" });
      ep.line(lams, second, { color: C.pink, width: 2, dash: "2 3" });
      ep.legend([{ label: "exact (diagonalisation)", color: C.cyan }, { label: "first order", color: C.amber, dash: "6 4" }, { label: "second order", color: C.pink, dash: "2 3" }], "tl");
    } else if (t2.classList.contains("on")) {
      const { E: w, V: U } = symEig(H(lm)), x = linspace(-4.5, 4.5, 500), Hf = hermiteFunctions(69, x);
      wp.o.title = `Exact levels at λ = ${lm.toFixed(2)} (short bars on the right: first order)`;
      wp.setRange([-4.5, 4.5], [0, Math.max(w[3] + 1.5, 4)]); wp.clear();
      wp.line(x, x.map((v) => 0.5 * v * v), { color: C.muted, width: 1.5, dash: "2 3" });
      wp.line(x, x.map((v) => 0.5 * v * v + lm * v ** 4), { color: C.text, width: 2.5, fill: "rgba(138,143,152,0.08)" });
      for (let k = 0; k < 4; k++) {
        const psi = x.map((_, q) => { let sum = 0; for (let m = 0; m < 70; m++) sum += U[m][k] * Hf[m][q]; return sum; });
        let im = 0;
        psi.forEach((v, q) => { if (Math.abs(v) > Math.abs(psi[im])) im = q; });
        const sg = Math.sign(psi[im]) || 1;
        wp.line(x, psi.map((v) => w[k] + 0.55 * sg * v), { color: COL[k], width: k === n ? 2.6 : 1.6 });
        wp.line([-4.4, 4.4], [w[k], w[k]], { color: COL[k], width: 1, dash: "2 3" });
        const e1k = 0.75 * (2 * k * k + 2 * k + 1);
        wp.line([3.2, 4.4], [k + 0.5 + e1k * lm, k + 0.5 + e1k * lm], { color: COL[k], width: 3, opacity: 0.45 });
      }
      wp.legend([{ label: "x²/2 alone", color: C.muted, dash: "2 3" }, { label: "x²/2 + λx⁴", color: C.text }, ...w.slice(0, 4).map((e, k) => ({ label: `n = ${k}: ${e.toFixed(3)}`, color: COL[k] }))]);
    } else {
      const E = rsSeries(n), ks = E.map((_, k) => k), terms = E.map((e, k) => Math.abs(e) * lm ** k);
      let partial = 0;
      const part = E.map((e, k) => (partial += e * lm ** k));
      let kmin = 1;
      for (let k = 2; k < terms.length; k++) if (terms[k] < terms[kmin]) kmin = k;
      const tl = terms.slice(1).filter((v) => v > 0);
      bp.setRange([0.4, 24.6], [Math.min(...tl) / 3, Math.max(...tl) * 3]); bp.clear();
      bp.bars(ks.slice(1), terms.slice(1), { colors: E.slice(1).map((e) => (e > 0 ? C.cyan : C.pink)) });
      bp.point(kmin, terms[kmin], { size: 7, color: C.amber, stroke: C.text });
      const spread = Math.abs(ex) * 0.6 + 0.3;
      sp.setRange([-0.5, 24.5], [ex - spread, ex + spread]); sp.clear();
      sp.hline(ex, { color: C.cyan, width: 2, label: "exact" });
      sp.vline(kmin, { color: C.amber, dash: "2 3" });
      sp.line(ks, part, { color: C.violet, width: 2.5 });
      ks.forEach((k) => sp.point(k, part[k], { size: 3, color: C.violet, stroke: "none" }));
      stats(st3, [["Coefficients", `${E.slice(1, 5).map(g4).join(", ")}, …`, "E⁽¹⁾, E⁽²⁾, E⁽³⁾, E⁽⁴⁾"], ["Smallest term", `order ${kmin}`, "the best place to stop"], ["Best possible error", terms[kmin].toExponential(1), "the series cannot do better"]]);
      verdict(vd3, "lose", "<b>An asymptotic series.</b> The coefficients grow like k! (Bender and Wu, 1969), so for any λ > 0 the terms first shrink and then explode. Stopping at the smallest term (amber) gives the best answer the series can offer. The cause is physical: for λ < 0 the well is unbounded below and the particle can tunnel out, so the energy is not analytic at λ = 0.");
    }
  }
  draw();
}
