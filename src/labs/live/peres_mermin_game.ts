// Peres–Mermin magic square: classical players top out at 8/9; quantum players sharing two Bell pairs never lose.
import { bench, button, controls, el, select, slider, stats, tabs, verdict } from "../kit";

const OPS = [[["I", "Z"], ["Z", "I"], ["Z", "Z"]], [["X", "I"], ["I", "X"], ["X", "X"]], [["X", "Z"], ["Z", "X"], ["Y", "Y"]]];
const COLT = [1, 1, -1];
const pm1 = (v: number) => (v > 0 ? "+1" : "−1");
const r3 = () => Math.floor(Math.random() * 3);

// ---- 4-qubit state (A1, A2, B1, B2), index = a1·8 + a2·4 + b1·2 + b2, amplitudes as [re, im] pairs ----
type St = Float64Array; // length 32: re, im interleaved
function bellBell(): St { const s = new Float64Array(32); for (const a1 of [0, 1]) for (const a2 of [0, 1]) s[2 * (a1 * 8 + a2 * 4 + a1 * 2 + a2)] = 0.5; return s; }
/** Apply a Pauli string (one letter per qubit A1 A2 B1 B2) to a state. */
function pauli(ops: string[], s: St): St {
  const out = new Float64Array(32);
  for (let i = 0; i < 16; i++) {
    let j = i, re = s[2 * i], im = s[2 * i + 1];
    ops.forEach((op, q) => {
      const bit = 3 - q, b = (i >> bit) & 1;
      if (op === "X") j ^= 1 << bit;
      else if (op === "Z") { if (b) { re = -re; im = -im; } }
      else if (op === "Y") { j ^= 1 << bit; const [r0, i0] = [re, im]; if (b === 0) { re = -i0; im = r0; } else { re = i0; im = -r0; } }
    });
    out[2 * j] += re; out[2 * j + 1] += im;
  }
  return out;
}
/** Projective ±1 measurement of a Pauli observable: returns the outcome and the collapsed state. */
function measure(s: St, ops: string[]): [number, St] {
  const ps = pauli(ops, s), plus = s.map((v, k) => 0.5 * (v + ps[k])) as St;
  let p = 0; for (let k = 0; k < 32; k += 2) p += s[k] * plus[k] + s[k + 1] * plus[k + 1];
  const pick = Math.random() < p ? 1 : -1, v = pick > 0 ? plus : (s.map((x, k) => x - plus[k]) as St);
  let n = 0; for (let k = 0; k < 32; k++) n += v[k] * v[k];
  n = Math.sqrt(n) || 1;
  return [pick, v.map((x) => x / n) as St];
}
function quantumRound(row: number, col: number): [number[], number[]] {
  let s = bellBell(); const alice: number[] = [], bob: number[] = [];
  for (let c = 0; c < 3; c++) { const [o, t] = measure(s, [OPS[row][c][0], OPS[row][c][1], "I", "I"]); alice.push(o); s = t; }
  for (let r = 0; r < 3; r++) { const [o, t] = measure(s, ["I", "I", OPS[r][col][0], OPS[r][col][1]]); bob.push(o); s = t; }
  return [alice, bob];
}
function classicalRound(col: number, strat: string): [number[], number[]] {
  if (strat.startsWith("Optimal")) return [[1, 1, 1], [1, 1, COLT[col]]];
  const pm = () => (Math.random() < 0.5 ? 1 : -1), a1 = pm(), a2 = pm(), b1 = pm(), b2 = pm();
  return [[a1, a2, a1 * a2], [b1, b2, COLT[col] * b1 * b2]];
}

