// Hidden-variable sandbox: write the CHSH answer sheets yourself and see why shared instructions cap the game at 75%.
import { C, Plot, controls, el, note, seg, slider, stats, tabs, verdict } from "../kit";

const PAIRS: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
const wins = (s: number[]) => PAIRS.reduce((w, [x, y]) => w + (((s[x] ^ s[2 + y]) === (x & y)) ? 1 : 0), 0);
const ALL = Array.from({ length: 16 }, (_, k) => [(k >> 3) & 1, (k >> 2) & 1, (k >> 1) & 1, k & 1]);
const QWIN = Math.cos(Math.PI / 8) ** 2;

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Design one answer sheet", "Mix sheets with shared randomness"]);

  {
    el("p", "labnote", p1, "Fix Alice's answer to each question and Bob's answer to each question in advance, as a pair of sealed envelopes would.");
    const s = [0, 0, 0, 0];
    const row = controls(p1);
    ["Alice, if x = 0", "Alice, if x = 1", "Bob, if y = 0", "Bob, if y = 1"].forEach((lab, i) => seg(row, lab, [0, 1], 0, (v) => { s[i] = v; draw(); }));
    const tbl = el("div", "", p1), st = el("div", "", p1), vd = el("div", "", p1);
    const bp = new Plot(p1, { w: 760, h: 300, x: [-0.6, 15.6], y: [-3, 3.3], title: "CHSH value S of all 16 answer sheets (a₀a₁b₀b₁)", xTicks: ALL.map((b, i) => ({ v: i, label: b.join("") })), yTicks: 1 });
    function draw() {
      let w = 0;
      const rows = PAIRS.map(([x, y]) => {
        const a = s[x], b = s[2 + y], ok = (a ^ b) === (x & y);
        w += ok ? 1 : 0;
        return `<tr><td>${x}</td><td>${y}</td><td>${a}</td><td>${b}</td><td>${x & y ? "differ" : "agree"}</td><td style="color:${ok ? C.green : C.red};font-weight:600">${ok ? "win" : "lose"}</td></tr>`;
      });
      tbl.innerHTML = `<table class="res"><tr><th>x</th><th>y</th><th>a</th><th>b</th><th>must</th><th>result</th></tr>${rows.join("")}</table>`;
      stats(st, [["wins", `${w} of 4`, "each question pair equally likely"], ["win rate", `${(100 * w) / 4}%`, "classical maximum 75%"], ["CHSH S", `${2 * w - 4 >= 0 ? "+" : "−"}${Math.abs(2 * w - 4)}`, "always ±2 for an answer sheet"]]);
      if (w === 4) verdict(vd, "win", "Four wins? That is impossible; please report a bug!");
      else verdict(vd, "info", "Whatever you choose, at least one of the four rounds is lost. Adding the four winning conditions modulo 2 gives 0 = 1.");
      const cur = s.join("");
      bp.clear();
      bp.bars(ALL.map((_, i) => i), ALL.map((b) => 2 * wins(b) - 4), { colors: ALL.map((b) => (b.join("") === cur ? C.amber : C.grey)) });
      bp.hline(2, { color: C.text, label: "local bound 2" });
      bp.hline(2 * Math.SQRT2, { color: C.pink, dash: "2 3", label: "quantum 2√2" });
    }
    draw();
  }

  {
    el("p", "labnote", p2, "Now let a shared random number λ pick which answer sheet to use each round. Choose the weights.");
    const sheets = ["0000", "0001", "0110", "1111", "0011", "1010"];
    const w = [5, 0, 3, 2, 0, 1];
    let rounds = 2000;
    const row = controls(p2);
    sheets.forEach((sh, i) => slider(row, `sheet ${sh}`, 0, 10, 1, w[i], (v) => { w[i] = v; draw(); }));
    const row2 = controls(p2);
    slider(row2, "Rounds", 100, 5000, 100, rounds, (v) => { rounds = v; draw(); });
    const pl = new Plot(p2, { w: 760, h: 340, x: [1, 2000], y: [0.4, 1], title: "Running win rate", xLabel: "round" });
    const st = el("div", "", p2);
    note(p2, "A mixture is an average, and an average can never beat its best ingredient. Since every answer sheet wins at most 3 of 4 rounds, shared randomness stays at or below 75%. The blue curve, sampled from the quantum prediction, does not.");
    const sh = sheets.map((x) => x.split("").map(Number));
    function draw() {
      const tot = w.reduce((a, b) => a + b, 0) || 1;
      const pw = w.map((v) => v / tot);
      if (w.every((v) => v === 0)) pw[0] = 1;
      const cum = pw.map((_, i) => pw.slice(0, i + 1).reduce((a, b) => a + b, 0));
      let win = 0, qwin = 0;
      const run: number[] = [], qrun: number[] = [], xs: number[] = [];
      const step = Math.max(1, Math.floor(rounds / 600));
      for (let r = 1; r <= rounds; r++) {
        const u = Math.random(); const lam = cum.findIndex((c) => u <= c);
        const x = Math.random() < 0.5 ? 0 : 1, y = Math.random() < 0.5 ? 0 : 1;
        if (((sh[lam][x] ^ sh[lam][2 + y]) === (x & y))) win++;
        if (Math.random() < QWIN) qwin++;
        if (r % step === 0 || r === rounds) { xs.push(r); run.push(win / r); qrun.push(qwin / r); }
      }
      pl.setRange([1, rounds], [0.4, 1]); pl.clear();
      pl.hline(0.75, { color: C.text, label: "75% ceiling" });
      pl.hline(QWIN, { color: C.cyan, dash: "2 3", label: "85.4%" });
      pl.line(xs, run, { color: C.amber, width: 2.5 });
      pl.line(xs, qrun, { color: C.cyan, width: 2 });
      pl.legend([{ label: "your mixture", color: C.amber }, { label: "entangled pair", color: C.cyan }]);
      const expected = pw.reduce((a, p, i) => a + (p * wins(sh[i])) / 4, 0);
      stats(st, [["expected win rate", `${(100 * expected).toFixed(1)}%`, "a weighted average of sheets"], ["observed", `${((100 * win) / rounds).toFixed(1)}%`, `${rounds} rounds`], ["entangled pair", `${((100 * qwin) / rounds).toFixed(1)}%`, "Born rule"]]);
    }
    draw();
  }
}
