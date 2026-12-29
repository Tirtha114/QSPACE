// Stoner–Wohlfarth hysteresis: sweep a field across a single-domain particle at any angle to its easy axis.
import { C, Plot, bench, controls, el, linspace, note, slider, stats, tabs } from "../kit";

const NTH = 3601, TH = linspace(-Math.PI, Math.PI, NTH), S2 = TH.map((t) => Math.sin(t) ** 2);
/** Follow the local energy minimum of e(θ) = sin²θ − 2h cos(θ − ψ) as the field sweeps down and back up. */
export function swLoop(psiDeg: number, hmax: number, n = 401) {
  const psi = (psiDeg * Math.PI) / 180, hs = [...linspace(hmax, -hmax, n), ...linspace(-hmax, hmax, n)];
  const cosd = TH.map((t) => Math.cos(t - psi));
  let idx = 0; const th: number[] = [];
  TH.forEach((t, i) => { if (Math.abs(t - psi) < Math.abs(TH[idx] - psi)) idx = i; });
  const m = hs.map((h) => {
    const e = (i: number) => S2[i] - 2 * h * cosd[i];
    let i = idx;
    for (let k = 0; k < 4000; k++) {                         // walk downhill to the nearest local minimum
      const l = e((i - 1 + NTH) % NTH), r = e((i + 1) % NTH), c = e(i);
      if (l < c && l <= r) i = (i - 1 + NTH) % NTH; else if (r < c) i = (i + 1) % NTH; else break;
    }
    idx = i; th.push(TH[i]);
    return cosd[i];
  });
  return { hs, m, th };
}

export function mount(root: HTMLElement) {
  const s = { psi: 30, hmax: 1.5 };
  const rig = bench(root, () => import("../scenes/magnet_body"), { mode: "loop" as const, q: 2, psi: s.psi, hs: [] as number[], m: [] as number[], th: [] as number[] }, { title: "One tiny magnet in a turning field", line: "The violet arrow resists, then jumps. Turn the electromagnet and the jump comes earlier." });
  const row = controls(root);
  slider(row, "Field angle ψ from the easy axis", 0, 90, 1, s.psi, (v) => { s.psi = v; draw(); }, (v) => `${v}°`);
  slider(row, "Maximum field h = H/H_K", 0.5, 2, 0.05, s.hmax, (v) => { s.hmax = v; draw(); }, (v) => v.toFixed(2));
  const [t1, t2] = tabs(root, ["Hysteresis loop", "Astroid"], () => draw());
  const lp = new Plot(t1, { w: 760, h: 420, x: [-1.5, 1.5], y: [-1.1, 1.1], title: " ", xLabel: "h = H / H_K", yLabel: "m_∥ = cos(θ − ψ)" });
  const ap = new Plot(t2, { w: 560, h: 466, x: [-1.6, 1.6], y: [-1.3, 1.3], title: "Inside the astroid two minima coexist (memory); outside only one", xLabel: "h_∥ (along easy axis)", yLabel: "h_⊥" });
  const st = el("div", "", root);
  note(root, "Along the easy axis (ψ = 0) the loop is perfectly square and switches at H_K = 2K/μ₀M_s. Tilting the field lowers the switching field to a minimum of H_K/2 at 45°, and along the hard axis (90°) the loop collapses to a reversible line. Real magnets switch well below H_K because reversal nucleates at defects (Brown's paradox).");
  const a = linspace(0, 2 * Math.PI, 400);
  function draw() {
    const { hs, m, th } = swLoop(s.psi, s.hmax); rig.set({ psi: s.psi, hs, m, th }); const r = (s.psi * Math.PI) / 180, half = hs.length / 2;
    const hsw = s.psi > 0 && s.psi < 90 ? 1 / (Math.abs(Math.cos(r)) ** (2 / 3) + Math.abs(Math.sin(r)) ** (2 / 3)) ** 1.5 : s.psi === 0 ? 1 : Infinity;
    if (t1.classList.contains("on")) {
      lp.o.title = `Magnetisation along the field, ψ = ${s.psi}°`;
      lp.setRange([-s.hmax, s.hmax], [-1.1, 1.1]); lp.clear();
      lp.line(hs.slice(0, half), m.slice(0, half), { color: C.cyan, width: 3 });
      lp.line(hs.slice(half), m.slice(half), { color: C.pink, width: 3, dash: "6 4" });
      lp.legend([{ label: "decreasing field", color: C.cyan }, { label: "increasing field", color: C.pink, dash: "6 4" }], "tl");
    } else {
      ap.clear();
      ap.poly(a.map((t) => Math.cos(t) ** 3), a.map((t) => Math.sin(t) ** 3), { fill: "rgba(122,79,176,.08)", color: C.violet, width: 3 });
      ap.line([-s.hmax * Math.cos(r), s.hmax * Math.cos(r)], [-s.hmax * Math.sin(r), s.hmax * Math.sin(r)], { color: C.amber, width: 2, dash: "2 3" });
      if (isFinite(hsw)) for (const sg of [1, -1]) ap.point(sg * hsw * Math.cos(r), sg * hsw * Math.sin(r), { size: 5.5, color: C.pink });
      ap.legend([{ label: "astroid h_∥^{2/3} + h_⊥^{2/3} = 1", color: C.violet }, { label: "field path", color: C.amber, dash: "2 3" }, ...(isFinite(hsw) ? [{ label: "switching points", color: C.pink }] : [])], "tl");
    }
    const k = m.slice(0, half).findIndex((v) => v < 0), cross = k >= 0 ? hs[k] : NaN;
    stats(st, [["Switching field", isFinite(hsw) ? `${hsw.toFixed(3)} H_K` : "none (hard axis)", "astroid formula"], ["Coercivity", isFinite(cross) ? `${Math.abs(cross).toFixed(3)} H_K` : "—", "where m_∥ crosses zero"], ["Remanence", Math.cos(r).toFixed(3), "cos ψ"]]);
  }
  draw();
}