function grid(row?: number, col?: number, alice?: number[], bob?: number[], showOps = false) {
  let h = `<table class="pm"><tr><th></th>${[0, 1, 2].map((c) => `<th>Col ${c + 1}${col === c ? " ◆" : ""}</th>`).join("")}<th>Row rule</th></tr>`;
  for (let r = 0; r < 3; r++) {
    h += `<tr><th>Row ${r + 1}${row === r ? " ◆" : ""}</th>`;
    for (let c = 0; c < 3; c++) {
      const inR = row === r, inC = col === c, cls = inR && inC ? "shared" : inR ? "row-on" : inC ? "col-on" : "";
      const parts: string[] = [];
      if (showOps) parts.push(`<div>${OPS[r][c][0]}⊗${OPS[r][c][1]}</div>`);
      if (inR && alice) parts.push(`<span class="val-a">A ${pm1(alice[c])}</span>`);
      if (inC && bob) parts.push(`<span class="val-b">B ${pm1(bob[r])}</span>`);
      if (!parts.length) parts.push(inR && inC ? "★" : inR ? "Alice" : inC ? "Bob" : "·");
      h += `<td class="${cls}">${parts.join("<br>")}</td>`;
    }
    h += `<td class="rule">∏ = +1</td></tr>`;
  }
  return `<div style="overflow-x:auto">${h}<tr><th>Col rule</th>${COLT.map((t) => `<td class="rule">∏ = ${pm1(t)}</td>`).join("")}<td></td></tr></table></div>`;
}

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["Two-player duel", "Classical vs quantum"]);
  type Rd = { row: number; col: number; a: number[]; b: number[] }; let nth = 0;
  const board = (p: HTMLElement, line: string) => bench(p, () => import("../scenes/magic_square"), { rounds: [] as Rd[], id: "0", note: "play a round" }, { title: "The board", line });
  {
    const g = { row: 0, col: 0, alice: [] as number[], bob: [] as number[], hist: [] as boolean[] };
    const rig = board(p1, "Alice fills a row, Bob a column. Where they cross, both must have written the same."), box = el("div", "", p1);
    const setup = () => {
      box.innerHTML = "";
      el("p", "labnote", box, "The referee secretly gives <b>Alice a row</b> and <b>Bob a column</b> of a 3×3 grid. Each player fills in only their own line with ±1 values: Alice's row must multiply to +1; Bob's column must multiply to +1, +1, −1 (columns 1, 2, 3). They <b>win</b> if they put the same value in the cell where the row and column cross. Neither player knows the other's line.");
      el("div", "", box, grid());
      const d = el("details", "", box);
      d.innerHTML = `<summary class="labnote" style="cursor:pointer">Why can't a classical table win every time?</summary><p class="labnote">A fixed table of nine ±1 numbers would have to satisfy all six rules at once. Multiplying the three row products gives the product of all nine entries, which must be +1. Multiplying the three column products gives the same nine entries, which must be (+1)(+1)(−1) = −1. That is a contradiction, so at least one of the 9 row/column pairs fails: <b>classical win rate ≤ 8/9 ≈ 88.9%</b>.</p>`;
      button(el("div", "btnrow", box), "Start round", () => { g.row = r3(); g.col = r3(); alice(); }, true);
    };
    const alice = () => {
      box.innerHTML = "";
      verdict(el("div", "", box), "info", `<b>Alice's turn: you got Row ${g.row + 1}.</b> Bob, look away! Alice doesn't learn Bob's column.`);
      el("div", "", box, grid(g.row));
      const v = [1, 1], row = controls(box), forced = el("p", "labnote", box);
      const upd = () => (forced.innerHTML = `Row ${g.row + 1}, Col 3 is forced by a₁·a₂·a₃ = +1: <b>${pm1(v[0] * v[1])}</b>`);
      [0, 1].forEach((i) => selectPM(row, `Row ${g.row + 1}, Col ${i + 1}`, (x) => { v[i] = x; upd(); }));
      upd();
      button(el("div", "btnrow", box), "Lock in Alice's row", () => { g.alice = [v[0], v[1], v[0] * v[1]]; bob(); }, true);
    };
    const bob = () => {
      box.innerHTML = "";
      const t = COLT[g.col];
      verdict(el("div", "", box), "info", `<b>Bob's turn: you got Column ${g.col + 1}</b> (product must be ${pm1(t)}). Alice's answers are hidden.`);
      el("div", "", box, grid(undefined, g.col));
      const v = [1, 1], row = controls(box), forced = el("p", "labnote", box);
      const upd = () => (forced.innerHTML = `Row 3, Col ${g.col + 1} is forced by b₁·b₂·b₃ = ${pm1(t)}: <b>${pm1(t * v[0] * v[1])}</b>`);
      [0, 1].forEach((i) => selectPM(row, `Row ${i + 1}, Col ${g.col + 1}`, (x) => { v[i] = x; upd(); }));
      upd();
      button(el("div", "btnrow", box), "Lock in & reveal", () => { g.bob = [v[0], v[1], t * v[0] * v[1]]; g.hist.push(g.alice[g.col] === g.bob[g.row]); results(); }, true);
    };
    const results = () => {
      rig.set({ rounds: [{ row: g.row, col: g.col, a: g.alice, b: g.bob }], id: `r${++nth}` });
      box.innerHTML = "";
      const a = g.alice[g.col], b = g.bob[g.row];
      verdict(el("div", "", box), a === b ? "win" : "lose", a === b ? `<b>Round won!</b> Both wrote <b>${pm1(a)}</b> in the shared cell (Row ${g.row + 1}, Col ${g.col + 1}).` : `<b>Round lost.</b> Alice wrote ${pm1(a)} and Bob wrote ${pm1(b)} in the shared cell (Row ${g.row + 1}, Col ${g.col + 1}).`);
      el("div", "", box, grid(g.row, g.col, g.alice, g.bob));
      const w = g.hist.filter(Boolean).length;
      stats(el("div", "", box), [["Rounds played", String(g.hist.length)], ["Your win rate", `${((100 * w) / g.hist.length).toFixed(1)}%`, `${w} won`], ["Classical limit", "88.9%", "8/9, the best fixed table"], ["Quantum", "100%", "two shared Bell pairs"]]);
      const br = el("div", "btnrow", box); br.style.marginTop = "12px";
      button(br, "▶ Next round", () => { g.row = r3(); g.col = r3(); alice(); }, true);
      button(br, "Reset", () => { g.hist = []; setup(); });
    };
    const selectPM = (parent: HTMLElement, label: string, on: (v: number) => void) => select(parent, label, ["+1", "−1"], "+1", (v) => on(v === "+1" ? 1 : -1));
    setup();
  }
  {
    const rig = board(p2, "Rounds from your last run, one after the other.");
    el("p", "labnote", p2, "The quantum strategy: Alice and Bob share <b>two Bell pairs</b> |Φ⁺⟩<sub>A₁B₁</sub> ⊗ |Φ⁺⟩<sub>A₂B₂</sub>. Each fills in the cells of their line by measuring the two-qubit observables below on their own qubits. Observables in a row or column commute, and their products are exactly +I (rows) and +I, +I, −I (columns), so every rule holds automatically.");
    el("div", "", p2, grid(undefined, undefined, undefined, undefined, true));
    const s = { n: 270, strat: "Quantum (two Bell pairs)" };
    const row = controls(p2);
    slider(row, "Rounds", 9, 900, 9, s.n, (v) => (s.n = v));
    select(row, "Strategy", ["Quantum (two Bell pairs)", "Optimal classical table", "Random classical"], s.strat, (v) => (s.strat = v));
    button(el("div", "btnrow", p2), "▶ Simulate", () => run(), true);
    const out = el("div", "", p2);
    function run() {
      const wins = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], cnt = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      let last: [number, number, number[], number[]] = [0, 0, [], []]; const some: Rd[] = [];
      for (let k = 0; k < s.n; k++) {
        const r = r3(), c = r3();
        const [a, b] = s.strat.startsWith("Quantum") ? quantumRound(r, c) : classicalRound(c, s.strat);
        cnt[r][c]++; if (a[c] === b[r]) wins[r][c]++;
        last = [r, c, a, b]; if (some.length < 60) some.push({ row: r, col: c, a, b });
      }
      rig.set({ rounds: some, id: `s${++nth}` });
      const rate = wins.flat().reduce((x, y) => x + y, 0) / s.n;
      out.innerHTML = "";
      verdict(el("div", "", out), rate > 0.999 ? "win" : "info", rate > 0.999 ? `<b>${(100 * rate).toFixed(1)}% win rate over ${s.n} rounds.</b> Every quantum measurement outcome is random, yet the shared cell always agrees.` : `<b>${(100 * rate).toFixed(1)}% win rate over ${s.n} rounds</b> with the ${s.strat.toLowerCase()}.`);
      const col = (v: number) => (v > 0.999 ? "#2a8f66" : v > 0.5 ? "#d98e2b" : "#c0392b");
      el("div", "", out, `<table class="res"><tr><th></th><th>Col 1</th><th>Col 2</th><th>Col 3</th></tr>${wins.map((rw, r) => `<tr><th>Row ${r + 1}</th>${rw.map((w, c) => { const v = cnt[r][c] ? w / cnt[r][c] : 0; return `<td style="background:${col(v)};color:#fff;font-weight:700">${Math.round(100 * v)}%</td>`; }).join("")}</tr>`).join("")}</table>`);
      el("p", "labnote", out, `<b>Last round:</b> Row ${last[0] + 1}, Column ${last[1] + 1}`);
      el("div", "", out, grid(last[0], last[1], last[2], last[3], s.strat.startsWith("Quantum")));
    }
    run();
  }
}
