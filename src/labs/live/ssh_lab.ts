// SSH chain: change the hopping pattern of a 1D chain and watch zero-energy edge states appear.
import { C, Plot, bench, cols, controls, el, linspace, slider, tabs, verdict } from "../kit";
import { symEig } from "../qm";

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { v: 0.5, w: 1, N: 20 };
  const rig = bench(p, () => import("../scenes/lattice"), { kind: "ssh" as const, prof: [] as number[], bonds: [s.v, s.w] as [number, number] }, { title: "A chain with strong and weak bonds", line: "Thick rods are strong bonds. The glow is the state nearest zero energy. Make w larger than v." });
  const row = controls(p);
  slider(row, "Intra-cell hopping v", 0, 2, 0.05, s.v, (x) => { s.v = x; draw(); }, (x) => x.toFixed(2));
  slider(row, "Inter-cell hopping w", 0, 2, 0.05, s.w, (x) => { s.w = x; draw(); }, (x) => x.toFixed(2));
  slider(row, "Unit cells", 5, 60, 1, s.N, (x) => { s.N = x; draw(); });
  const [A, B] = cols(p, [1, 1]);
  const bp = new Plot(A, { w: 420, h: 330, x: [-Math.PI, Math.PI], y: [-4, 4], title: " ", xLabel: "k", yLabel: "E" });
  const sp = new Plot(B, { w: 420, h: 330, x: [0, 40], y: [-4, 4], title: "Finite-chain spectrum (amber = zero modes)", xLabel: "eigenstate index", yLabel: "E" });
  const pp = new Plot(p, { w: 760, h: 260, x: [0, 40], y: [0, 1], title: " ", xLabel: "site (cyan = A, pink = B)" });
  const vd = el("div", "", p);
  const k = linspace(-Math.PI, Math.PI, 300);
  function draw() {
    const { v, w, N } = s, n = 2 * N, H = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < N; i++) { H[2 * i][2 * i + 1] = H[2 * i + 1][2 * i] = v; if (i < N - 1) H[2 * i + 1][2 * i + 2] = H[2 * i + 2][2 * i + 1] = w; }
    const { E, V } = symEig(H);
    let i0 = 0;
    E.forEach((e, i) => { if (Math.abs(e) < Math.abs(E[i0])) i0 = i; });
    const band = k.map((q) => Math.hypot(v + w * Math.cos(q), w * Math.sin(q))), lim = Math.max(v + w, 0.2) * 1.15;
    bp.o.title = `Bulk bands: gap = ${(2 * Math.abs(v - w)).toFixed(2)}`;
    bp.setRange([-Math.PI, Math.PI], [-lim, lim]); bp.clear();
    bp.line(k, band, { color: C.cyan, width: 3 }); bp.line(k, band.map((x) => -x), { color: C.pink, width: 3 });
    bp.legend([{ label: "upper band", color: C.cyan }, { label: "lower band", color: C.pink }]);
    const zero = E.map((e) => Math.abs(e) < 0.05 * Math.max(v, w, 1e-3));
    sp.setRange([-1, n], [-lim, lim]); sp.clear();
    E.forEach((e, i) => sp.point(i, e, { size: 4, color: zero[i] ? C.amber : C.violet, stroke: "none" }));
    const prof = V.map((r) => r[i0] ** 2); rig.set({ prof, bonds: [v, w] as [number, number] }); const sites = prof.map((_, i) => i);
    pp.o.title = `|ψ|² of the state closest to E = 0 (E = ${E[i0] >= 0 ? "+" : "−"}${Math.abs(E[i0]).toExponential(2)})`;
    pp.setRange([-0.6, n - 0.4], [0, Math.max(...prof) * 1.1]); pp.clear();
    pp.bars(sites, prof, { colors: sites.map((i) => (i % 2 ? C.pink : C.cyan)), barWidth: 0.9 });
    if (w > v) verdict(vd, "win", "<b>Topological phase (winding number 1).</b> Zero-energy states are pinned to the edges, protected by chiral symmetry. You can't remove them without closing the bulk gap.");
    else verdict(vd, "info", "<b>Trivial phase (winding number 0).</b> No edge states; the lowest-|E| state lives in the bulk.");
  }
  draw();
}
