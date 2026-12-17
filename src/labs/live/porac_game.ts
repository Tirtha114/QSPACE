// Parity-oblivious random access code: preparation contextuality beats the 75% noncontextual bound with a qubit.
import { C, Plot, button, controls, el, note, plane, seg, slider, stats, tabs, verdict } from "../kit";

const TS = Math.cos(Math.PI / 8) ** 2;
const ri = () => (Math.random() < 0.5 ? 0 : 1);

export function mount(root: HTMLElement) {
  el("p", "labnote", root, "Alice gets two random bits x₀x₁ and sends Bob <b>one</b> system. Bob gets a random index y and must guess x<sub>y</sub>. The catch is <b>parity-obliviousness</b>: the system must carry <i>no</i> information about x₀ ⊕ x₁. Spekkens et al. (2009) showed that any preparation-noncontextual model is limited to <b>75%</b> success, but a qubit reaches cos²(π/8) ≈ 85.4%.").style.padding = "0 24px";
  const [p1, p2] = tabs(root, ["Run the protocol", "Encoding geometry"]);
  {
    let n = 1000;
    const row = controls(p1);
    slider(row, "Rounds", 20, 5000, 20, n, (v) => (n = v));
    button(el("div", "btnrow", p1), "▶ Run classical & quantum", () => run(), true);
    const pl = new Plot(p1, { w: 760, h: 360, x: [1, 1000], y: [0.4, 1], title: "Running success probability", xLabel: "Round" });
    const st = el("div", "", p1);
    note(p1, "Parity-obliviousness check: averaging the quantum states for strings with even parity (00, 11) gives Bloch vector (0,0,0), and the odd strings (01, 10) also average to (0,0,0). Both are the maximally mixed state, so no measurement can reveal the parity.");
    function run() {
      let wc = 0, wq = 0;
      const xs: number[] = [], rc: number[] = [], rq: number[] = [], step = Math.max(1, Math.floor(n / 600));
      for (let k = 1; k <= n; k++) {
        const x0 = ri(), x1 = ri(), y = ri(), target = y === 0 ? x0 : x1;
        const gc = y === 0 ? x0 : ri();                       // classical: send x0, guess x1 at random
        const comp = (y === 0 ? (-1) ** x0 : (-1) ** x1) / Math.SQRT2;   // qubit Bloch component Bob measures
        const gq = Math.random() < (1 + comp) / 2 ? 0 : 1;
        wc += +(gc === target); wq += +(gq === target);
        if (k % step === 0 || k === n) { xs.push(k); rc.push(wc / k); rq.push(wq / k); }
      }
      pl.setRange([1, n], [0.4, 1]); pl.clear();
      pl.hline(0.75, { color: C.amber, dash: "2 3", label: "Noncontextual bound 75%" });
      pl.hline(TS, { color: C.violet, dash: "2 3", label: "Quantum 85.4%", anchor: "end" });
      pl.line(xs, rc, { color: C.amber, width: 2.5 }); pl.line(xs, rq, { color: C.violet, width: 2.5 });
      pl.legend([{ label: "Classical (send x₀)", color: C.amber }, { label: "Quantum (qubit)", color: C.violet }], "tl");
      stats(st, [["Classical", `${((100 * wc) / n).toFixed(2)}%`, "bound: 75%"], ["Quantum", `${((100 * wq) / n).toFixed(2)}%`, "ideal: 85.36%"], ["Parity leak", "0 bits", "both parity classes → maximally mixed state"]]);
    }
    run();
  }
  {
    const s = { x0: 0, x1: 0, y: 0 };
    const row = controls(p2);
    seg(row, "Bit x₀", [0, 1], 0, (v) => { s.x0 = v; draw(); });
    seg(row, "Bit x₁", [0, 1], 0, (v) => { s.x1 = v; draw(); });
    seg(row, "Bob asks for", [[0, "x₀ (measure Z)"], [1, "x₁ (measure X)"]], 0, (v) => { s.y = v; draw(); });
    const pl = plane(p2, 1.3, "Four encoded qubit states in the X–Z plane of the Bloch sphere", 420);
    const vd = el("div", "", p2);
    function draw() {
      pl.clear();
      pl.circle(0, 0, 1, { color: "rgba(148,163,184,.5)", dash: "" });
      pl.line([0, 0], [-1.15, 1.15], { color: s.y === 0 ? C.cyan : "rgba(148,163,184,.4)", width: s.y === 0 ? 4 : 1.5 });
      pl.line([-1.15, 1.15], [0, 0], { color: s.y === 1 ? C.cyan : "rgba(148,163,184,.4)", width: s.y === 1 ? 4 : 1.5 });
      pl.text(0.06, 1.2, "Z", { anchor: "start", italic: true }); pl.text(1.2, 0.07, "X", { italic: true });
      for (const b0 of [0, 1]) for (const b1 of [0, 1]) {
        const px = (-1) ** b1 / Math.SQRT2, pz = (-1) ** b0 / Math.SQRT2, sel = b0 === s.x0 && b1 === s.x1;
        pl.point(px, pz, { size: sel ? 11 : 7, color: sel ? C.pink : C.violet, stroke: C.text });
        pl.text(px, pz + 0.17, `${b0}${b1}`, { size: 14, weight: 600 });
      }
      const bit = s.y === 0 ? s.x0 : s.x1, comp = (-1) ** bit / Math.SQRT2, pc = (1 + comp * (-1) ** bit) / 2;
      verdict(vd, "info", `Alice encodes <b>${s.x0}${s.x1}</b>. Bob wants <b>x${s.y === 0 ? "₀" : "₁"} = ${bit}</b> and answers correctly with probability <b>${(100 * pc).toFixed(2)}%</b>, the same for every input.`);
    }
    draw();
  }
}
