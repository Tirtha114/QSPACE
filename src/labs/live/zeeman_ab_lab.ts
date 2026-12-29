// Zeeman and Aharonov–Bohm: hydrogen's 2p levels from weak to strong field, and a phase from a field the electron never meets.
import { C, Plot, bench, cols, controls, el, linspace, note, rng, gauss, slider, stats, tabs, verdict } from "../kit";
import { symEig } from "../qm";

const MU_B = 57.88; // μeV per tesla
const XI = 45.3 / 1.5; // hydrogen 2p spin–orbit constant (μeV): 2p3/2 − 2p1/2 = (3/2)ξ = 45.3 μeV
const BASIS: [number, number][] = [];
for (const ml of [1, 0, -1]) for (const ms of [0.5, -0.5]) BASIS.push([ml, ms]);

/** ξ L·S + μ_B B (L_z + 2 S_z) in the |m_l, m_s⟩ basis (μeV). */
function zeemanH(B: number) {
  const H = BASIS.map(() => BASIS.map(() => 0));
  BASIS.forEach(([ml, ms], i) => {
    H[i][i] = XI * ml * ms + MU_B * B * (ml + 2 * ms);
    BASIS.forEach(([ml2, ms2], j) => {
      if (ml2 === ml + 1 && ms2 === ms - 1) H[j][i] += 0.5 * XI * Math.sqrt(2 - ml * (ml + 1)); // L+ S−
      if (ml2 === ml - 1 && ms2 === ms + 1) H[j][i] += 0.5 * XI * Math.sqrt(2 - ml * (ml - 1)); // L− S+
    });
  });
  return H;
}
const MJ_COL: Record<string, string> = { "1.5": C.pink, "0.5": C.violet, "-0.5": C.cyan, "-1.5": C.green };
const MJ_NAME: Record<string, string> = { "1.5": "m_j = +3⁄2", "0.5": "m_j = +½", "-0.5": "m_j = −½", "-1.5": "m_j = −3⁄2" };
/** Levels grouped by m_j (H is block-diagonal in m_j, and levels inside a block never cross). */
function curves(Bmax = 2, n = 161) {
  const Bs = linspace(0, Bmax, n), out: { mj: number; E: number[] }[] = [];
  for (const m of [1.5, 0.5, -0.5, -1.5]) {
    const idx = BASIS.map(([a, b], i) => (Math.abs(a + b - m) < 1e-9 ? i : -1)).filter((i) => i >= 0);
    const vals = Bs.map((B) => { const H = zeemanH(B); return symEig(idx.map((i) => idx.map((j) => H[i][j]))).E; });
    for (let b = 0; b < idx.length; b++) out.push({ mj: m, E: vals.map((v) => v[b]) });
  }
  return { Bs, out };
}

