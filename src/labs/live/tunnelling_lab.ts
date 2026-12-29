// Tunnelling, exact vs WKB: an electron meets a rectangular barrier.
import { C, Plot, bench, controls, el, linspace, note, slider, stats, tabs, toggle } from "../kit";

const HB2M = 0.0380998; // ħ²/2mₑ in eV·nm²

function tExact(E: number, V0: number, a: number) {
  if (E < V0) { const k = Math.sqrt(Math.max(V0 - E, 1e-12) / HB2M); return 1 / (1 + (V0 * V0 * Math.sinh(k * a) ** 2) / (4 * E * (V0 - E))); }
  const kp = Math.sqrt(Math.max(E - V0, 1e-12) / HB2M);
  return 1 / (1 + (V0 * V0 * Math.sin(kp * a) ** 2) / (4 * E * Math.max(E - V0, 1e-12)));
}
type Z = [number, number];
const zmul = (a: Z, b: Z): Z => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const zdiv = (a: Z, b: Z): Z => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const zexp = (re: number, im: number): Z => [Math.exp(re) * Math.cos(im), Math.exp(re) * Math.sin(im)];
/** Solve a small complex linear system by Gaussian elimination with partial pivoting. */
function solve(M: Z[][], b: Z[]): Z[] {
  const n = b.length, A = M.map((r, i) => [...r.map((z) => [...z] as Z), [...b[i]] as Z]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.hypot(...A[r][c]) > Math.hypot(...A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = c + 1; r < n; r++) { const f = zdiv(A[r][c], A[c][c]); for (let k = c; k <= n; k++) { const m = zmul(f, A[c][k]); A[r][k] = [A[r][k][0] - m[0], A[r][k][1] - m[1]]; } }
  }
  const x: Z[] = new Array(n);
  for (let r = n - 1; r >= 0; r--) { let s = A[r][n]; for (let k = r + 1; k < n; k++) { const m = zmul(A[r][k], x[k]); s = [s[0] - m[0], s[1] - m[1]]; } x[r] = zdiv(s, A[r][r]); }
  return x;
}
/** Exact ψ(x) for a wave e^(ikx) arriving from the left at a rectangular barrier on [0, a] (E < V0, so κ is real). */
function barrierWave(E: number, V0: number, a: number, xs: number[]) {
  const k = Math.sqrt(E / HB2M), q = Math.sqrt((V0 - E) / HB2M), ea = Math.exp(q * a), eb = Math.exp(-q * a), eka = zexp(0, k * a);
  const M: Z[][] = [[[1, 0], [-1, 0], [-1, 0], [0, 0]], [[0, -k], [-q, 0], [q, 0], [0, 0]], [[0, 0], [ea, 0], [eb, 0], [-eka[0], -eka[1]]], [[0, 0], [q * ea, 0], [-q * eb, 0], zmul([0, -k], eka)]];
  const [r, A, B, t] = solve(M, [[-1, 0], [0, -k], [0, 0], [0, 0]]);
  const psi = xs.map((x): Z => {
    if (x < 0) { const r1 = zmul(r, zexp(0, -k * x)); return [Math.cos(k * x) + r1[0], Math.sin(k * x) + r1[1]]; }
    if (x <= a) return [A[0] * Math.exp(q * x) + B[0] * Math.exp(-q * x), A[1] * Math.exp(q * x) + B[1] * Math.exp(-q * x)];
    return zmul(t, zexp(0, k * x));
  });
  return { psi, T: t[0] ** 2 + t[1] ** 2 };
}

