// Noisy spins: add noise to spin-Z and spin-X until one device can do both, and watch CHSH die at the same point.
import { C, Plot, cols, controls, deg, el, linspace, note, plane, sfmt, slider, stats, tabs, tex, verdict } from "../kit";

const H2 = (p: number) => [p, 1 - p].reduce((s, q) => (q > 1e-12 ? s - q * Math.log2(q) : s), 0);

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Joint measurability", "Uncertainty relations"]);
  {
    let mu = 0.85;
    const row = controls(p1);
    slider(row, "Sharpness μ of both measurements (1 = perfect, 0 = coin toss)", 0, 1, 0.01, mu, (v) => { mu = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1, 1.15]);
    const disk = plane(L, 1.25, "Bloch disk: every effect must stay inside", 430);
    const cp = new Plot(R, { w: 520, h: 330, x: [0, 1], y: [-0.55, 0.35], title: "Both switch at the same sharpness", xLabel: "sharpness μ" });
    const st = el("div", "", R);
    const vd = el("div", "", p1);
    tex(el("div", "texline", p1), String.raw`M_\pm=\tfrac12(\mathbb 1\pm\mu Z),\quad N_\pm=\tfrac12(\mathbb 1\pm\mu X),\quad G_{ab}=\tfrac14\big[\mathbb 1+\mu(aZ+bX)\big]\ \ge0\iff\sqrt2\,\mu\le1`);
    function draw() {
      const ok = mu <= Math.SQRT1_2 + 1e-9, col = ok ? C.green : C.red;
      disk.clear();
      const t = linspace(0, 2 * Math.PI, 200);
      disk.poly(t.map(Math.cos), t.map(Math.sin), { fill: "rgba(42,143,102,0.06)" });
      disk.line(t.map(Math.cos), t.map(Math.sin), { color: C.text, width: 1.6 });
      disk.line([mu, -mu, -mu, mu, mu], [mu, mu, -mu, -mu, mu], { color: col, width: 2, dash: "3 4" });
      for (const [x, y, lab] of [[mu, mu, "G₊₊"], [-mu, mu, "G₋₊"], [-mu, -mu, "G₋₋"], [mu, -mu, "G₊₋"]] as [number, number, string][]) {
        disk.point(x, y, { size: 6.5, color: col, stroke: C.text });
        disk.text(x + (x > 0 ? 0.16 : -0.16), y + (y > 0 ? 0.1 : -0.1), lab, { color: col, size: 12 });
      }
      for (const [x, y, lab] of [[0, mu, "Z+"], [0, -mu, "Z−"], [mu, 0, "X+"], [-mu, 0, "X−"]] as [number, number, string][]) {
        disk.point(x, y, { size: 4.5, color: C.cyan });
        disk.text(x + 0.12, y, lab, { color: C.cyan, size: 11, anchor: "start" });
      }
      cp.clear();
      const m = linspace(0, 1, 201);
      cp.line(m, m.map((x) => (1 - Math.SQRT2 * x) / 4), { color: C.green, width: 3 });
      cp.line(m, m.map((x) => (2 * Math.SQRT2 * x - 2) / 4), { color: C.pink, width: 3 });
      cp.vline(Math.SQRT1_2, { color: C.text, label: "μ = 1/√2" });
      cp.hline(0, { color: C.muted, dash: "" });
      cp.point(mu, (1 - Math.SQRT2 * mu) / 4, { size: 6.5, color: C.green, stroke: C.text });
      cp.point(mu, (2 * Math.SQRT2 * mu - 2) / 4, { size: 6.5, color: C.pink, stroke: C.text });
      cp.legend([{ label: "lowest eigenvalue of the parent", color: C.green }, { label: "(CHSH − 2)/4 with Alice's noisy pair", color: C.pink }], "tl");
      stats(st, [["parent's lowest eigenvalue", sfmt((1 - Math.SQRT2 * mu) / 4), "must be ≥ 0"], ["CHSH S = 2√2 μ", (2 * Math.SQRT2 * mu).toFixed(3), "violation needs S > 2"]]);
      if (ok) verdict(vd, "win", `<b>Compatible (μ = ${mu.toFixed(2)} ≤ 0.707).</b> All four parent effects G<sub>ab</sub> are inside the disk: one device outputs both a Z-result and an X-result. And Bell violation is impossible.`);
      else verdict(vd, "lose", `<b>Incompatible (μ = ${mu.toFixed(2)} > 0.707).</b> The corners of the square leave the disk: the would-be parent has a negative eigenvalue. Exactly here CHSH can exceed 2.`);
    }
    draw();
  }
  {
    const s = { th: 90, ph: 0 };
    const row = controls(p2);
    slider(row, "State: θ from the north pole", 0, 180, 1, s.th, (v) => { s.th = v; draw(); }, (v) => `${v}°`);
    slider(row, "State: φ around the equator", 0, 360, 5, s.ph, (v) => { s.ph = v; draw(); }, (v) => `${v}°`);
    const st = el("div", "", p2);
    const pl = new Plot(p2, { w: 760, h: 340, x: [0, 360], y: [0, 2.1], title: "Around the x–z great circle: the entropy sum never drops below 1 bit", xLabel: "angle around the circle from |0⟩ (°)", xTicks: 45 });
    const ang = linspace(0, 360, 721), sx = ang.map((a) => Math.sin(deg(a))), sz = ang.map((a) => Math.cos(deg(a)));
    pl.hline(1, { color: C.text, label: "1 bit" });
    pl.line(ang, sx.map((a, i) => H2((1 + a) / 2) + H2((1 + sz[i]) / 2)), { color: C.amber, width: 3 });
    pl.line(ang, sx.map((a, i) => Math.sqrt(Math.max(0, 1 - a * a)) * Math.sqrt(Math.max(0, 1 - sz[i] ** 2))), { color: C.cyan, width: 2.5 });
    pl.legend([{ label: "H(X) + H(Z)", color: C.amber }, { label: "ΔX·ΔZ", color: C.cyan }]);
    note(p2, "On the x–z circle ⟨Y⟩ = 0, so Robertson's bound says nothing, yet ΔX·ΔZ is never small for long: when Z is sharp, X is a coin toss. The entropy sum H(X) + H(Z) catches this, staying at or above 1 bit everywhere. Move φ to 90° to give ⟨Y⟩ a value and Robertson's bound wakes up.");
    function draw() {
      const nx = Math.sin(deg(s.th)) * Math.cos(deg(s.ph)), ny = Math.sin(deg(s.th)) * Math.sin(deg(s.ph)), nz = Math.cos(deg(s.th));
      const dX = Math.sqrt(Math.max(0, 1 - nx * nx)), dZ = Math.sqrt(Math.max(0, 1 - nz * nz));
      stats(st, [["ΔX · ΔZ", (dX * dZ).toFixed(3), "product of spreads"], ["Robertson bound |⟨Y⟩|", Math.abs(ny).toFixed(3), "½|⟨[X,Z]⟩| = |⟨Y⟩|"], ["H(X) + H(Z)", `${(H2((1 + nx) / 2) + H2((1 + nz) / 2)).toFixed(3)} bits`, "Maassen–Uffink: ≥ 1 bit"]]);
    }
    draw();
  }
}
