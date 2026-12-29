// BB84: send random qubits in random bases, let Eve listen in, and see her footprint in the error rate.
import { C, Plot, bench, button, controls, el, linspace, note, rng, slider, stats, tabs } from "../kit";

const h2 = (q: number) => (q <= 0 || q >= 1 ? 0 : -q * Math.log2(q) - (1 - q) * Math.log2(1 - q));
/** Error rate in sifted rounds: intercept–resend on a fraction f, bit-flip noise e. */
const qber = (f: number, e: number) => e * (1 - f / 2) + f / 4;

function simulate(n: number, f: number, e: number, seed: number) {
  const r = rng(seed * 101 + 7), bit = () => (r() < 0.5 ? 1 : 0);
  const rounds = Array.from({ length: n }, () => {
    const aBit = bit(), aBasis = bit(), eve = r() < f, eBasis = bit();
    let b = aBit, basis = aBasis;
    if (eve) { b = eBasis === basis ? b : bit(); basis = eBasis; }   // intercept–resend
    if (r() < e) b ^= 1;                                             // channel noise
    const bBasis = bit(), bBit = bBasis === basis ? b : bit(), keep = aBasis === bBasis, check = keep && r() < 0.5;
    return { aBit, aBasis, eve, eBasis, bBasis, bBit, keep, check };
  });
  const sift = rounds.filter((q) => q.keep).length, chk = rounds.filter((q) => q.check);
  return { rounds, sift, q: chk.length ? chk.filter((q) => q.aBit !== q.bBit).length / chk.length : 0, key: rounds.filter((q) => q.keep && !q.check).length };
}

export function mount(root: HTMLElement) {
  const s = { n: 2000, f: 0, e: 0.01, seed: 7 };
  const rig = bench(root, () => import("../scenes/qkd"), { rounds: [] as ReturnType<typeof simulate>["rounds"], q: 0, f: 0 }, { title: "Quantum key distribution", line: "The same photons as in the table below, one at a time. Let Eve listen and watch the error rate." });
  const row = controls(root);
  slider(row, "Qubits sent", 200, 5000, 100, s.n, (v) => { s.n = v; draw(); });
  slider(row, "Fraction Eve intercepts", 0, 1, 0.05, s.f, (v) => { s.f = v; draw(); }, (v) => v.toFixed(2));
  slider(row, "Channel noise (bit-flip rate)", 0, 0.15, 0.005, s.e, (v) => { s.e = v; draw(); }, (v) => v.toFixed(3));
  button(el("div", "btnrow", root), "Run again with fresh randomness", () => { s.seed++; draw(); });
  const st = el("div", "", root);
  const [t1, t2] = tabs(root, ["First rounds", "Error rate vs eavesdropping"], () => draw());
  const tbl = el("div", "", t1);
  tbl.style.overflowX = "auto";
  const pl = new Plot(t2, { w: 760, h: 380, x: [0, 1], y: [0, 40], title: "Error rate in sifted rounds", xLabel: "fraction of qubits Eve intercepts", yLabel: "error rate (%)" });
  note(root, "Whenever Eve guesses the wrong basis she resends the wrong kind of state, and Bob then gets a random result. That happens in a quarter of the rounds she touches, so full interception shows up as a 25% error rate. Channel noise looks the same to Alice and Bob, so they must assume every error is Eve's and shorten the key accordingly: above about 11% nothing secure is left.");
  const KET = ["|0⟩", "|1⟩", "|+⟩", "|−⟩"], ff = linspace(0, 1, 101);
  function draw() {
    const res = simulate(s.n, s.f, s.e, s.seed); rig.set({ rounds: res.rounds, q: res.q, f: s.f });
    stats(st, [["Sifted rounds", `${res.sift} / ${s.n}`, "bases matched, about half"], ["Observed error rate", `${(100 * res.q).toFixed(1)}%`, `theory ${(100 * qber(s.f, s.e)).toFixed(1)}%`], ["Raw key bits", String(res.key), "sifted rounds not used for checking"], ["Secure fraction", Math.max(0, 1 - 2 * h2(res.q)).toFixed(2), "1 − 2h(Q), zero above ~11%"]]);
    if (t1.classList.contains("on")) {
      tbl.innerHTML = `<table class="res"><tr><th></th><th>Alice sends</th><th>Eve</th><th>Bob's basis</th><th>Bob's bit</th><th>Kept?</th><th>Agrees with Alice?</th></tr>${res.rounds.slice(0, 16).map((q, i) => `<tr><td>${i + 1}</td><td>${KET[q.aBit + 2 * q.aBasis]}</td><td>${q.eve ? `measures ${"ZX"[q.eBasis]}` : "—"}</td><td>${"ZX"[q.bBasis]}</td><td>${q.bBit}</td><td>${q.keep ? "yes" : "discard"}</td><td>${q.keep ? (q.aBit === q.bBit ? "✓" : `<span style="color:${C.pink}">✗</span>`) : ""}</td></tr>`).join("")}</table>`;
    } else {
      pl.clear();
      pl.hline(11, { color: C.amber, label: "~11%: no secure key above" });
      pl.line(ff, ff.map((x) => 100 * qber(x, s.e)), { color: C.cyan, width: 3 });
      pl.point(s.f, 100 * res.q, { size: 6, color: C.pink });
      pl.legend([{ label: "theory", color: C.cyan }, { label: "this run", color: C.pink }], "tl");
    }
  }
  draw();
}
