// Amplitude arrows: complex numbers as arrows. Adding them gives interference; multiplying rotates and stretches.
import { C, Plot, cabs, cabs2, cadd, carg, cconj, cmul, cols, controls, cpolar, deg, el, fmt, linspace, note, plane, sfmt, slider, stats, tabs, tex, verdict } from "../kit";

export function mount(root: HTMLElement) {
  const [pAdd, pMul] = tabs(root, ["Adding amplitudes: interference", "Multiplying: rotate and stretch"]);

  // ---------- adding ----------
  {
    const s = { r1: 0.5, p1: 0, r2: 0.5, p2: 60 };
    const row = controls(pAdd);
    slider(row, "Length of ψ₁", 0, 1, 0.01, s.r1, (v) => { s.r1 = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Phase of ψ₁", -180, 180, 5, s.p1, (v) => { s.p1 = v; draw(); }, (v) => `${v}°`);
    slider(row, "Length of ψ₂", 0, 1, 0.01, s.r2, (v) => { s.r2 = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "Phase of ψ₂", -180, 180, 5, s.p2, (v) => { s.p2 = v; draw(); }, (v) => `${v}°`);
    const [L, R] = cols(pAdd, [1.05, 1]);
    const pl = plane(L, 1.1, "The complex plane (real →, imaginary ↑)");
    const st = el("div", "", R);
    const fr = new Plot(R, { w: 520, h: 300, x: [-360, 360], y: [0, 1.05], title: "Fringe: probability vs phase difference", xLabel: "phase of ψ₂ minus phase of ψ₁ (°)", xTicks: 90 });
    const vd = el("div", "", pAdd);
    note(pAdd, "Turn the phase of ψ₂ and watch the amber resultant swing: that is the double-slit fringe pattern. Rotating <i>both</i> phases by the same amount changes nothing: only the relative phase matters.");
    function draw() {
      const z1 = cpolar(s.r1, deg(s.p1)), z2 = cpolar(s.r2, deg(s.p2)), sum = cadd(z1, z2);
      const P = cabs2(sum), Pcl = cabs2(z1) + cabs2(z2), inter = 2 * cmul(cconj(z1), z2).re;
      const lim = Math.max(1.1, 1.25 * (s.r1 + s.r2));
      pl.setRange([-lim, lim], [-lim, lim]); pl.o.xTicks = pl.o.yTicks = lim <= 2 ? 0.5 : 1; pl.clear();
      pl.circle(0, 0, 1);
      pl.line([0, z2.re, sum.re], [0, z2.im, sum.im], { color: C.cyan, width: 1.2, dash: "3 4" });
      pl.arrow(0, 0, z1.re, z1.im, { color: C.violet, width: 3, label: "ψ₁", lx: 0.06 * lim, ly: 0.07 * lim });
      pl.arrow(z1.re, z1.im, sum.re, sum.im, { color: C.cyan, width: 3, label: "ψ₂", lx: 0.06 * lim, ly: 0.07 * lim });
      pl.arrow(0, 0, sum.re, sum.im, { color: C.amber, width: 4.5, label: "ψ₁+ψ₂", lx: 0.12 * lim, ly: -0.08 * lim });
      stats(st, [["|ψ₁|² + |ψ₂|²", fmt(Pcl), "if the path were recorded"], ["Interference 2Re(ψ₁*ψ₂)", sfmt(inter), "reinforce (+) or cancel (−)"], ["P = |ψ₁ + ψ₂|²", fmt(P), "unrecorded: add, then square"]]);
      const ymax = Math.max(1.05, (s.r1 + s.r2) ** 2 * 1.05);
      fr.setRange([-360, 360], [0, ymax]); fr.clear();
      const d = linspace(-360, 360, 721);
      fr.line(d, d.map((x) => s.r1 ** 2 + s.r2 ** 2 + 2 * s.r1 * s.r2 * Math.cos(deg(x))), { color: C.amber, width: 3, fill: "rgba(217,142,43,0.10)" });
      fr.hline(s.r1 ** 2 + s.r2 ** 2, { color: C.muted, dash: "6 5", width: 2 });
      fr.point((((s.p2 - s.p1 + 540) % 360) - 180), P, { size: 7, color: C.amber, stroke: C.text });
      fr.legend([{ label: "|ψ₁+ψ₂|²", color: C.amber }, { label: "no interference", color: C.muted, dash: "6 5" }]);
      if (P < 0.02 && Pcl > 0.2) verdict(vd, "lose", "<b>Complete cancellation.</b> Each way on its own would happen, but together the arrows point in opposite directions and the event never happens.");
      else if (inter > 0.2) verdict(vd, "win", "<b>Reinforcement.</b> The arrows point roughly the same way, so the probability is more than the sum of the parts.");
      else verdict(vd, "", "");
    }
    draw();
  }

  // ---------- multiplying ----------
  {
    const s = { r1: 1, a1: 30, r2: 1.2, a2: 45 };
    const row = controls(pMul);
    slider(row, "|z|", 0.2, 1.5, 0.05, s.r1, (v) => { s.r1 = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "angle of z", -180, 180, 5, s.a1, (v) => { s.a1 = v; draw(); }, (v) => `${v}°`);
    slider(row, "|w|", 0.2, 1.5, 0.05, s.r2, (v) => { s.r2 = v; draw(); }, (v) => v.toFixed(2));
    slider(row, "angle of w", -180, 180, 5, s.a2, (v) => { s.a2 = v; draw(); }, (v) => `${v}°`);
    const [L, R] = cols(pMul, [1.05, 1]);
    const pl = plane(L, 2, "Multiply lengths, add angles");
    const st = el("div", "", R), tx = el("div", "texline", R);
    note(R, "Set |w| = 1: multiplying by a pure phase only <b>rotates</b> z. Set w = i (length 1, angle 90°): a quarter turn. The dashed arrow is the conjugate z*, the mirror image of z.");
    function draw() {
      const z = cpolar(s.r1, deg(s.a1)), w = cpolar(s.r2, deg(s.a2)), zw = cmul(z, w);
      const lim = Math.max(2, cabs(zw) * 1.15);
      pl.setRange([-lim, lim], [-lim, lim]); pl.o.xTicks = pl.o.yTicks = lim <= 2 ? 0.5 : 1; pl.clear();
      pl.circle(0, 0, 1);
      for (const [ang, rad, col] of [[s.a1, 0.32, C.violet], [s.a2, 0.45, C.cyan], [carg(zw) * 180 / Math.PI, 0.6, C.amber]] as [number, number, string][]) {
        const t = linspace(0, deg(ang), 60);
        pl.line(t.map((x) => rad * Math.cos(x)), t.map((x) => rad * Math.sin(x)), { color: col, width: 1.6 });
      }
      pl.arrow(0, 0, z.re, z.im, { color: C.violet, width: 3, label: "z", lx: 0.08, ly: 0.08 });
      pl.arrow(0, 0, w.re, w.im, { color: C.cyan, width: 3, label: "w", lx: 0.08, ly: 0.08 });
      pl.arrow(0, 0, zw.re, zw.im, { color: C.amber, width: 4.5, label: "z·w", lx: 0.12, ly: 0.1 });
      pl.arrow(0, 0, z.re, -z.im, { color: C.violet, width: 1.5, label: "z*", lx: 0.08, ly: -0.08, opacity: 0.55, dash: "4 4" });
      const angZW = Math.round(carg(zw) * 180 / Math.PI);
      stats(st, [["|z|·|w|", fmt(cabs(z) * cabs(w)), `= |zw| = ${fmt(cabs(zw))}`], ["angle z + angle w", `${s.a1 + s.a2}°`, `zw points at ${angZW}°`], ["z · z*", fmt(cmul(z, cconj(z)).re), "= |z|², always real"]]);
      tex(tx, String.raw`z = ${s.r1.toFixed(2)}\,e^{i\,${s.a1}^\circ},\quad w = ${s.r2.toFixed(2)}\,e^{i\,${s.a2}^\circ},\quad zw = ${cabs(zw).toFixed(2)}\,e^{i\,${angZW}^\circ}`);
    }
    draw();
  }
}