const sinc = (x: number) => (Math.abs(x) < 1e-12 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
const fringes = (y: number, phi: number, d = 1, lam = 1, L = 10, w = 0.25) => sinc((w * y) / (lam * L)) ** 2 * Math.cos((Math.PI * d * y) / (lam * L) + Math.PI * phi) ** 2;

function abDiagram(phi: number) {
  const t = (x: number, y: number, s: string, col: string = C.muted, it = false) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="11" fill="${col}"${it ? ' font-style="italic"' : ""}>${s}</text>`;
  const r = 9 + 9 * Math.min(1, Math.abs(phi));
  let dots = "";
  if (Math.abs(phi) > 1e-9) for (const [dx, dy] of [[-4, -4], [4, -4], [-4, 4], [4, 4], [0, 0]]) dots += `<circle cx="${330 + (dx * r) / 9}" cy="${115 + (dy * r) / 9}" r="1.4" fill="${C.text}"/>`;
  return `<svg viewBox="0 0 640 230" class="chart" role="img" aria-label="Aharonov–Bohm set-up">
  <rect x="6" y="6" width="628" height="218" rx="14" fill="${C.paper}" stroke="${C.line}"/>
  <circle cx="70" cy="115" r="14" fill="${C.amber}" stroke="${C.text}" stroke-width="1.2"/>${t(70, 152, "electron gun")}
  <rect x="220" y="24" width="10" height="70" rx="2" fill="#3a4048"/><rect x="220" y="103" width="10" height="24" rx="2" fill="#3a4048"/><rect x="220" y="136" width="10" height="70" rx="2" fill="#3a4048"/>
  <path d="M84 115 Q160 98 225 98" fill="none" stroke="${C.cyan}" stroke-width="1.6" opacity=".8"/><path d="M84 115 Q160 131 225 131" fill="none" stroke="${C.cyan}" stroke-width="1.6" opacity=".8"/>
  <path d="M230 98 Q400 70 560 112" fill="none" stroke="${C.cyan}" stroke-width="1.8"/><path d="M230 131 Q400 160 560 112" fill="none" stroke="${C.pink}" stroke-width="1.8"/>
  <circle cx="330" cy="115" r="${r + 6}" fill="#fff" stroke="${C.text}" stroke-width="1.4"/>
  <circle cx="330" cy="115" r="${r}" fill="${phi ? "rgba(217,142,43,0.35)" : "#fff"}" stroke="${C.amber}" stroke-width="1.6"/>${dots}
  ${t(330, 115 + r + 22, `solenoid: Φ = ${phi.toFixed(2)} Φ₀`, C.amber)}${t(330, 50, "B = 0 everywhere the electrons go", C.muted, true)}
  <rect x="560" y="20" width="8" height="190" rx="2" fill="${C.text}"/>${t(600, 215, "screen")}${t(400, 62, "path 1", C.cyan)}${t(400, 176, "path 2", C.pink)}
</svg>`;
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Zeeman → Paschen–Back", "Aharonov–Bohm"]);
  {
    let B = 0.3;
    const rig = bench(p1, () => import("../scenes/zeeman_lamp"), { B, lines: [] as [number, number, number][], xl: 1 }, { title: "Hydrogen lamp in a magnet", line: "Raise the field and the line splits. Lyman-α is ultraviolet, so the colours mark polarisation." });
    slider(controls(p1), "Magnetic field B (tesla)", 0, 2, 0.01, B, (v) => { B = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1.3, 1]);
    const { Bs, out } = curves();
    const lo = Math.min(...out.flatMap((c) => c.E)), hi = Math.max(...out.flatMap((c) => c.E));
    const lp = new Plot(L, { w: 500, h: 470, x: [0, 2], y: [lo - 10, hi + 10], title: "Hydrogen 2p levels in a field", xLabel: "B (tesla)", yLabel: "energy shift (μeV)" });
    const sp = new Plot(R, { w: 400, h: 320, x: [-1, 1], y: [0, 1.1], title: "Lyman-α components", xLabel: "shift (μeV)", yLabel: "relative strength" });
    const st = el("div", "", R), vd = el("div", "", p1);
    function draw() {
      lp.clear();
      const wk = 45.3 / MU_B;
      lp.poly([0, wk, wk, 0], [lo - 10, lo - 10, hi + 10, hi + 10], { fill: "rgba(31,111,168,0.05)" });
      lp.text(wk / 2, lo - 4, "weak field", { size: 11, color: C.cyan });
      for (const c of out) lp.line(Bs, c.E, { color: MJ_COL[String(c.mj)], width: 2.8 });
      // weak-field slopes g_J m_j μ_B B from the fine-structure levels
      for (const [Ej, gj, mjs] of [[XI * 0.5, 4 / 3, [1.5, 0.5, -0.5, -1.5]], [-XI, 2 / 3, [0.5, -0.5]]] as [number, number, number[]][])
        for (const m of mjs) lp.line([0, 0.35], [Ej, Ej + gj * m * MU_B * 0.35], { color: C.text, width: 1, dash: "2 3" });
      lp.vline(B, { color: C.amber, width: 2, dash: "" });
      lp.legend(["1.5", "0.5", "-0.5", "-1.5"].map((k) => ({ label: MJ_NAME[k], color: MJ_COL[k] })), "tl");
      // Lyman-α components: 2p eigenstates → 1s (m_s = ±½); strength = weight of |m_l, m_s⟩ with matching m_s
      const { E: w, V: U } = symEig(zeemanH(B)), lines: [number, number, number][] = [];
      for (let k = 0; k < 6; k++) for (const ms1 of [0.5, -0.5]) {
        const E1 = MU_B * B * 2 * ms1;
        BASIS.forEach(([ml, ms], i) => { if (ms === ms1 && U[i][k] ** 2 > 1e-4) lines.push([w[k] - E1, U[i][k] ** 2, ml]); });
      }
      const xl = Math.max(...lines.map((l) => Math.abs(l[0]))) * 1.15 + 5; rig.set({ B, lines, xl });
      sp.setRange([-xl, xl], [0, 1.1]); sp.clear();
      const POL: [number, string, string][] = [[0, "π (Δm = 0)", C.amber], [1, "σ⁺", C.cyan], [-1, "σ⁻", C.pink]];
      for (const [ml, , col] of POL) for (const l of lines.filter((q) => q[2] === ml)) sp.line([l[0], l[0]], [0, l[1]], { color: col, width: 3.2 });
      sp.legend(POL.map(([, n, c]) => ({ label: n, color: c })));
      const ratio = (MU_B * B) / 45.3, regime = ratio < 0.3 ? "weak (Zeeman)" : ratio > 3 ? "strong (Paschen–Back)" : "intermediate";
      stats(st, [["μ_B B ÷ fine-structure gap", ratio.toFixed(2), regime], ["Distinct lines", String(new Set(lines.map((l) => l[0].toFixed(2))).size), "π and σ components"], ["Fine-structure gap", "45.3 μeV", "2p₃⁄₂ − 2p₁⁄₂"]]);
      if (ratio > 3) verdict(vd, "win", "<b>Paschen–Back.</b> The field is so strong that spin and orbit decouple and precess about B separately: levels go as (m_l + 2m_s)μ_B B, and the spectrum collapses towards the simple 'normal' triplet.");
      else { vd.innerHTML = ""; note(vd, "At weak field the levels fan out with slopes g_J m_j μ_B (dotted): 4⁄3 for 2p₃⁄₂, 2⁄3 for 2p₁⁄₂. Different g-factors make the 'anomalous' Zeeman pattern of many lines. Raise B past about 1 T and the <b>Paschen–Back</b> regime takes over. Levels with the same m_j never cross: they repel."); }
    }
    draw();
  }
  {
    let phi = 0;
    const rig = bench(p2, () => import("../scenes/aharonov"), { phi, ys: [] as number[], I: [] as number[] }, { title: "Aharonov–Bohm interferometer", line: "The field stays inside the solenoid. The electrons never touch it, yet the fringes slide." });
    slider(controls(p2), "Flux in the solenoid Φ / Φ₀", -1, 1, 0.01, phi, (v) => { phi = v; draw(); }, (v) => v.toFixed(2));
    const dia = el("div", "", p2);
    el("p", "labnote", p2, "Two paths pass either side of a long solenoid. Outside it there is no magnetic field, only the vector potential A.");
    const [L, R] = cols(p2, [1.4, 1]);
    const hp = new Plot(L, { w: 520, h: 150, x: [-40, 40], y: [0, 1], title: "Hits on the screen, and fringes", xTicks: false, yTicks: false, grid: false, zero: false });
    const fp = new Plot(L, { w: 520, h: 280, x: [-40, 40], y: [0, 1.05], xLabel: "position on screen", yLabel: "intensity", margin: { l: 52, r: 16, t: 8, b: 46 } });
    const cp = new Plot(R, { w: 380, h: 260, x: [-1, 1], y: [0, 1.05], title: "Centre brightness vs flux", xLabel: "Φ / Φ₀" });
    const st = el("div", "", R);
    note(p2, "The two paths enclose the solenoid, so their phases differ by (e/ħ)∮A·dl = 2πΦ/Φ₀ even though B = 0 along both. The pattern slides by one fringe for every flux quantum. Tonomura's 1986 experiment used a superconducting shield around a tiny toroidal magnet to make sure no field leaked out. The potential A is not just bookkeeping.");
    const y = linspace(-40, 40, 1200), I0 = y.map((v) => fringes(v, 0)), ff = linspace(-1, 1, 401);
    function draw() {
      dia.innerHTML = abDiagram(phi);
      const I = y.map((v) => fringes(v, phi)), cdf: number[] = [];
      I.reduce((a, v, i) => (cdf[i] = a + v), 0); rig.set({ phi, ys: y, I });
      const tot = cdf[cdf.length - 1], r = rng(Math.trunc(1000 * (phi + 2)));
      hp.clear();
      for (let k = 0; k < 2500; k++) {
        const u = r() * tot;
        let a = 0, b = cdf.length - 1;
        while (a < b) { const m = (a + b) >> 1; if (cdf[m] < u) a = m + 1; else b = m; }
        hp.point(y[a] + 0.12 * gauss(r), r(), { size: 1.25, color: C.text, opacity: 0.6, stroke: "none" });
      }
      fp.clear();
      fp.line(y, I0, { color: C.muted, width: 1.4, dash: "2 3" });
      fp.line(y, I, { color: C.cyan, width: 3, fill: "rgba(31,111,168,0.14)" });
      fp.legend([{ label: "no flux", color: C.muted, dash: "2 3" }, { label: "with flux", color: C.cyan }]);
      cp.clear();
      cp.line(ff, ff.map((f) => Math.cos(Math.PI * f) ** 2), { color: C.violet, width: 3 });
      cp.point(phi, Math.cos(Math.PI * phi) ** 2, { size: 6.5, color: C.amber, stroke: C.text });
      stats(st, [["Phase difference", `${(2 * phi).toFixed(2)} π`, "(e/ħ)∮A·dl = 2πΦ/Φ₀"], ["Fringe shift", `${phi.toFixed(2)} fringe`, "one whole fringe per Φ₀ = h/e"]]);
    }
    draw();
  }
}
