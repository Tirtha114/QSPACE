// Certified-randomness meter: from an observed CHSH value to guaranteed random bits and secret key, trusting nothing inside the boxes.
import { C, Plot, cols, controls, el, linspace, note, seg, slider, stats, tabs, verdict } from "../kit";

const h2 = (p: number) => { const q = Math.min(Math.max(p, 1e-12), 1 - 1e-12); return -q * Math.log2(q) - (1 - q) * Math.log2(1 - q); };
const guess = (S: number) => 0.5 * (1 + Math.sqrt(Math.max(0, 2 - (S * S) / 4)));

export function mount(root: HTMLElement) {
  const [p] = tabs(root, [""]);
  const s = { p: 0.95, n: 1e5 };
  const row = controls(p);
  slider(row, "Visibility of the shared state (1 = perfect Bell pair)", 0.7, 1, 0.005, s.p, (v) => { s.p = v; draw(); }, (v) => v.toFixed(3));
  seg(row, "Rounds used to estimate S", [[1e3, "10³"], [1e4, "10⁴"], [1e5, "10⁵"], [1e6, "10⁶"], [1e7, "10⁷"]], s.n, (v) => { s.n = v; draw(); });
  const [L, R] = cols(p, [1, 1]);
  const gp = new Plot(L, { w: 400, h: 360, x: [2, 2.86], y: [0.45, 1.02], title: "Eve's best guessing probability", xLabel: "CHSH value S" });
  const bp = new Plot(R, { w: 400, h: 360, x: [2, 2.86], y: [0, 1.02], title: "Bits per round", xLabel: "CHSH value S" });
  const st = el("div", "", p), vd = el("div", "", p);
  note(p, "Eve may have built the boxes. All Alice and Bob trust is that the boxes can't talk to each other and that quantum theory is right. The CHSH value alone then bounds Eve's knowledge: G = ½(1 + √(2 − S²/4)). More rounds shrink the error bar, so more of the violation can be cashed in.");
  const Ss = linspace(2, 2 * Math.SQRT2, 300);
  const keyRate = (S: number, Q: number) => 1 - h2((1 + Math.sqrt(Math.max(0, (S / 2) ** 2 - 1))) / 2) - h2(Q);
  function draw() {
    const S = 2 * Math.SQRT2 * s.p, Q = (1 - s.p) / 2, sig = Math.sqrt(Math.max(8 - S * S, 1e-9) / s.n) * 2, Slow = Math.max(2, S - 3 * sig);
    const Gx = guess(Slow), rx = keyRate(Slow, Q);
    gp.clear();
    gp.line(Ss, Ss.map(guess), { color: C.pink, width: 3 });
    gp.point(Slow, Gx, { size: 6.5, color: C.pink, stroke: C.text });
    bp.clear();
    bp.line(Ss, Ss.map((x) => -Math.log2(guess(x))), { color: C.cyan, width: 3 });
    bp.line(Ss, Ss.map((x) => Math.max(0, keyRate(x, (1 - x / (2 * Math.SQRT2)) / 2))), { color: C.green, width: 3 });
    bp.point(Slow, -Math.log2(Gx), { size: 6.5, color: C.cyan, stroke: C.text });
    bp.point(Slow, Math.max(rx, 0), { size: 6.5, color: C.green, stroke: C.text });
    bp.legend([{ label: "certified randomness −log₂G", color: C.cyan }, { label: "DIQKD key rate", color: C.green }], "tl");
    stats(st, [["observed S", `${S.toFixed(4)} ± ${sig.toFixed(4)}`, `${s.n.toLocaleString("en")} rounds`], ["certified (S − 3σ)", Slow.toFixed(4), "worst case consistent with the data"], ["random bits per round", (-Math.log2(Gx)).toFixed(3), "against any eavesdropper"], ["key bits per round", Math.max(rx, 0).toFixed(3), `error rate Q = ${(100 * Q).toFixed(1)}%`]]);
    if (Slow <= 2.0001) verdict(vd, "lose", "With this noise or this few rounds, the data could come from a local model: nothing can be certified.");
    else if (rx <= 0) verdict(vd, "info", "Randomness is certified, but the noise is too high for a positive secret-key rate.");
    else verdict(vd, "win", `Certified: about ${Math.round(-Math.log2(Gx) * s.n).toLocaleString("en")} random bits from ${s.n.toLocaleString("en")} rounds, with no trust in the devices.`);
  }
  draw();
}