export function mount(root: HTMLElement) {
  const s = { V0: 4, a: 0.5, ep: 0.5, log: true };
  const rig = bench(root, () => import("../scenes/stm"), { V0: s.V0, a: s.a, E: 2, T: 0, kap: 1 }, { title: "Tunnelling microscope", line: "The vacuum gap is the barrier. Widen it a little and the stream of electrons dries up.", foot: "" });
  const row = controls(root);
  slider(row, "Barrier height V₀ (eV)", 0.5, 10, 0.1, s.V0, (v) => { s.V0 = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Width a (nm)", 0.05, 2, 0.05, s.a, (v) => { s.a = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Electron energy E / V₀", 0.05, 0.95, 0.01, s.ep, (v) => { s.ep = v; draw(); }, (v) => v.toFixed(2));
  const st = el("div", "", root);
  const [t0, t1, t2] = tabs(root, ["Inside the barrier", "Transmission vs energy", "Transmission vs width"], () => draw());
  toggle(controls(t0), "Logarithmic scale for |ψ|²", true, (v) => { s.log = v; draw(); });
  const dp = new Plot(t0, { w: 760, h: 330, x: [-1.2, 1.7], y: [1e-3, 10], yLog: true, title: "The wave meets the barrier (amber)", yLabel: "|ψ|² (log)", margin: { l: 56, r: 16, t: 34, b: 10 } });
  const rp = new Plot(t0, { w: 760, h: 190, x: [-1.2, 1.7], y: [-2.2, 2.2], xLabel: "position (nm)", yLabel: "Re ψ", margin: { l: 56, r: 16, t: 8, b: 46 } });
  note(t0, "On the left the incoming and reflected waves interfere into a standing pattern. Inside the barrier the wavefunction does not oscillate: it decays exponentially, a straight line on the log scale with slope −2κ. What leaks out on the right is a pure travelling wave with constant |ψ|² = T: the transmitted electrons.");
  const ep = new Plot(t1, { w: 760, h: 400, x: [0, 10], y: [1e-10, 1], yLog: true, title: "Transmission probability (log scale)", xLabel: "E (eV)", yLabel: "T" });
  const wp = new Plot(t2, { w: 760, h: 400, x: [0.02, 2], y: [1e-10, 1], yLog: true, title: " ", xLabel: "a (nm)", yLabel: "T" });
  note(root, "For thick or high barriers the exact result and e^(−2κa) differ only by a prefactor of order one, while both change by orders of magnitude: the exponent is what matters. Above the barrier the exact transmission oscillates, reaching 1 when a whole number of half-wavelengths fits across it (transmission resonances). A tunnelling microscope uses the steep width dependence: roughly ×10 per ångström for a 4 eV barrier.");
  const logRange = (vals: number[], pad = 3): [number, number] => { const v = vals.filter((x) => x > 0 && isFinite(x)); return [Math.max(Math.min(...v), 1e-300) / pad, Math.max(...v) * pad]; };
  function draw() {
    const { V0, a } = s, E = s.ep * V0, kap = Math.sqrt((V0 - E) / HB2M), te = tExact(E, V0, a), tw = Math.exp(-2 * kap * a); rig.set({ V0, a, E, T: te, kap }); rig.foot(`T = <b>${te.toExponential(1)}</b>`);
    stats(st, [["Exact transmission", te.toExponential(3), "rectangular barrier"], ["WKB estimate", tw.toExponential(3), "e^(−2κa)"], ["κa", (kap * a).toFixed(2), "WKB is good when κa ≫ 1"], ["Decay length 1/κ", `${(1 / kap).toFixed(3)} nm`, ""]]);
    if (t0.classList.contains("on")) {
      const x = linspace(-1.2, a + 1.2, 1400), { psi } = barrierWave(E, V0, a, x), dens = psi.map((z) => z[0] ** 2 + z[1] ** 2);
      dp.o.yLog = s.log; dp.o.yLabel = s.log ? "|ψ|² (log)" : "|ψ|²";
      const yr: [number, number] = s.log ? [10 ** (Math.log10(Math.max(Math.min(...dens), 1e-12)) - 0.5), 10 ** (Math.log10(Math.max(...dens)) + 0.3)] : [0, Math.max(...dens) * 1.08];
      dp.setRange([x[0], x[x.length - 1]], yr); dp.clear();
      dp.poly([0, a, a, 0], [yr[0], yr[0], yr[1], yr[1]], { fill: "rgba(217,142,43,0.16)" });
      dp.line(x, dens, { color: C.violet, width: 3, fill: s.log ? undefined : "rgba(122,79,176,0.12)" });
      rp.setRange([x[0], x[x.length - 1]], [-2.2, 2.2]); rp.clear();
      rp.poly([0, a, a, 0], [-2.2, -2.2, 2.2, 2.2], { fill: "rgba(217,142,43,0.16)" });
      rp.line(x, psi.map((z) => z[0]), { color: C.cyan, width: 1.3, opacity: 0.85 });
    } else if (t1.classList.contains("on")) {
      const Es = linspace(0.01 * V0, 2.5 * V0, 900), ex = Es.map((e) => tExact(e, V0, a)), lowE = Es.filter((e) => e < V0), wk = lowE.map((e) => Math.exp(-2 * Math.sqrt((V0 - e) / HB2M) * a));
      ep.setRange([Es[0], Es[Es.length - 1]], [Math.max(logRange([...ex, ...wk])[0], 1e-300), 3]); ep.clear();
      ep.vline(V0, { color: C.muted, dash: "2 3" });
      ep.line(Es, ex, { color: C.cyan, width: 3 });
      ep.line(lowE, wk, { color: C.pink, width: 2, dash: "6 4" });
      ep.point(E, te, { size: 5.5, color: C.amber });
      ep.legend([{ label: "exact", color: C.cyan }, { label: "WKB  e^(−2κa)", color: C.pink, dash: "6 4" }]);
    } else {
      const ws = linspace(0.02, 2, 400), ex = ws.map((w) => tExact(E, V0, w)), wk = ws.map((w) => Math.exp(-2 * kap * w));
      wp.o.title = `Transmission at E = ${E.toFixed(2)} eV vs barrier width`;
      wp.setRange([0.02, 2], logRange([...ex, ...wk])); wp.clear();
      wp.line(ws, ex, { color: C.cyan, width: 3 });
      wp.line(ws, wk, { color: C.pink, width: 2, dash: "6 4" });
      wp.vline(a, { color: C.amber, dash: "2 3" });
      wp.legend([{ label: "exact", color: C.cyan }, { label: "WKB", color: C.pink, dash: "6 4" }]);
    }
  }
  draw();
}
