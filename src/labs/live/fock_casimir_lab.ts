// Fock space and Casimir: fill field modes with quanta one a† at a time, then watch zero-point energy pull two plates together.
import { C, Plot, bench, button, cols, controls, el, linspace, note, seg, slider, stats, tabs, toggle } from "../kit";
import { gfmt } from "../qft";

function fockSvg(occ: number[], fermions: boolean) {
  const W = 640, H = 230;
  let b = `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="14" fill="${C.paper}" stroke="${C.line}"/>`;
  occ.forEach((n, i) => {
    const cx = 60 + (i * (W - 120)) / (occ.length - 1);
    b += `<text x="${cx}" y="${H - 18}" text-anchor="middle" font-size="12" fill="${C.muted}">k = ${i + 1}</text><text x="${cx}" y="${H - 34}" text-anchor="middle" font-size="10" font-style="italic" fill="${C.muted}">ω = ${i + 1}</text>`;
    for (let l = 0; l < 5; l++) { const y = H - 52 - l * 30, on = l < n; b += `<line x1="${cx - 24}" y1="${y}" x2="${cx + 24}" y2="${y}" stroke="${on ? C.cyan : "#d4cfc2"}" stroke-width="${on ? 2 : 1.2}"/>`; }
    for (let q = 0; q < n; q++) b += `<circle cx="${cx}" cy="${H - 60 - q * 30}" r="7" fill="${fermions ? C.pink : C.violet}" stroke="${C.text}" stroke-width="1.2"/>`;
    if (n > 4) b += `<text x="${cx}" y="26" text-anchor="middle" font-size="12" font-weight="600" fill="${C.violet}">n = ${n}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Occupation of six field modes">${b}</svg>`;
}
const HBAR_C = 1.054571817e-34 * 2.99792458e8;
const pressure = (dnm: number) => (Math.PI ** 2 * HBAR_C) / (240 * (dnm * 1e-9) ** 4);

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Fock space builder", "Casimir effect"], (i) => { if (i === 1) drawC(); });
  {
    const s = { occ: [1, 0, 2, 0, 0, 0], amp: 1, ferm: false };
    const strings = bench(p1, () => import("../scenes/modes"), { occ: s.occ, amp: 1, ferm: false, id: 0 }, { title: "Six modes of a field", line: "Each string is one wave that fits. Every quantum (ball) makes it swing more. Even an empty one is never quite still." });
    toggle(controls(p1), "Fermions (Pauli: at most one per mode)", false, (v) => { s.ferm = v; if (v) s.occ = s.occ.map((n) => Math.min(n, 1)); draw(); });
    // one column of a† / a buttons per mode
    const grid = el("div", "", p1);
    grid.style.cssText = "display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin:6px 0";
    for (let i = 0; i < 6; i++) {
      const c = el("div", "", grid);
      c.style.cssText = "display:flex;flex-direction:column;gap:4px";
      button(c, `a†${i + 1}`, () => { if (s.ferm && s.occ[i] >= 1) s.amp = 0; else { s.occ[i]++; s.amp = Math.sqrt(s.occ[i]); } draw(); }, true);
      button(c, `a${i + 1}`, () => { if (s.occ[i] > 0) { s.amp = Math.sqrt(s.occ[i]); s.occ[i]--; } else s.amp = 0; draw(); });
    }
    const svg = el("div", "", p1);
    el("p", "labnote", p1, "Each column is one field mode (a standing wave with k = 1…6); each dot is one quantum in it. A 'particle' is just an excitation of a mode.");
    const st = el("div", "", p1);
    button(el("div", "btnrow", p1), "Reset to vacuum", () => { s.occ = [0, 0, 0, 0, 0, 0]; s.amp = 1; draw(); });
    const nt = note(p1, "");
    function draw() {
      strings.set({ occ: [...s.occ], amp: s.amp, ferm: s.ferm }); svg.innerHTML = fockSvg(s.occ, s.ferm);
      stats(st, [["State", `|${s.occ.join(" ")}⟩`, "occupation numbers n₁ … n₆"], ["Energy above vacuum", `${s.occ.reduce((a, n, i) => a + (i + 1) * n, 0)} ħω₁`, "Σ nₖ ωₖ"], ["Number of quanta", String(s.occ.reduce((a, n) => a + n, 0)), "eigenvalue of N = Σ a†a"], ["Last operator's factor", s.amp.toFixed(3), "a†|n⟩ = √(n+1)|n+1⟩, a|n⟩ = √n|n−1⟩; 0 means the state was destroyed"]]);
      nt.innerHTML = s.ferm ? "With fermions a mode holds at most one quantum: pressing a† twice gives zero, because (a†)² = 0 follows from the anticommutator {a, a†} = 1. That is the Pauli exclusion principle, built into the field."
        : "Bosons pile up freely: a mode with n quanta is the nth level of a harmonic oscillator, and each a† multiplies the amplitude by √(n+1). That √(n+1) is why lasers work: emission into an already crowded mode is enhanced (stimulated emission).";
    }
    draw();
  }
  const c = { d: 100, lam: 20 };
  const rig = bench(p2, () => import("../scenes/casimir"), { d: c.d, P: 0 }, { title: "Two gold plates in empty space", line: "Between them only waves that fit are allowed. The missing ones pull the plates together." });
  const row = controls(p2);
  slider(row, "Plate separation d (nm)", 10, 1000, 10, c.d, (v) => { c.d = v; drawC(); });
  seg(row, "Cutoff Λ (for the 1D demonstration)", [5, 10, 20, 50, 100], c.lam, (v) => { c.lam = v; drawC(); });
  const [L, R] = cols(p2, [1.2, 1]);
  const ep = new Plot(L, { w: 460, h: 420, x: [0.3, 3], y: [-1.2, 0.2], title: "Zero-point energy between plates, bulk removed", xLabel: "separation d", yLabel: "energy (1D, ħ = c = 1)" });
  const pp = new Plot(R, { w: 400, h: 420, x: [10, 1000], y: [1e-3, 1e7], xLog: true, yLog: true, title: "Casimir pressure, real plates", xLabel: "d (nm)", yLabel: "pressure (Pa)" });
  const st = el("div", "", p2);
  note(p2, "Between the plates only modes that fit are allowed (ωₙ = nπ/d); outside, all are. Each mode carries ½ħω even when empty. Both sums are infinite, but their <b>difference</b> is finite and independent of the cutoff: every curve on the left settles onto −π/24d as Λ grows. Its slope is an attractive force, measured by Lamoreaux (1997) and Mohideen (1998) to a few per cent.");
  const dd = linspace(0.3, 3, 200), dn = Array.from({ length: 200 }, (_, i) => 10 ** (1 + (2 * i) / 199));
  const CUT: [number, string][] = [[5, "#b9c9d8"], [10, "#8fb0cc"], [20, "#5b8fbb"], [50, C.cyan], [100, C.violet]];
  function drawC() {
    if (!p2.classList.contains("on")) return;
    ep.clear();
    for (const [L_, col] of CUT) ep.line(dd, dd.map((d) => { const s = Math.PI / (d * L_); return (Math.PI / (2 * d)) * Math.exp(-s) / (1 - Math.exp(-s)) ** 2 - (L_ * L_ * d) / (2 * Math.PI); }), { color: col, width: L_ === c.lam ? 3 : 1.4 });
    ep.line(dd, dd.map((d) => -Math.PI / (24 * d)), { color: C.amber, width: 3, dash: "6 4" });
    ep.legend([...CUT.map(([L_, col]) => ({ label: `Λ = ${L_}`, color: col })), { label: "−π/24d", color: C.amber, dash: "6 4" }]);
    const P = pressure(c.d); rig.set({ d: c.d, P });
    pp.clear();
    pp.hline(101325, { color: C.muted, dash: "2 3", label: "1 atmosphere", anchor: "end" });
    pp.line(dn, dn.map(pressure), { color: C.violet, width: 3 });
    pp.point(c.d, P, { size: 6.5, color: C.amber, stroke: C.text });
    stats(st, [["Pressure at d", `${gfmt(P, 3)} Pa`, "π²ħc / 240d⁴, attractive"], ["Compare", `${gfmt(P / 101325, 2)} atm`, "huge at 10 nm, tiny at 1 μm"], ["Hidden sum", "Σ n → −1/12", "Σ n e^(−εn) = 1/ε² − 1/12 + …"]]);
  }
}
