// The CHSH game: play it yourselves, race a classical team against an entangled one, and explore the angles.
import { C, Plot, bench, button, cols, controls, el, note, plane, select, seg, sfmt, slider, stats, tabs, verdict } from "../kit";

const TS = Math.cos(Math.PI / 8) ** 2;
const ri = () => (Math.random() < 0.5 ? 0 : 1);
const SETUP = `<svg viewBox="0 0 760 130" class="chart"><g font-family="Instrument Sans Variable, sans-serif">
<rect x="20" y="30" width="170" height="70" rx="12" fill="#fff" stroke="${C.violet}" stroke-width="2"/><text x="105" y="58" text-anchor="middle" font-size="14" font-weight="600" fill="${C.violet}">Alice</text><text x="105" y="80" text-anchor="middle" font-size="12" fill="#4a5059">gets x, answers a</text>
<rect x="570" y="30" width="170" height="70" rx="12" fill="#fff" stroke="${C.cyan}" stroke-width="2"/><text x="655" y="58" text-anchor="middle" font-size="14" font-weight="600" fill="${C.cyan}">Bob</text><text x="655" y="80" text-anchor="middle" font-size="12" fill="#4a5059">gets y, answers b</text>
<circle cx="380" cy="65" r="20" fill="${C.amber}" stroke="#1b1f24"/><text x="380" y="110" text-anchor="middle" font-size="12" fill="#4a5059">shared Bell pair (quantum team only)</text>
<path d="M360,65 H196" stroke="#1b1f24" stroke-dasharray="5 4"/><path d="M400,65 H564" stroke="#1b1f24" stroke-dasharray="5 4"/>
<text x="380" y="22" text-anchor="middle" font-size="12" fill="#4a5059">win when a ⊕ b = x · y · no talking</text></g></svg>`;

