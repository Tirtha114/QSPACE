// Time evolution of a superposition: two stationary states slosh; many of them weave a quantum carpet of revivals.
import { C, Plot, bench, cols, controls, el, linspace, note, player, seg, slider, stats, tabs, verdict } from "../kit";
import { inkColor, trapz } from "../qm";

/** |ψ(x, t)|² in the infinite well for a Gaussian packet, over one revival time (t in units of T_rev). */
function carpet(x0: number, sig: number, k0: number, nm = 160, nx = 300, nt = 300) {
  const xf = linspace(0, 1, 4001), cr = new Float64Array(nm + 1), ci = new Float64Array(nm + 1);
  const er = xf.map((x) => Math.exp(-((x - x0) ** 2) / (4 * sig * sig)) * Math.cos(k0 * x)), ei = xf.map((x) => Math.exp(-((x - x0) ** 2) / (4 * sig * sig)) * Math.sin(k0 * x));
  let nn = 0;
  for (let n = 1; n <= nm; n++) {
    const b = xf.map((x) => Math.SQRT2 * Math.sin(n * Math.PI * x));
    cr[n] = trapz(b.map((v, i) => v * er[i]), xf); ci[n] = trapz(b.map((v, i) => v * ei[i]), xf);
    nn += cr[n] ** 2 + ci[n] ** 2;
  }
  nn = Math.sqrt(nn);
  const x = linspace(0, 1, nx), tau = linspace(0, 1, nt);
  const basis = Array.from({ length: nm + 1 }, (_, n) => Float64Array.from(x, (v) => Math.SQRT2 * Math.sin(n * Math.PI * v)));
  const dens = tau.map((t) => {
    const re = new Float64Array(nx), im = new Float64Array(nx);
    for (let n = 1; n <= nm; n++) {
      const ph = -2 * Math.PI * t * n * n, c = Math.cos(ph), s = Math.sin(ph);
      const a = (cr[n] * c - ci[n] * s) / nn, b = (cr[n] * s + ci[n] * c) / nn, B = basis[n];
      for (let j = 0; j < nx; j++) { re[j] += a * B[j]; im[j] += b * B[j]; }
    }
    return Array.from(re, (v, j) => v * v + im[j] * im[j]);
  });
  return { x, tau, dens };
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Two states slosh", "Quantum carpet"]);
  {
    const s = { n1: 1, n2: 2, w: 0.5 };
    const rig = bench(p1, () => import("../scenes/wave3d"), { x: [] as number[], frames: [] as ArrayLike<number>[], V: [0], amp: 2, fps: 9, loop: true, id: "" }, { title: "Two standing waves added together", line: "Each state turns at its own speed. Where they agree the arrows are long; where they oppose, short." });
    const row = controls(p1);
    seg(row, "First state n₁", [1, 2, 3, 4, 5, 6], s.n1, (v) => { s.n1 = v; setup(); });
    seg(row, "Second state n₂", [1, 2, 3, 4, 5, 6], s.n2, (v) => { s.n2 = v; setup(); });
    slider(row, "Weight of n₁ (|c₁|²)", 0, 1, 0.01, s.w, (v) => { s.w = v; setup(); }, (v) => v.toFixed(2));
    const info = el("div", "", p1), box = el("div", "", p1);
    const pl = new Plot(box, { w: 760, h: 420, x: [0, 1], y: [-2.2, 2.2], title: " ", xLabel: "x / L" });
    const pla = player(box, 49, (i) => frame(i), (i) => `t / T = ${(i / 48).toFixed(2)}`, 16);
    const xp = new Plot(box, { w: 760, h: 240, x: [0, 2], y: [0, 1], title: "Expectation value ⟨x⟩(t)", xLabel: "t / T", yLabel: "⟨x⟩ / L" });
    const nt = note(box, "");
    const x = linspace(0, 1, 300);
    let T = 1, ymax = 2.2, xm: number[] = [];
    const tt = linspace(0, 2, 300);
    const psi = (t: number) => {
      const c1 = Math.sqrt(s.w), c2 = Math.sqrt(1 - s.w), a1 = -s.n1 * s.n1 * t, a2 = -s.n2 * s.n2 * t;
      const re: number[] = [], d: number[] = [];
      x.forEach((v) => {
        const p1v = Math.SQRT2 * Math.sin(s.n1 * Math.PI * v), p2v = Math.SQRT2 * Math.sin(s.n2 * Math.PI * v);
        const r = c1 * p1v * Math.cos(a1) + c2 * p2v * Math.cos(a2), i = c1 * p1v * Math.sin(a1) + c2 * p2v * Math.sin(a2);
        re.push(r); d.push(r * r + i * i);
      });
      return { re, d };
    };
    function setup() {
      if (s.n1 === s.n2) { verdict(info, "info", "Pick two different states: a single stationary state has a time-independent density."); box.style.display = "none"; return; }
      info.innerHTML = ""; box.style.display = "";
      T = (2 * Math.PI) / Math.abs(s.n2 ** 2 - s.n1 ** 2);
      ymax = Math.max(2.2, Math.max(...linspace(0, T, 49).map((t) => Math.max(...psi(t).d))) * 1.1);
      xm = tt.map((u) => { const { d } = psi(u * T); return trapz(x.map((v, j) => v * d[j]), x); });
      pl.o.title = `Infinite well: superposition of n = ${s.n1} and n = ${s.n2}. Press ▶`;
      nt.innerHTML = `The density oscillates at the Bohr frequency ω = (E<sub>${s.n2}</sub> − E<sub>${s.n1}</sub>)/ħ. Each component alone is stationary; the motion comes entirely from their interference term.`;
      pla.reset(49);
      rig.set({ x: x.map((v) => 2 * v - 1), V: x.map(() => 0), amp: 2, id: JSON.stringify(s), frames: linspace(0, 2 * Math.PI * (1 - 1 / 96), 96).map((u) => { const t = (u / (2 * Math.PI)) * T * Math.abs(s.n2 ** 2 - s.n1 ** 2), o = new Float32Array(2 * x.length); x.forEach((v, i) => { const a = Math.SQRT2 * Math.sqrt(s.w) * Math.sin(s.n1 * Math.PI * v), b = Math.SQRT2 * Math.sqrt(1 - s.w) * Math.sin(s.n2 * Math.PI * v), p = s.n1 ** 2 * t, q = s.n2 ** 2 * t; o[2 * i] = a * Math.cos(p) + b * Math.cos(q); o[2 * i + 1] = -a * Math.sin(p) - b * Math.sin(q); }); return o; }) });
    }
    function frame(i: number) {
      if (s.n1 === s.n2) return;
      const { re, d } = psi((T * i) / 48);
      pl.setRange([0, 1], [-2.2, ymax]); pl.clear();
      pl.line(x, d, { color: C.cyan, width: 3, fill: "rgba(31,111,168,0.14)" });
      pl.line(x, re, { color: C.violet, width: 1.5, dash: "2 3" });
      pl.legend([{ label: "|Ψ(x,t)|²", color: C.cyan }, { label: "Re Ψ", color: C.violet, dash: "2 3" }]);
      xp.clear();
      xp.line(tt, xm, { color: C.amber, width: 3 });
      xp.point(i / 48, xm[Math.round((i / 48 / 2) * 299)], { color: C.amber, size: 6 });
    }
    setup();
  }
  {
    const c = { x0: 0.5, sig: 0.04, k0: 0, t: 0.25 };
    const row = controls(p2);
    slider(row, "Start position", 0.2, 0.8, 0.01, c.x0, (v) => { c.x0 = v; run(); }, (v) => v.toFixed(2), true);
    slider(row, "Packet width", 0.02, 0.1, 0.005, c.sig, (v) => { c.sig = v; run(); }, (v) => v.toFixed(3), true);
    slider(row, "Initial momentum (units of π/L)", 0, 40, 1, c.k0, (v) => { c.k0 = v; run(); }, (v) => String(v), true);
    const [L, R] = cols(p2, [1.3, 1]);
    const cp = new Plot(L, { w: 480, h: 560, x: [0, 1], y: [0, 1], title: "|ψ(x, t)|² over one revival time", xLabel: "x / L", yLabel: "t / T_rev" });
    slider(R, "Snapshot at t / T_rev", 0, 1, 0.005, c.t, (v) => { c.t = v; draw(); }, (v) => v.toFixed(3));
    const sp = new Plot(R, { w: 420, h: 300, x: [0, 1], y: [0, 1], title: " ", xLabel: "x / L" });
    const st = el("div", "", R);
    stats(st, [["Revival time", "T_rev = 4mL²/πħ", "every phase e^(−iEₙt/ħ) returns to 1"], ["At t = T_rev/2", "mirror image", "x → L − x"], ["At t = T_rev/4", "two half-size copies", "a cat state in a box"]]);
    note(p2, "A narrow packet needs many stationary states. Their energies grow like n², so their phases drift apart and the packet dissolves into a seemingly random pattern. But because every n² is a whole number, all the phases line up again at the revival time: the packet re-forms perfectly. At simple fractions of T_rev it re-forms as several smaller copies (fractional revivals), weaving this 'quantum carpet'. Revivals have been seen in atoms, molecules and trapped light.");
    let r = carpet(c.x0, c.sig, c.k0 * Math.PI), img: number[][] = [];
    function run() { r = carpet(c.x0, c.sig, c.k0 * Math.PI); img = []; draw(); }
    function draw() {
      if (!img.length) img = r.dens.map((row) => row.map(Math.sqrt));
      cp.clear();
      cp.heat(r.x, r.tau, img, inkColor);
      for (const [f, lab] of [[0.5, "½: mirror image"], [1 / 3, "⅓"], [1 / 4, "¼: two copies"], [2 / 3, "⅔"], [3 / 4, "¾"]] as [number, string][]) cp.hline(f, { color: C.amber, width: 1, dash: "2 3", label: lab, anchor: "end" });
      cp.hline(c.t, { color: C.pink, width: 2, dash: "" });
      const i = Math.round(c.t * (r.tau.length - 1)), d0 = r.dens[0];
      sp.o.title = `Snapshot at t = ${r.tau[i].toFixed(3)} T_rev`;
      sp.setRange([0, 1], [0, Math.max(...d0) * 1.1]); sp.clear();
      sp.line(r.x, r.dens[i], { color: C.cyan, width: 2.5, fill: "rgba(31,111,168,0.14)" });
      sp.line(r.x, d0, { color: C.muted, width: 1.2, dash: "2 3" });
    }
    draw();
  }
}
