// Antidistinguishability: three overlapping states can never be told apart, but at the trine one can always be ruled out.
import { C, type V3, View3D, button, cols, controls, el, slider, stats, tabs, verdict } from "../kit";

const SUB = "₀₁₂";
const COLS = [C.pink, C.amber, C.green];
/** P[k][j]: probability of outcome k ("not ψk") given prepared state j */
const probs = (beta: number) => { const sb = Math.sin((beta * Math.PI) / 180); return [0, 1, 2].map((k) => [0, 1, 2].map((j) => (1 - sb * Math.cos((2 * Math.PI * (k - j)) / 3)) / 3)); };
const sample = (p: number[]) => { const u = Math.random(); return u < p[0] ? 0 : u < p[0] + p[1] ? 1 : 2; };

export function mount(root: HTMLElement) {
  el("p", "labnote", root, "Three qubit states |ψ₀⟩, |ψ₁⟩, |ψ₂⟩ sit on a cone at angle β from the north pole of the Bloch sphere. The measurement has three outcomes, and outcome k is a claim that the state was <b>not</b> |ψ<sub>k</sub>⟩. When β = 90° you get the <i>trine</i> states, which are antidistinguishable: the claim is never wrong. This is the same property the PBR theorem uses to argue that the quantum state is real.").style.padding = "0 24px";
  const g = { beta: 90, score: 0, total: 0 };
  const [p1, p2] = tabs(root, ["Measurement lab", "You be the excluder"], (i) => { if (i === 1) game(); });
  {
    const row = controls(p1);
    slider(row, "Cone angle β (90° gives the trine)", 0, 90, 1, g.beta, (v) => { g.beta = v; draw(); }, (v) => `${v}°`);
    const [L, R] = cols(p1, [1.1, 1]);
    const v3 = new View3D(L, 380);
    const tbl = el("div", "", R);
    const st = el("div", "", p1), vd = el("div", "", p1);
    const row2 = controls(p1);
    let shots = 3000;
    slider(row2, "Shots for an experimental run", 100, 20000, 100, shots, (v) => (shots = v));
    const cap = el("p", "labnote", p1);
    button(el("div", "btnrow", p1), "Run experiment", () => {
      const P = probs(g.beta);
      let bad = 0;
      for (let k = 0; k < shots; k++) { const j = Math.floor(Math.random() * 3); if (sample([P[0][j], P[1][j], P[2][j]]) === j) bad++; }
      cap.textContent = `Last experiment (β = ${g.beta}°): ${shots} shots, ${bad} wrong exclusions → empirical error ${((100 * bad) / shots).toFixed(2)}%, success ${(100 - (100 * bad) / shots).toFixed(2)}%.`;
    });
    function draw() {
      const b = (g.beta * Math.PI) / 180, P = probs(g.beta), sb = Math.sin(b), cb = Math.cos(b);
      v3.clear();
      for (let j = 0; j < 3; j++) {
        const ph = (2 * Math.PI * j) / 3, tip: V3 = [sb * Math.cos(ph), sb * Math.sin(ph), cb];
        v3.arrow([0, 0, 0], tip, COLS[j], 4, `ψ${SUB[j]}`);
        v3.line([[0, 0, 0], [-Math.cos(ph), -Math.sin(ph), 0]], COLS[j], 2, [6, 5]);
      }
      v3.draw();
      tbl.innerHTML = `<table class="res"><tr><th>outcome ↓ / prepared →</th>${[0, 1, 2].map((j) => `<th>|ψ${SUB[j]}⟩</th>`).join("")}</tr>${P.map((rw, k) => `<tr><td style="text-align:left">outcome ${k}<br><small style="color:var(--muted)">not ψ${SUB[k]}</small></td>${rw.map((v, j) => `<td style="background:rgba(31,111,168,${(v / 0.7) * 0.85});color:${v > 0.4 ? "#fff" : "#1b1f24"};font-weight:${j === k ? 700 : 500}">${v.toFixed(3)}</td>`).join("")}</tr>`).join("")}</table><p class="labnote">P(outcome | prepared). The diagonal is the error.</p>`;
      const err = P[0][0], overlap = (1 + cb * cb - (sb * sb) / 2) / 2;
      stats(st, [["Exclusion error", `${(100 * err).toFixed(2)}%`, "P(outcome k | ψₖ)"], ["Pairwise overlap", overlap.toFixed(3), "|⟨ψⱼ|ψₖ⟩|², 1/4 at the trine"], ["Antidistinguishable?", err < 1e-9 ? "Yes ✓" : "No ✗", ""]]);
      if (err < 1e-9) verdict(vd, "win", "<b>Perfect exclusion.</b> The states overlap (no measurement can tell them apart), yet every outcome rules one of them out with certainty.");
      else verdict(vd, "info", "With β &lt; 90° the states overlap by more than 1/4. By the Caves–Fuchs–Schack criterion they are not antidistinguishable by <i>any</i> measurement, so some error is unavoidable.");
    }
    draw();
  }
  const box = el("div", "", p2);
  function game() {
    box.innerHTML = "";
    el("p", "labnote", box, `Current cone angle: <b>β = ${g.beta}°</b> (change it in the lab tab). A hidden state is prepared and measured. From the outcome, pick a state to <b>rule out</b>.`);
    stats(el("div", "", box), [["Score", `${g.score}/${g.total}`, "correct exclusions"]]);
    button(el("div", "btnrow", box), "Prepare & measure a hidden state", () => {
      const j = Math.floor(Math.random() * 3), P = probs(g.beta), k = sample([P[0][j], P[1][j], P[2][j]]);
      game();
      verdict(el("div", "", box), "info", `The detector clicked: <b>outcome ${k}</b>. Which state do you rule out?`);
      const br = el("div", "btnrow", box); br.style.marginTop = "10px";
      const res = el("div", "", box);
      const btns = [0, 1, 2].map((i) => button(br, `Not |ψ${SUB[i]}⟩`, () => {
        btns.forEach((b) => (b.disabled = true));
        g.total++; if (i !== j) g.score++;
        if (i !== j) verdict(res, "win", `Correct. The state was |ψ${SUB[j]}⟩, so ruling out |ψ${SUB[i]}⟩ was right.${i !== k ? " Tip: always rule out the state matching the outcome number." : ""}`);
        else verdict(res, "lose", `Oops, it really was |ψ${SUB[j]}⟩.${i === k ? " With β &lt; 90° even the best rule sometimes fails." : " Ruling out the state matching the outcome number never fails at the trine."}`);
        (box.querySelector(".stats") as HTMLElement).innerHTML = `<div class="stat"><b>Score</b><span>${g.score}/${g.total}</span><small>correct exclusions</small></div>`;
      }));
    }, true);
  }
  game();
}
