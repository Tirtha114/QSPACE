// Repetition code: detect and fix bit-flip errors without measuring the data.
import { C, Plot, bench, controls, el, linspace, note, rng, seg, slider, stats, tabs, verdict } from "../kit";

const comb = (n: number, k: number) => { let c = 1; for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1); return c; };
const pLog = (d: number, q: number) => { let s = 0; for (let k = Math.floor(d / 2) + 1; k <= d; k++) s += comb(d, k) * q ** k * (1 - q) ** (d - k); return s; };

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Syndrome decoder", "Logical error rate"]);
  {
    const s = { bit: 0, errs: new Set<number>() };
    const rig = bench(p1, () => import("../scenes/cryostat"), { q: [0, 0, 0], bad: [false, false, false], big: "|000⟩", small: "", ok: true }, { title: "Three physical qubits, one logical bit", line: "Blue is 0, pink is 1, amber marks a flipped qubit." });
    const row = controls(p1);
    seg(row, "Logical bit", [0, 1], 0, (v) => { s.bit = v; draw(); });
    const box = el("div", "ctl", row);
    el("span", "ctl-l", box, "Flip these physical qubits (X errors)");
    const chips = el("div", "chipset", box);
    const btns = [1, 2, 3].map((q) => { const b = el("button", "", chips, `${q}`); b.type = "button"; b.addEventListener("click", (ev) => { ev.preventDefault(); s.errs.has(q) ? s.errs.delete(q) : s.errs.add(q); draw(); }); return b; });
    const st = el("div", "", p1), vd = el("div", "", p1);
    function draw() {
      btns.forEach((b, i) => b.classList.toggle("on", s.errs.has(i + 1)));
      const errs = [...s.errs].sort(), code = [s.bit, s.bit, s.bit], noisy = code.map((b, i) => b ^ (s.errs.has(i + 1) ? 1 : 0));
      const s1 = noisy[0] ^ noisy[1], s2 = noisy[1] ^ noisy[2], fix = ({ "00": 0, "10": 1, "11": 2, "01": 3 } as Record<string, number>)[`${s1}${s2}`];
      const corr = noisy.slice(); rig.set({ q: noisy, bad: noisy.map((b, i) => b !== code[i]), big: `|${noisy.join("")}⟩`, small: `parity checks read ${s1}${s2}`, ok: (fix ? noisy.map((b, i) => (i === fix - 1 ? 1 - b : b)) : noisy)[0] === s.bit });
      if (fix) corr[fix - 1] ^= 1;
      stats(st, [["Encoded", `|${code.join("")}⟩`, "|ψ⟩ → |bbb⟩ with two CNOTs"], ["After noise", `|${noisy.join("")}⟩`, `errors on ${errs.length ? `[${errs.join(", ")}]` : "none"}`], ["Syndrome Z₁Z₂, Z₂Z₃", `${s1}${s2}`, "parity checks only, data stays hidden"], ["Correction", fix ? `X on q${fix}` : "none", ""], ["Recovered", `|${corr.join("")}⟩`, ""]]);
      if (corr[0] === s.bit) verdict(vd, "win", `Logical bit ${s.bit} recovered.${errs.length === 1 ? " The code corrected the single error." : ""}`);
      else verdict(vd, "lose", `Logical error! With ${errs.length} flips the majority is wrong, so the decoder 'corrects' towards the wrong codeword. A distance-3 code fixes only one error.`);
    }
    draw();
  }
  {
    let p = 0.1;
    slider(controls(p2), "Physical error probability p", 0, 0.5, 0.005, p, (v) => { p = v; draw(); }, (v) => v.toFixed(3));
    const pl = new Plot(p2, { w: 760, h: 380, x: [0, 0.5], y: [1e-8, 1], yLog: true, title: "Logical error rate of the repetition code", xLabel: "physical p", yLabel: "logical p_L" });
    const st = el("div", "", p2);
    note(p2, "Below the break-even point (p = ½ for this code) adding qubits suppresses errors exponentially. That is the threshold idea behind surface codes, whose threshold is roughly 1% for realistic noise.");
    const pp = linspace(0, 0.5, 300), D: [number, string][] = [[3, C.cyan], [5, C.violet], [7, C.pink], [11, C.amber]], r = rng(2024);
    function draw() {
      pl.clear();
      pl.line(pp, pp, { color: C.muted, width: 2, dash: "2 3" });
      for (const [d, col] of D) pl.line(pp, pp.map((q) => pLog(d, q)), { color: col, width: 3 });
      pl.vline(p, { color: C.text, dash: "" });
      pl.legend([{ label: "unprotected", color: C.muted, dash: "2 3" }, ...D.map(([d, c]) => ({ label: `distance ${d}`, color: c }))], "tl");
      const shots = 20000;
      let bad = 0;
      for (let i = 0; i < shots; i++) if ((r() < p ? 1 : 0) + (r() < p ? 1 : 0) + (r() < p ? 1 : 0) >= 2) bad++;
      const an = 3 * p * p - 2 * p ** 3;
      stats(st, [["Analytic (d=3)", `${(100 * an).toFixed(4)}%`, "3p² − 2p³"], ["Monte Carlo (d=3)", `${((100 * bad) / shots).toFixed(4)}%`, `${shots.toLocaleString("en")} trials`], ["Gain", p > 0 ? `${(p / Math.max(an, 1e-12)).toFixed(1)}×` : "∞", "vs unprotected"]]);
    }
    draw();
  }
}
