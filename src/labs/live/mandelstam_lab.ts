// Mandelstam triangle: one plane holds every 2 → 2 process — set the energy and angle, and cross between channels.
import { C, Plot, cols, controls, el, linspace, note, slider, stats, tabs, toggle } from "../kit";

/** Barycentric map: (s, t, u) with s + t + u = const → plane (x, y). */
const mxy = (s: number, t: number, u: number): [number, number] => [(t - u) / Math.sqrt(3), s];

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const st0 = { rs: 3, th: 60, ml: false };
  const row = controls(p);
  slider(row, "Centre-of-mass energy √s (units of m)", 2, 6, 0.02, st0.rs, (v) => { st0.rs = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Scattering angle θ", 0, 180, 1, st0.th, (v) => { st0.th = v; draw(); }, (v) => `${v}°`);
  toggle(row, "Massless particles", false, (v) => { st0.ml = v; draw(); });
  const [L, R] = cols(p, [1.25, 1]);
  const mp = new Plot(L, { w: 440, h: 564, x: [-25, 25], y: [-25, 40], title: "The Mandelstam plane (s + t + u = 4m²)", xLabel: "(t − u)/√3", yLabel: "s" });
  const cm = new Plot(R, { w: 360, h: 310, x: [-1.4, 1.4], y: [-1.2, 1.2], title: "Centre-of-mass frame", xTicks: false, yTicks: false, grid: false, zero: false, margin: { l: 10, r: 10, t: 34, b: 10 } });
  const st = el("div", "", R);
  note(p, "Every 2 → 2 process with these particles lives on one plane. The blue wedge is ordinary scattering (s-channel); the violet and pink wedges are the same amplitude with particles swapped between initial and final states (crossing). One analytic function covers all three, so measuring electron–muon scattering predicts e⁺e⁻ → μ⁺μ⁻. Sweep θ from 0 to 180°: the star slides across the s-channel wedge between t = 0 and u = 0.");
  const CH: [string, string, string][] = [["s", C.cyan, "s-channel: a b → c d"], ["t", C.violet, "t-channel: a c̄ → b̄ d"], ["u", C.pink, "u-channel: a d̄ → c b̄"]];
  function draw() {
    const m = st0.ml ? 0 : 1, s = st0.rs ** 2, p2 = s / 4 - m * m, a = (st0.th * Math.PI) / 180;
    const t = -2 * p2 * (1 - Math.cos(a)), u = -2 * p2 * (1 + Math.cos(a)), S = 4 * m * m, smax = 40;
    mp.clear();
    // each physical region is the image of E² ∈ [4m², smax], cos θ ∈ [−1, 1]: a wedge with three corners
    for (const [ch, col] of CH) {
      const corner = (E2: number, c: number) => { const q2 = E2 / 4 - m * m, A = E2, B = -2 * q2 * (1 - c), D = -2 * q2 * (1 + c); return ch === "s" ? mxy(A, B, D) : ch === "t" ? mxy(B, A, D) : mxy(D, B, A); };
      const pts = [corner(S, 0), corner(smax, -1), corner(smax, 1)];
      mp.poly(pts.map((q) => q[0]), pts.map((q) => q[1]), { fill: col, opacity: 0.2 });
    }
    const L_ = 60;
    for (const [a1, a2] of [[mxy(0, -L_, S + L_), mxy(0, S + L_, -L_)], [mxy(-L_, 0, S + L_), mxy(S + L_, 0, -L_)], [mxy(-L_, S + L_, 0), mxy(S + L_, -L_, 0)]]) mp.line([a1[0], a2[0]], [a1[1], a2[1]], { color: C.muted, width: 1, dash: "2 3" });
    const [X, Y] = mxy(s, t, u);
    mp.point(X, Y, { size: 7.5, color: C.amber, stroke: C.text });
    mp.legend([...CH.map(([, c, n]) => ({ label: n, color: c })), { label: "your collision", color: C.amber }], "tl");
    cm.clear();
    for (const [x0, y0, x1, y1, col, lab] of [[-1, 0, 0, 0, C.cyan, "a"], [1, 0, 0, 0, C.cyan, "b"], [0, 0, Math.cos(a), Math.sin(a), C.pink, "c"], [0, 0, -Math.cos(a), -Math.sin(a), C.pink, "d"]] as [number, number, number, number, string, string][]) {
      cm.arrow(x0, y0, x1, y1, { color: col, width: 3 });
      const out = "cd".includes(lab);
      cm.text(1.15 * (out ? x1 : x0), 1.15 * (out ? y1 : y0), lab, { size: 15, color: col, weight: 600 });
    }
    const arc = linspace(0, a, 40);
    cm.line(arc.map((v) => 0.35 * Math.cos(v)), arc.map((v) => 0.35 * Math.sin(v)), { color: C.amber, width: 2 });
    cm.text(0.5 * Math.cos(a / 2), 0.5 * Math.sin(a / 2), "θ", { color: C.amber, size: 14 });
    stats(st, [["s", `${s.toFixed(2)} m²`, "(total energy)²"], ["t", `${t.toFixed(2)} m²`, "−(momentum transfer)²"], ["u", `${u.toFixed(2)} m²`, "the crossed transfer"], ["s + t + u", `${(s + t + u).toFixed(2)} m²`, `= Σ masses² = ${S}`]]);
  }
  draw();
}
