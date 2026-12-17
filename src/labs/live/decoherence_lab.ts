// Decoherence: how an environment turns a superposition into a classical mixture (T₁ and T₂ on the Bloch sphere).
import { C, Plot, type V3, View3D, cols, controls, el, linspace, note, slider, stats, tabs } from "../kit";

const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
const grad = (t: number) => (t < 0.5 ? mix([209, 73, 91], [217, 142, 43], t * 2) : mix([217, 142, 43], [31, 111, 168], (t - 0.5) * 2));

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { T1: 20, T2: 8, th: 90, now: 4 };
  const row = controls(p);
  slider(row, "T₁: energy relaxation time", 1, 50, 0.5, s.T1, (v) => { s.T1 = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "T₂: phase-coherence time (at most 2T₁)", 0.5, 100, 0.5, s.T2, (v) => { s.T2 = v; draw(); }, (v) => v.toFixed(1));
  slider(row, "Starting angle from |0⟩", 0, 180, 1, s.th, (v) => { s.th = v; draw(); }, (v) => `${v}°`);
  const row2 = controls(p);
  const now = slider(row2, "Look at time t", 0, 60, 0.1, s.now, (v) => { s.now = v; draw(); }, (v) => v.toFixed(1));
  const [L, R] = cols(p, [1.15, 1]);
  const v3 = new View3D(L, 440);
  const rho = el("div", "", R), st = el("div", "", R);
  const pl = new Plot(p, { w: 760, h: 330, x: [0, 60], y: [0, 1.05], title: "Density-matrix elements over time", xLabel: "time" });
  note(p, "The spiral is precession about Z combined with decay. Off-diagonal coherences vanish on the T₂ timescale and the populations relax towards |0⟩ on the T₁ timescale. Decoherence explains why interference becomes unobservable. It does <b>not</b> by itself explain why one definite outcome occurs, which is why the measurement problem is still debated.");
  let lastMax = 0;
  function draw() {
    const T1 = s.T1, T2 = Math.min(s.T2, 2 * T1), th0 = (s.th * Math.PI) / 180, w = 0.6, tmax = 3 * T1;
    if (tmax !== lastMax) { lastMax = tmax; const inp = now.el.querySelector("input")!; inp.max = String(tmax); if (s.now > tmax) { s.now = tmax / 2; } now.set(+s.now.toFixed(1)); }
    const t = linspace(0, tmax, 500);
    const x = t.map((u) => Math.sin(th0) * Math.cos(w * u) * Math.exp(-u / T2));
    const y = t.map((u) => Math.sin(th0) * Math.sin(w * u) * Math.exp(-u / T2));
    const z = t.map((u) => 1 - (1 - Math.cos(th0)) * Math.exp(-u / T1));
    const coh = x.map((v, i) => Math.hypot(v, y[i]) / 2), pur = x.map((v, i) => 0.5 * (1 + v * v + y[i] ** 2 + z[i] ** 2));
    let k = 0; for (let i = 0; i < t.length; i++) if (Math.abs(t[i] - s.now) < Math.abs(t[k] - s.now)) k = i;
    v3.clear();
    for (const [lab, vec] of [["|0⟩", [0, 0, 1.28]], ["|1⟩", [0, 0, -1.28]], ["|+⟩", [1.33, 0, 0]], ["|+i⟩", [0, 1.33, 0]]] as [string, V3][]) v3.text(vec, lab, C.text, 13);
    for (let i = 0; i < t.length - 1; i += 2) v3.line([[x[i], y[i], z[i]], [x[i + 2] ?? x[i + 1], y[i + 2] ?? y[i + 1], z[i + 2] ?? z[i + 1]]], grad(i / t.length), 3.5);
    v3.arrow([0, 0, 0], [x[k], y[k], z[k]], C.amber, 4);
    v3.points([[x[0], y[0], z[0]]], C.pink, 5);
    v3.text([x[0], y[0], z[0] + 0.12], "start", C.text, 12);
    v3.draw();
    const r00 = (1 + z[k]) / 2, r11 = (1 - z[k]) / 2, re = x[k] / 2, im = -y[k] / 2, mag = Math.hypot(re, im);
    const cell = (v: number, txt: string) => `<td style="background:rgba(31,111,168,${0.85 * v});color:${v > 0.55 ? "#fff" : "#1b1f24"};font-weight:600;padding:14px">${txt}</td>`;
    const cf = (a: number, b: number) => `${a >= 0 ? "+" : "−"}${Math.abs(a).toFixed(2)}${b >= 0 ? "+" : "−"}${Math.abs(b).toFixed(2)}i`;
    rho.innerHTML = `<p class="labnote" style="margin:0 0 4px"><b>ρ at t = ${t[k].toFixed(1)}</b></p><table class="res"><tr><th></th><th>|0⟩</th><th>|1⟩</th></tr><tr><th>⟨0|</th>${cell(r00, r00.toFixed(2))}${cell(mag, cf(re, im))}</tr><tr><th>⟨1|</th>${cell(mag, cf(re, -im))}${cell(r11, r11.toFixed(2))}</tr></table>`;
    stats(st, [["coherence |ρ₀₁|", coh[k].toFixed(3), "dies on the T₂ timescale"], ["purity Tr ρ²", pur[k].toFixed(3), "1 = pure, ½ = fully mixed"]]);
    pl.setRange([0, tmax], [0, 1.05]); pl.clear();
    pl.line(t, coh, { color: C.cyan, width: 3 }); pl.line(t, pur, { color: C.pink, width: 3 }); pl.line(t, z.map((v) => (1 + v) / 2), { color: C.amber, width: 3 });
    pl.vline(t[k], { color: C.text, dash: "2 3" });
    pl.vline(T2, { color: C.cyan, label: "T₂" }); pl.vline(T1, { color: C.amber, label: "T₁" });
    pl.legend([{ label: "coherence |ρ₀₁|", color: C.cyan }, { label: "purity Tr ρ²", color: C.pink }, { label: "population ρ₀₀", color: C.amber }]);
  }
  draw();
}
