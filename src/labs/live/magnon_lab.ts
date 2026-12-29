// Spin waves: a wave running along a chain of spins, and how magnons eat away the magnetisation.
import { C, Plot, bench, controls, el, linspace, note, player, seg, slider, stats, tabs, verdict } from "../kit";
import { KB, sci } from "../solid";

/** Magnon energy in units of JS along a chain: ferromagnet 4(1 − cos ka), antiferromagnet 4|sin ka|. */
export const disp = (ka: number, afm: boolean) => (afm ? 4 * Math.abs(Math.sin(ka)) : 4 * (1 - Math.cos(ka)));
const cache = new Map<string, number>();
/** Magnons per spin in a d-dimensional ferromagnet of L^d spins, energies 4JSΣ(1 − cos k), x = k_BT/(2JS). The k = 0 mode is left out. */
export function magnons(d: number, L: number, x: number): number {
  const key = `${d}|${L}|${x.toFixed(5)}`; if (cache.has(key)) return cache.get(key)!;
  const c = Array.from({ length: L }, (_, i) => 2 * (1 - Math.cos((2 * Math.PI * i) / L))); let s = 0; const n = (e: number) => (e < 1e-12 ? 0 : 1 / Math.expm1(e / x));
  if (d === 1) for (const a of c) s += n(a); else if (d === 2) for (const a of c) for (const b of c) s += n(a + b);
  else for (let i = 0; i <= L / 2; i++) for (let j = 0; j <= L / 2; j++) for (let k = 0; k <= L / 2; k++) { const w = (i && i < L / 2 ? 2 : 1) * (j && j < L / 2 ? 2 : 1) * (k && k < L / 2 ? 2 : 1); s += w * n(c[i] + c[j] + c[k]); }
  s /= L ** d; cache.set(key, s); return s;
}
/** Bloch's low-temperature law for the simple cubic crystal: 0.0587 (k_BT/2JS)^{3/2} magnons per spin. */
export const bloch = (x: number) => 0.05864 * x ** 1.5;

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["A wave of tilting spins", "Heat melts the order"], (i) => { if (i === 1) drawB(); });
  {
    const N = 24, s = { k: 3, afm: 0, J: 5, S: 1, f: 0 };
    const rig = bench(p1, () => import("../scenes/spins"), { kind: "chain" as const, n: N, k: s.k, afm: false }, { title: "A spin wave", line: "Every arrow turns at the same speed, each a little behind its neighbour. Amber: the wave." });
    const row = controls(p1);
    seg(row, "Order", [[0, "ferromagnet"], [1, "antiferromagnet"]], s.afm, (v) => { s.afm = v; draw(); });
    slider(row, "Waves along the chain", 0, 12, 1, s.k, (v) => { s.k = v; draw(); });
    slider(row, "Exchange J (meV)", 1, 20, 0.5, s.J, (v) => { s.J = v; draw(); }, (v) => v.toFixed(1));
    const sp = new Plot(p1, { w: 760, h: 200, x: [-0.8, N - 0.2], y: [-1.75, 1.75], title: "Each spin turns about the vertical, a little behind its neighbour", xTicks: false, yTicks: false, zero: false, grid: false, margin: { l: 8, r: 8, t: 34, b: 8 } });
    const pr = player(p1, 120, (i) => { s.f = i; spins(); }, (i) => `${((360 * i) / 40).toFixed(0)}°`, 24);
    const dp = new Plot(p1, { w: 760, h: 300, x: [0, 1], y: [0, 8.5], title: "Energy of the wave", xLabel: "ka/π", yLabel: "ħω / JS" }), st = el("div", "", p1);
    note(p1, "Flipping one whole spin costs a lot. Sharing the flip over many spins, each tilted slightly and turning with a phase lag, costs very little if the wave is long. One quantum of this wave is a magnon. In a ferromagnet its energy starts as k², in an antiferromagnet as k, like sound. A field-free crystal can always make the longest waves for nothing: they just turn all spins together. The tilt is drawn much larger than one magnon would make.");
    const x = linspace(0, 1, 200);
    function spins() {
      const q = (2 * Math.PI * s.k) / N, w = (2 * Math.PI * s.f) / 40; sp.clear();
      for (let i = 0; i < N; i++) { const up = !s.afm || i % 2 === 0 ? 1 : -1, a = q * i - w * (s.k ? 1 : 0), t = 0.42, X = t * Math.cos(a) * up, Y = t * Math.sin(a) * 0.38, h = 1.05 * up; sp.line(linspace(0, 2 * Math.PI, 30).map((u) => i + t * Math.cos(u)), linspace(0, 2 * Math.PI, 30).map((u) => h + t * 0.38 * Math.sin(u)), { color: C.grey, width: 1 }); sp.arrow(i, -0.15 * up, i + X, h + Y, { color: up > 0 ? C.cyan : C.pink, width: 2.4, head: 8 }); }
      sp.line(linspace(0, N - 1, 300), linspace(0, N - 1, 300).map((u) => -1.5 + 0.18 * Math.cos(q * u - w)), { color: C.amber, width: 1.6 });
    }
    function draw() {
      const ka = (2 * Math.PI * s.k) / N, e = disp(ka, !!s.afm); spins(); rig.set({ k: s.k, afm: !!s.afm });
      dp.clear(); dp.line(x, x.map((v) => disp(v * Math.PI, false)), { color: C.cyan, width: s.afm ? 1.4 : 3, dash: s.afm ? "4 4" : "" }); dp.line(x, x.map((v) => disp(v * Math.PI, true)), { color: C.pink, width: s.afm ? 3 : 1.4, dash: s.afm ? "" : "4 4" }); if (!s.afm) dp.line(x, x.map((v) => 2 * (v * Math.PI) ** 2), { color: C.amber, dash: "2 4", width: 1.4 });
      dp.point(ka / Math.PI, e, { color: C.violet, size: 7 }); dp.legend([{ label: "ferromagnet", color: C.cyan }, { label: "antiferromagnet", color: C.pink }, ...(!s.afm ? [{ label: "long-wave limit 2(ka)²", color: C.amber, dash: "2 4" }] : [])], "tl");
      stats(st, [["Magnon energy", `${(e * s.J * s.S).toFixed(1)} meV`, `for S = 1, same as k_BT at ${((e * s.J) / 1000 / KB).toFixed(0)} K`], ["Wavelength", s.k ? `${(N / s.k).toFixed(1)} a` : "infinite", "in lattice spacings"], ["Spin carried away", "1 ħ", "each magnon lowers the total by one unit"]]);
    }
    draw(); pr.set(0);
  }
  const s = { d: 3, x: 0.6, S: 1 }, row = controls(p2);
  seg(row, "Dimension", [[1, "chain"], [2, "sheet"], [3, "crystal"]], s.d, (v) => { s.d = v; drawB(); });
  slider(row, "Temperature k_BT/(2JS)", 0.1, 1.5, 0.05, s.x, (v) => { s.x = v; drawB(); }, (v) => v.toFixed(2));
  seg(row, "Spin S", [[0.5, "1/2"], [1, "1"], [2.5, "5/2"]], s.S, (v) => { s.S = v; drawB(); });
  const tp = new Plot(p2, { w: 760, h: 300, x: [0, 1.5], y: [0, 1.05], title: "Magnetisation left (chain of 512, sheet of 64², crystal extrapolated to infinite size)", xLabel: "k_BT / 2JS", yLabel: "M/M₀" }), lp = new Plot(p2, { w: 760, h: 260, x: [4, 64], y: [0, 1], xLog: true, title: "The same temperature in bigger and bigger samples", xLabel: "size L (spins along each side)", yLabel: "magnons per spin", xTicks: [4, 8, 16, 32, 64].map((v) => ({ v, label: String(v) })) }), st = el("div", "", p2), vd = el("div", "", p2);
  note(p2, "Each thermal magnon takes one unit of spin from the magnet. In a crystal the loss follows Bloch's T^{3/2} law and does not depend on the size. In a chain or a sheet long waves are so cheap that their number keeps growing with the size, so an endless one has no magnetisation at any temperature above zero (Mermin and Wagner). Real two-dimensional magnets exist because a small preference for one direction gives the magnons a gap. This counts independent magnons, so trust it only while the loss is small.".replace("T^{3/2}", "T<sup>3/2</sup>"));
  function drawB() {
    if (!p2.classList.contains("on")) return;
    const X = linspace(0.05, 1.5, 24), left = X.map((x) => 1 - (s.d === 3 ? 2 * magnons(3, 64, x) - magnons(3, 32, x) : magnons(s.d, s.d === 1 ? 512 : 64, x)) / s.S), Ls = [4, 6, 8, 12, 16, 24, 32, 48, 64], n = Ls.map((L) => magnons(s.d, L, s.x));
    const lo = Math.max(0, Math.min(...left) * 0.98); tp.setRange([0, 1.5], [lo, 1 + 0.45 * (1 - lo)]);
    tp.clear(); tp.line([0, ...X], [1, ...left.map((v) => Math.max(0, v))], { color: C.cyan, width: 3 }); if (s.d === 3) tp.line([0, ...X], [1, ...X.map((x) => 1 - bloch(x) / s.S)], { color: C.amber, width: 2, dash: "5 4" }); tp.vline(s.x, { color: C.violet }); tp.legend([{ label: "counting magnons", color: C.cyan }, ...(s.d === 3 ? [{ label: "Bloch's law", color: C.amber, dash: "5 4" }] : [])]);
    lp.setRange([4, 64], [0, Math.max(...n) * 1.25]); lp.clear(); lp.line(Ls, n, { color: C.pink, width: 2.6 }); Ls.forEach((L, i) => lp.point(L, n[i], { color: C.pink }));
    const last = n[n.length - 1], grow = last / n[n.length - 3], lost = (100 * last) / s.S;
    stats(st, [["Magnons per spin", last < 0.01 ? sci(last) : last.toFixed(3), `${s.d === 3 ? "64³" : s.d === 2 ? "64²" : "64"} spins`], ["Magnetisation lost", lost > 100 ? "all of it" : `${lost.toFixed(1)} %`, `S = ${s.S === 0.5 ? "1/2" : s.S === 2.5 ? "5/2" : "1"}`], ["Doubling the size multiplies it by", grow.toFixed(2), s.d === 3 ? "settles to 1" : s.d === 2 ? "grows like ln L" : "grows like L"]]);
    if (s.d === 3) verdict(vd, "win", "<b>Order survives.</b> The number of magnons settles as the crystal grows."); else verdict(vd, "lose", "<b>No lasting order.</b> The larger the sample, the more magnons: an infinite one would lose all its magnetisation.");
  }
}
