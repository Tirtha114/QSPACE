// Basis switcher: one qubit state seen in the Z, X and Y bases; coordinates, Born probabilities, and why the conjugate matters.
import { bench, C, cabs2, cadd, cconj, cfmt, cmul, cols, controls, cpolar, type Cx, cx, deg, el, fmt, note, plane, Plot, slider, stats, tabs, tex, toggle, verdict } from "../kit";

const r = Math.SQRT1_2;
const BASES: { name: string; u: Cx[]; v: Cx[]; labels: [string, string] }[] = [
  { name: "Z basis {|0⟩, |1⟩}", u: [cx(1), cx(0)], v: [cx(0), cx(1)], labels: ["0", "1"] },
  { name: "X basis {|+⟩, |−⟩}", u: [cx(r), cx(r)], v: [cx(r), cx(-r)], labels: ["+", "−"] },
  { name: "Y basis {|+i⟩, |−i⟩}", u: [cx(r), cx(0, r)], v: [cx(r), cx(0, -r)], labels: ["+i", "−i"] },
];
const vdot = (a: Cx[], b: Cx[]) => cadd(cmul(cconj(a[0]), b[0]), cmul(cconj(a[1]), b[1]));

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { th: 60, ph: 0, naive: false };
  const rig = bench(p, () => import("../scenes/bloch_row"), { v: [[0, 0, 1]] as number[][], names: ["The state", "seen in Z", "seen in X", "seen in Y"], cols: [0xd9922a, 0xa27bf0, 0x4fb0f2, 0x46d3a0] }, { title: "One arrow, three shadows", line: "Left: the state. Then its shadow on the axis of each measurement. A long shadow means a sure result." });
  const row = controls(p);
  slider(row, "θ: how far from |0⟩", 0, 180, 1, s.th, (v) => { s.th = v; draw(); }, (v) => `${v}°`);
  slider(row, "φ: relative phase", 0, 360, 5, s.ph, (v) => { s.ph = v; draw(); }, (v) => `${v}°`);
  toggle(row, "Forget the complex conjugate", false, (v) => { s.naive = v; draw(); });
  const stateTex = el("div", "texline", p);
  const [b1, b2, b3] = cols(p, [1, 1, 1]);
  const barPlots = [b1, b2, b3].map((c, i) => ({ plot: new Plot(c, { w: 300, h: 230, x: [-0.6, 1.6], y: [0, 1.18], title: BASES[i].name, xTicks: [{ v: 0, label: `|${BASES[i].labels[0]}⟩` }, { v: 1, label: `|${BASES[i].labels[1]}⟩` }], yTicks: 0.25, margin: { l: 38, r: 8, t: 32, b: 26 } }), f: el("div", "formula", c) }));
  const [L, R] = cols(p, [1, 1]);
  const pl = plane(L, 1.5, "Real states as arrows: coordinates are shadows", 420);
  const st = el("div", "", R), vd = el("div", "", R);
  note(R, "The same arrow has different coordinates in different bases, and squaring each coordinate gives the Born probability for that measurement. A state that is a sure thing in one basis (θ = 0) is a fair coin in the other two.");

  function draw() {
    const a = Math.cos(deg(s.th) / 2), bmag = Math.sin(deg(s.th) / 2);
    const psi = [cx(a), cpolar(bmag, deg(s.ph))];
    tex(stateTex, String.raw`|\psi\rangle = ${a.toFixed(3)}\,|0\rangle + ${bmag.toFixed(3)}\,e^{i\,${s.ph}^\circ}\,|1\rangle`);
    BASES.forEach((B, i) => {
      const cu = vdot(B.u, psi), cv = vdot(B.v, psi), pu = cabs2(cu), pv = cabs2(cv);
      const { plot, f } = barPlots[i];
      plot.clear();
      plot.bars([0, 1], [pu, pv], { colors: [C.violet, C.cyan], labels: [fmt(pu), fmt(pv)] });
      f.innerHTML = `⟨${B.labels[0]}|ψ⟩ = ${cfmt(cu)}<br>⟨${B.labels[1]}|ψ⟩ = ${cfmt(cv)}`;
    });
    { const t = deg(s.th), f = deg(s.ph), v = [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)]; rig.set({ v: [v, [0, 0, v[2]], [v[0], 0, 0], [0, v[1], 0]] }); }
    pl.clear();
    pl.circle(0, 0, 1);
    const real = s.ph === 0 || s.ph === 180 || s.ph === 360;
    const ang = deg(s.th) / 2, sgn = s.ph === 180 ? -1 : 1, vx = Math.cos(ang), vy = sgn * Math.sin(ang);
    const axes: [number, number, string, string][] = [[1, 0, "|0⟩", C.violet], [0, 1, "|1⟩", C.violet], [r, r, "|+⟩", C.cyan], [r, -r, "|−⟩", C.cyan]];
    for (const [bx, by, lab, col] of axes) {
      pl.line([-1.25 * bx, 1.25 * bx], [-1.25 * by, 1.25 * by], { color: col, width: 1.2, dash: col === C.cyan ? "5 4" : "" });
      pl.text(1.36 * bx, 1.36 * by, lab, { color: col, size: 13 });
    }
    if (real) {
      for (const [bx, by, , col] of axes) {
        const c = vx * bx + vy * by;
        pl.line([vx, c * bx], [vy, c * by], { color: col, width: 1, dash: "2 3" });
        pl.point(c * bx, c * by, { size: 4, color: col });
      }
      pl.arrow(0, 0, vx, vy, { color: C.amber, width: 4, label: "|ψ⟩", lx: 0.12, ly: 0.1 });
    } else {
      pl.text(0, -1.38, "set φ to 0° or 180° to draw a real state", { color: C.muted, size: 12 });
    }
    const normOk = cabs2(psi[0]) + cabs2(psi[1]);
    const naive = cadd(cmul(psi[0], psi[0]), cmul(psi[1], psi[1]));
    if (s.naive) {
      stats(st, [["Σ v_k² (no conjugate)", cfmt(naive), "not even a real number in general"], ["Σ |v_k|² (correct)", fmt(normOk), "always 1 for a state"]]);
      verdict(vd, "lose", `Without the conjugate the 'length squared' of |ψ⟩ is <b>${cfmt(naive)}</b>. Try θ = 90°, φ = 90° (the state |+i⟩): it gives <b>0</b> for a perfectly good unit vector.`);
    } else {
      stats(st, [["⟨ψ|ψ⟩ = Σ |v_k|²", fmt(normOk), "unit vector"], ["Probabilities add up", "1.000", "in every basis"]]);
      verdict(vd, "", "");
    }
  }
  draw();
}