export function mount(root: HTMLElement) {
  const corr = (a: number, b: number) => Math.cos((2 * (a - b) * Math.PI) / 180), grid4 = (a: number[], b: number[]) => a.map((x) => b.map((y) => corr(x, y)));
  const rig = bench(el("div", "lab-top", root), () => import("../scenes/bell"), { a: [0, 45], b: [22.5, -22.5], E: grid4([0, 45], [22.5, -22.5]), eta: 1 }, { title: "The quantum team's equipment", line: "Each round, x and y turn the polarisers. The counters hold the answers a and b." });
  const [p1, p2, p3] = tabs(root, ["Play it yourself", "Classical vs quantum", "Angle explorer"]);

  // ---------- play it yourself ----------
  {
    el("div", "", p1).innerHTML = SETUP;
    const g = { n: 8, x: [] as number[], y: [] as number[], a: [] as number[], b: [] as number[], total: 0, wins: 0 };
    const box = el("div", "", p1);
    const setup = () => {
      box.innerHTML = "";
      el("p", "labnote", box, "A referee sends Alice a random bit <i>x</i> and Bob a random bit <i>y</i>. Without talking, Alice answers <i>a</i> and Bob answers <i>b</i>. They win the round when a ⊕ b = x · y: their answers must <b>differ</b> only when both inputs are 1.");
      const row = controls(box);
      slider(row, "Rounds per game", 1, 20, 1, g.n, (v) => (g.n = v));
      const d = el("details", "", box);
      d.innerHTML = `<summary class="labnote" style="cursor:pointer">Strategy hints (open after your first game!)</summary><ul class="labnote"><li>No classical strategy wins more than <b>75%</b> on average: the four conditions can't all hold at once, since adding them modulo 2 gives 0 = 1.</li><li><i>Always answer 0</i> hits exactly that 75% bound.</li><li>With a shared Bell pair and well-chosen measurement angles, the players win cos²(π/8) ≈ 85.4% of rounds. Try the <b>Classical vs quantum</b> tab.</li></ul>`;
      button(el("div", "btnrow", box), "Deal the inputs", () => { g.x = Array.from({ length: g.n }, ri); g.y = Array.from({ length: g.n }, ri); turn("alice"); }, true);
    };
    const turn = (who: "alice" | "bob") => {
      box.innerHTML = "";
      const isA = who === "alice", inp = isA ? g.x : g.y, out = Array(g.n).fill(0);
      verdict(el("div", "", box), "info", `<b>${isA ? "Alice" : "Bob"}'s turn.</b> ${isA ? "Bob" : "Alice"}, look away! Choose your output <b>${isA ? "a" : "b"}</b> for each round.`);
      const grid = el("div", "ctl-row", box);
      grid.style.marginTop = "12px";
      inp.forEach((v, i) => seg(grid, `Round ${i + 1} · ${isA ? "x" : "y"} = ${v}`, [0, 1], 0, (o) => (out[i] = o)));
      button(el("div", "btnrow", box), isA ? "Lock in Alice's answers" : "Lock in & reveal results", () => {
        if (isA) { g.a = out; turn("bob"); } else { g.b = out; results(); }
      }, true);
    };
    const results = () => {
      box.innerHTML = "";
      const won = g.x.map((x, i) => (g.a[i] ^ g.b[i]) === (x & g.y[i]));
      const w = won.filter(Boolean).length, rate = w / g.n;
      g.total += g.n; g.wins += w;
      const vd = el("div", "", box);
      if (rate > TS) verdict(vd, "win", `<b>${w}/${g.n} rounds won (${Math.round(100 * rate)}%).</b> Above even the quantum limit. Lucky inputs this time; over many rounds no strategy can keep that up.`);
      else if (rate > 0.75) verdict(vd, "win", `<b>${w}/${g.n} rounds won (${Math.round(100 * rate)}%).</b> Beating 75% over a few rounds can be luck. Over many rounds, only quantum players can do it.`);
      else verdict(vd, rate < 0.75 ? "lose" : "info", `<b>${w}/${g.n} rounds won (${Math.round(100 * rate)}%).</b> The classical ceiling is 75%.`);
      el("div", "", box).innerHTML = `<table class="res"><tr><th>Round</th><th>x</th><th>y</th><th>a</th><th>b</th><th>target x·y</th><th>a⊕b</th><th></th></tr>${g.x.map((x, i) => `<tr><td>${i + 1}</td><td>${x}</td><td>${g.y[i]}</td><td>${g.a[i]}</td><td>${g.b[i]}</td><td>${x & g.y[i]}</td><td>${g.a[i] ^ g.b[i]}</td><td>${won[i] ? "✓" : "✗"}</td></tr>`).join("")}</table>`;
      stats(el("div", "", box), [["This game", `${(100 * rate).toFixed(1)}%`, `${w} of ${g.n} rounds`], ["All games", `${((100 * g.wins) / g.total).toFixed(1)}%`, `${g.wins} of ${g.total} rounds`], ["Classical limit", "75.0%", "best possible without entanglement"], ["Quantum limit", `${(100 * TS).toFixed(1)}%`, "Tsirelson bound, cos²(π/8)"]]);
      const br = el("div", "btnrow", box); br.style.marginTop = "12px";
      button(br, "Play again", setup, true);
      button(br, "Reset scoreboard", () => { g.total = 0; g.wins = 0; setup(); });
    };
    setup();
  }

  // ---------- simulation ----------
  {
    const s = { n: 1000, strat: "Always answer 0 (optimal)" };
    const row = controls(p2);
    slider(row, "Number of rounds", 50, 5000, 50, s.n, (v) => (s.n = v));
    select(row, "Classical team's strategy", ["Always answer 0 (optimal)", "Random answers"], s.strat, (v) => (s.strat = v));
    button(el("div", "btnrow", p2), "▶ Run both teams", () => run(), true);
    const pl = new Plot(p2, { w: 760, h: 360, x: [1, 1000], y: [0.4, 1], title: "Running win rate", xLabel: "Round" });
    const st = el("div", "", p2);
    const bp = new Plot(p2, { w: 760, h: 300, x: [-0.6, 3.6], y: [0, 1.05], title: "Win rate for each input pair", xTicks: ["x=0, y=0", "x=0, y=1", "x=1, y=0", "x=1, y=1"].map((l, i) => ({ v: i, label: l })) });
    note(p2, "Notice the pattern: the classical team is perfect on three input pairs and always loses on (1,1). The quantum team spreads its errors evenly, winning each pair about 85% of the time.");
    const A = [0, Math.PI / 4], B = [Math.PI / 8, -Math.PI / 8];
    function run() {
      let wc = 0, wq = 0;
      const xs: number[] = [], rc: number[] = [], rq: number[] = [], pc = [0, 0, 0, 0], pq = [0, 0, 0, 0], cnt = [0, 0, 0, 0];
      const step = Math.max(1, Math.floor(s.n / 600));
      for (let k = 1; k <= s.n; k++) {
        const x = ri(), y = ri();
        const ac = s.strat.startsWith("Always") ? 0 : ri(), bc = s.strat.startsWith("Always") ? 0 : ri();
        const c = (ac ^ bc) === (x & y);
        // quantum: |Φ+⟩ with polariser angles; P(same outcome) = cos²(θA − θB)
        const aq = ri(), same = Math.random() < Math.cos(A[x] - B[y]) ** 2, bq = same ? aq : 1 - aq;
        const q = (aq ^ bq) === (x & y);
        wc += +c; wq += +q; cnt[2 * x + y]++; pc[2 * x + y] += +c; pq[2 * x + y] += +q;
        if (k % step === 0 || k === s.n) { xs.push(k); rc.push(wc / k); rq.push(wq / k); }
      }
      pl.setRange([1, s.n], [0.4, 1]); pl.clear();
      pl.hline(0.75, { color: C.amber, dash: "2 3", label: "Classical bound 75%" });
      pl.hline(TS, { color: C.cyan, dash: "2 3", label: "Tsirelson 85.4%", anchor: "end" });
      pl.line(xs, rc, { color: C.amber, width: 2.5 }); pl.line(xs, rq, { color: C.cyan, width: 2.5 });
      pl.legend([{ label: "Classical team", color: C.amber }, { label: "Quantum team (Bell pair)", color: C.cyan }]);
      stats(st, [["Classical win rate", `${((100 * wc) / s.n).toFixed(2)}%`, s.strat], ["Quantum win rate", `${((100 * wq) / s.n).toFixed(2)}%`, "shared |Φ⁺⟩, angles 0°, 45° / 22.5°, −22.5°"], ["Quantum advantage", `${sfmt((100 * (wq - wc)) / s.n, 1)} pts`, "over the same inputs"]]);
      bp.clear();
      bp.bars([-0.17, 0.83, 1.83, 2.83], pc.map((v, i) => v / (cnt[i] || 1)), { color: C.amber, barWidth: 0.32 });
      bp.bars([0.17, 1.17, 2.17, 3.17], pq.map((v, i) => v / (cnt[i] || 1)), { color: C.cyan, barWidth: 0.32 });
      bp.legend([{ label: "Classical", color: C.amber }, { label: "Quantum", color: C.cyan }]);
    }
    run();
  }

  // ---------- angle explorer ----------
  {
    const s = { a0: 0, a1: 45, b0: 22.5, b1: -22.5 };
    el("p", "labnote", p3, "Alice and Bob share |Φ⁺⟩ and measure linear polarisation at angles α<sub>x</sub> and β<sub>y</sub>. Quantum mechanics predicts the correlation E(x,y) = cos 2(α<sub>x</sub> − β<sub>y</sub>), so S = E₀₀ + E₀₁ + E₁₀ − E₁₁ and P<sub>win</sub> = ½ + S/8.");
    const br = el("div", "btnrow", p3);
    const row = controls(p3);
    const sl = {
      a0: slider(row, "Alice α₀", -90, 90, 0.5, s.a0, (v) => { s.a0 = v; draw(); }, (v) => `${v}°`),
      a1: slider(row, "Alice α₁", -90, 90, 0.5, s.a1, (v) => { s.a1 = v; draw(); }, (v) => `${v}°`),
      b0: slider(row, "Bob β₀", -90, 90, 0.5, s.b0, (v) => { s.b0 = v; draw(); }, (v) => `${v}°`),
      b1: slider(row, "Bob β₁", -90, 90, 0.5, s.b1, (v) => { s.b1 = v; draw(); }, (v) => `${v}°`),
    };
    const set = (a0: number, a1: number, b0: number, b1: number) => { Object.assign(s, { a0, a1, b0, b1 }); sl.a0.set(a0); sl.a1.set(a1); sl.b0.set(b0); sl.b1.set(b1); draw(); };
    button(br, "Tsirelson optimum", () => set(0, 45, 22.5, -22.5));
    button(br, "All aligned", () => set(0, 0, 0, 0));
    button(br, "Random angles", () => set(...([0, 0, 0, 0].map(() => Math.round((Math.random() * 180 - 90) * 2) / 2) as [number, number, number, number])));
    const [L, R] = cols(p3, [1.1, 1]);
    const gauge = el("div", "", L), pol = plane(R, 1.2, "Polariser orientations", 320);
    const vd = el("div", "", p3), st = el("div", "", p3);
    function draw() {
      rig.set({ a: [s.a0, s.a1], b: [s.b0, s.b1], E: grid4([s.a0, s.a1], [s.b0, s.b1]) });
      const E = (a: number, b: number) => Math.cos((2 * (a - b) * Math.PI) / 180);
      const e00 = E(s.a0, s.b0), e01 = E(s.a0, s.b1), e10 = E(s.a1, s.b0), e11 = E(s.a1, s.b1);
      const S = e00 + e01 + e10 - e11, pw = 0.5 + S / 8, aS = Math.abs(S);
      // gauge 0 … 4 on a half circle
      const ang = (v: number) => Math.PI * (1 - v / 4), P = (v: number, r: number) => [200 + r * Math.cos(ang(v)), 170 - r * Math.sin(ang(v))];
      const arc = (v0: number, v1: number, col: string) => { const [x0, y0] = P(v0, 120), [x1, y1] = P(v1, 120); return `<path d="M${x0},${y0} A120,120 0 0 1 ${x1},${y1}" stroke="${col}" stroke-width="26" fill="none"/>`; };
      const [nx, ny] = P(aS, 112);
      gauge.innerHTML = `<svg viewBox="0 0 400 220" class="chart">${arc(0, 2, "rgba(217,142,43,.22)")}${arc(2, 2 * Math.SQRT2, "rgba(31,111,168,.25)")}${arc(2 * Math.SQRT2, 4, "rgba(209,73,91,.15)")}
        ${[0, 1, 2, 2 * Math.SQRT2, 4].map((v, i) => { const [x, y] = P(v, 148); return `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" fill="#7d838c">${["0", "1", "2", "2√2", "4"][i]}</text>`; }).join("")}
        <line x1="200" y1="170" x2="${nx}" y2="${ny}" stroke="${aS > 2 ? C.cyan : C.amber}" stroke-width="5" stroke-linecap="round"/><circle cx="200" cy="170" r="7" fill="#1b1f24"/>
        <text x="200" y="208" text-anchor="middle" font-size="26" font-weight="700" fill="#1b1f24">|S| = ${aS.toFixed(3)}</text></svg>`;
      pol.clear();
      pol.circle(0, 0, 1, { color: "rgba(148,163,184,.4)", dash: "" });
      for (const [a, col, dash, lab] of [[s.a0, C.violet, "", "α₀"], [s.a1, C.violet, "7 5", "α₁"], [s.b0, C.cyan, "", "β₀"], [s.b1, C.cyan, "7 5", "β₁"]] as [number, string, string, string][]) {
        const r = (a * Math.PI) / 180;
        pol.line([-Math.cos(r), Math.cos(r)], [-Math.sin(r), Math.sin(r)], { color: col, width: 4, dash });
        pol.text(1.1 * Math.cos(r), 1.1 * Math.sin(r), lab, { color: col, weight: 600 });
      }
      if (aS > 2 + 1e-9) verdict(vd, "win", `<b>Bell violation!</b> |S| = ${aS.toFixed(3)} &gt; 2. No local hidden-variable model can produce these correlations. Win probability = ${(100 * pw).toFixed(2)}%.`);
      else verdict(vd, "info", `|S| = ${aS.toFixed(3)} ≤ 2. These correlations could be faked classically. Win probability = ${(100 * pw).toFixed(2)}%.`);
      stats(st, [["E(0,0)", sfmt(e00), "α₀ vs β₀"], ["E(0,1)", sfmt(e01), "α₀ vs β₁"], ["E(1,0)", sfmt(e10), "α₁ vs β₀"], ["E(1,1)", sfmt(e11), "α₁ vs β₁ (enters with −)"]]);
    }
    draw();
  }
}
