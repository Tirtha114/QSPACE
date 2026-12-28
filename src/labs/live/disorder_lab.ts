// Disorder: Anderson localisation on a random chain, and vacancies with atomic diffusion.
import { C, Plot, button, controls, el, linspace, note, rng, select, slider, stats, tabs, toggle, verdict } from "../kit";
import { KB, sci, tridiagState } from "../solid";

/** Random site energies, uniform in [−W/2, W/2]. */
export function sites(N: number, W: number, seed: number) { const r = rng(seed); return Float64Array.from({ length: N }, () => W * (r() - 0.5)); }
/** Localisation length (in sites) at energy E for hopping 1, from the growth rate of the transfer recursion. */
export function locLength(E: number, W: number, seed = 7, N = 200000) {
  const r = rng(seed); let a = 0.3, b = 0.7, s = 0;
  for (let i = 0; i < N; i++) { const c = (W * (r() - 0.5) - E) * b - a; a = b; b = c; if (i % 16 === 15) { const n = Math.hypot(a, b); s += Math.log(n); a /= n; b /= n; } }
  return N / s;
}
// vacancy energy (eV), D₀ (cm²/s) and activation energy Q (eV) for self-diffusion, melting point (K)
const DIFF: Record<string, [number, number, number, number]> = { Copper: [1.28, 0.2, 2.04, 1358], Silver: [1.11, 0.4, 1.91, 1235], Aluminium: [0.67, 1.71, 1.47, 933] };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Waves trapped by disorder", "Vacancies on the move"]);
  const N = 400;
  {
    const s = { W: 1.5, j: 200, seed: 1, log: false }, row = controls(p1);
    slider(row, "Disorder strength W/t", 0, 6, 0.05, s.W, (v) => { s.W = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Which state (1 = lowest energy)", 1, N, 1, s.j, (v) => { s.j = v; draw(); });
    toggle(row, "Logarithmic scale", s.log, (v) => { s.log = v; draw(); });
    button(row, "New random chain", () => { s.seed++; draw(); });
    const vp = new Plot(p1, { w: 760, h: 170, x: [0, N], y: [-3, 3], title: "Random site energies", yLabel: "ε/t" }), wp = new Plot(p1, { w: 760, h: 300, x: [0, N], y: [0, 1], title: " ", xLabel: "site", yLabel: "|ψ|²" });
    const st = el("div", "", p1), vd = el("div", "", p1);
    note(p1, "An electron hops along 400 atoms whose energies are random. In one dimension any disorder, however weak, traps every state in the end: waves scattered back from many sites interfere and cancel everywhere except in one patch. On the logarithmic scale the trapped state falls off along straight lines, the sign of an exponential. If the patch would be longer than the chain, the state still looks spread out.");
    function draw() {
      const d = sites(N, s.W, s.seed), e = new Float64Array(N - 1).fill(-1), { E, u } = tridiagState(d, e, s.j - 1), p = Array.from(u, (v) => v * v), x = p.map((_, i) => i + 0.5);
      vp.setRange([0, N], [-Math.max(0.6, s.W * 0.55), Math.max(0.6, s.W * 0.55)]); vp.clear(); vp.line(x, Array.from(d), { color: C.muted, width: 1 });
      wp.o.yLog = s.log; wp.o.title = `State ${s.j} of ${N}, energy E = ${E.toFixed(3)} t`; wp.setRange([0, N], s.log ? [1e-16, 1] : [0, Math.max(...p) * 1.1]); wp.clear(); wp.line(x, s.log ? p.map((v) => Math.max(v, 1e-18)) : p, { color: C.cyan, width: 2, fill: s.log ? undefined : "rgba(31,111,168,.14)" });
      const pr = 1 / p.reduce((a, b) => a + b * b, 0), weak = (24 * (4 - E * E)) / s.W ** 2, xi = s.W > 0.05 ? locLength(E, s.W) : Infinity, show = (v: number) => (v > 1e4 || v <= 0 ? "beyond 10⁴" : v.toFixed(v < 10 ? 1 : 0));
      if (s.log && isFinite(xi) && xi < 200) { const c = p.indexOf(Math.max(...p)) + 0.5; wp.line(x, x.map((v) => Math.max(1e-18, Math.max(...p) * Math.exp((-2 * Math.abs(v - c)) / xi))), { color: C.amber, dash: "6 4", width: 1.6 }); }
      stats(st, [["Localisation length ξ", isFinite(xi) ? `${show(xi)} sites` : "no limit", "from a chain of 200 000 sites"], ["Weak-disorder theory", s.W > 0.05 && Math.abs(E) < 2 ? `${show(weak)} sites` : "—", "24(4t² − E²)/W²"], ["Sites the state really uses", pr.toFixed(0), `out of ${N}`]]);
      if (s.W < 0.05) verdict(vd, "info", "<b>Perfect chain.</b> The wave runs from end to end: a Bloch state."); else if (xi < N / 4) verdict(vd, "lose", "<b>Trapped.</b> The electron sits in one patch, so at zero temperature this chain is an insulator."); else verdict(vd, "info", "<b>Trapped, but not yet visible.</b> The patch is about as long as the chain or longer.");
    }
    draw();
  }
  const s = { m: "Copper", T: 1000 }, row = controls(p2);
  select(row, "Metal", Object.keys(DIFF), s.m, (v) => { s.m = v; draw(); });
  slider(row, "Temperature (K)", 250, 1350, 5, s.T, (v) => { s.T = v; draw(); });
  const ap = new Plot(p2, { w: 760, h: 380, x: [0.7, 4], y: [1e-26, 1], yLog: true, title: "Both follow exp(−energy/k_BT): straight lines against 1/T", xLabel: "1000 / T (1/K)" }), st = el("div", "", p2);
  note(p2, "Missing atoms cost energy, but they add so much randomness that some always exist. An atom can only move into an empty neighbour, so diffusion needs a vacancy to be there and then a push to jump: its activation energy Q is the sum of the two. A few hundred degrees change the speed by many powers of ten, which is why metals are heated to be worked.");
  function draw() {
    const [Ev, D0, Q, Tm] = DIFF[s.m], T = Math.min(s.T, Tm), x = linspace(1000 / Tm, 4, 200), k = 1000 / T, vac = Math.exp(-Ev / (KB * T)), D = D0 * Math.exp(-Q / (KB * T));
    ap.clear(); ap.line(x, x.map((v) => Math.exp((-Ev * v) / (1000 * KB))), { color: C.cyan, width: 3 }); ap.line(x, x.map((v) => D0 * Math.exp((-Q * v) / (1000 * KB))), { color: C.pink, width: 3 }); ap.vline(1000 / Tm, { color: C.amber, label: "melts" }); ap.vline(k, { color: C.violet });
    ap.point(k, vac, { color: C.cyan }); ap.point(k, D, { color: C.pink }); ap.legend([{ label: "vacant fraction n/N", color: C.cyan }, { label: "diffusion constant D (cm²/s)", color: C.pink }]);
    const far = Math.sqrt(2 * D * 3600), len = far > 1e-1 ? `${(far * 10).toFixed(1)} mm` : far > 1e-5 ? `${(far * 1e4).toPrecision(2)} μm` : far > 1e-8 ? `${(far * 1e7).toPrecision(2)} nm` : "less than an atom";
    stats(st, [["One empty site in every", 1 / vac > 1e6 ? sci(1 / vac) : Math.round(1 / vac).toLocaleString("en"), `at ${T.toFixed(0)} K${s.T > Tm ? " (melting point)" : ""}`], ["Diffusion constant", `${sci(D)} cm²/s`, "atoms of the same metal"], ["Distance in one hour", len, "√(2Dt)"], ["Energy to jump", `${(Q - Ev).toFixed(2)} eV`, `Q − E_v = ${Q} − ${Ev}`]]);
  }
  draw();
}
