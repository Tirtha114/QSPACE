// KCBS pentagram and the 18-vector colouring puzzle (Cabello–Estebaranz–García-Alcaine).
import { C, Plot, type V3, View3D, button, cols, controls, el, note, slider, stats, tabs, verdict } from "../kit";

const CT = Math.sqrt(Math.cos(Math.PI / 5) / (1 + Math.cos(Math.PI / 5)));
const ST = Math.sqrt(1 - CT * CT);
// KCBS vectors with the symmetry axis drawn upwards (z)
const KV: V3[] = Array.from({ length: 5 }, (_, k) => [ST * Math.cos((4 * Math.PI * k) / 5), ST * Math.sin((4 * Math.PI * k) / 5), CT]);
const B18 = ["0001 0010 1100 1-100", "0001 0100 1010 10-10", "1-11-1 1-1-11 1100 0011", "1-11-1 1111 10-10 010-1",
  "0010 0100 1001 100-1", "1-1-11 1111 100-1 01-10", "11-11 111-1 1-100 0011", "11-11 -1111 1010 010-1", "111-1 -1111 1001 01-10"];
const pretty = (s: string) => { let o = ""; for (let i = 0; i < s.length; i++) { if (s[i] === "-") { o += "1̄"; i++; } else o += s[i]; } return o; };
const BASES = B18.map((b) => b.split(" ").map(pretty));
const VECS = [...new Set(BASES.flat())].sort();

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["KCBS pentagram", "Colour the 18 vectors"]);
  {
    const s = { tilt: 0, az: 0 };
    const row = controls(p1);
    slider(row, "Tilt the state away from the symmetry axis", 0, 90, 1, s.tilt, (v) => { s.tilt = v; draw(); }, (v) => `${v}°`);
    slider(row, "Direction of the tilt", 0, 360, 5, s.az, (v) => { s.az = v; draw(); }, (v) => `${v}°`);
    const [L, R] = cols(p1, [1.2, 1]);
    const v3 = new View3D(L, 420, { sphere: false });
    v3.az = -0.6; v3.el = 0.45;
    const bp = new Plot(R, { w: 460, h: 240, x: [-0.6, 4.6], y: [0, 0.65], title: "⟨P_k⟩ for each of the five questions", xTicks: [0, 1, 2, 3, 4].map((k) => ({ v: k, label: `P${k + 1}` })), yTicks: 0.2 });
    const st = el("div", "", R), vd = el("div", "", R);
    note(p1, "Each line is a yes/no question P<sub>k</sub> = |v<sub>k</sub>⟩⟨v<sub>k</sub>|. Neighbours around the dashed pentagon are orthogonal, so they can never both be 'yes'. An answer sheet scores at most 2. The state along the symmetry axis (tilt 0) reaches √5.");
    function draw() {
      const t = (s.tilt * Math.PI) / 180, a = (s.az * Math.PI) / 180;
      const psi: V3 = [Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t)];
      const ps = KV.map((v) => (v[0] * psi[0] + v[1] * psi[1] + v[2] * psi[2]) ** 2), total = ps.reduce((x, y) => x + y, 0);
      v3.clear();
      KV.forEach((v, k) => { v3.line([[0, 0, 0], v], C.amber, 2 + 8 * ps[k]); v3.text([v[0] * 1.08, v[1] * 1.08, v[2] * 1.08], `P${k + 1}`, C.text, 13); });
      v3.line([...KV, KV[0]], C.muted, 1.6, [5, 4]);
      v3.arrow([0, 0, 0], [1.2 * psi[0], 1.2 * psi[1], 1.2 * psi[2]], C.cyan, 4, "ψ");
      v3.draw();
      bp.clear();
      bp.bars([0, 1, 2, 3, 4], ps, { color: C.amber, labels: ps.map((p) => p.toFixed(3)) });
      stats(st, [["Σ ⟨P_k⟩", total.toFixed(3), "quantum maximum √5 ≈ 2.236"], ["noncontextual bound", "2", "at most two 'yes', never neighbours"]]);
      if (total > 2) verdict(vd, "win", `<b>Σ = ${total.toFixed(3)} > 2:</b> no answer sheet can do this.`);
      else verdict(vd, "info", `Σ = ${total.toFixed(3)} ≤ 2: this state can be explained without contextuality.`);
    }
    draw();
  }
  {
    el("p", "labnote", p2, "Each basis needs <b>exactly one</b> vector coloured 1. Pick the vectors you colour 1 and try to satisfy all nine bases.");
    const chosen = new Set<string>();
    const chips = el("div", "chipset", p2);
    const btns = VECS.map((v) => { const b = el("button", "", chips, v); b.type = "button"; b.addEventListener("click", () => { chosen.has(v) ? chosen.delete(v) : chosen.add(v); draw(); }); return b; });
    const br = el("div", "btnrow", p2);
    br.style.marginTop = "10px";
    button(br, "Let the computer try a greedy colouring", () => {
      chosen.clear();
      const order = [...VECS].sort(() => Math.random() - 0.5);
      for (const v of order) if (BASES.filter((b) => b.includes(v)).every((b) => b.every((u) => !chosen.has(u)))) chosen.add(v);
      draw();
    });
    button(br, "Clear", () => { chosen.clear(); draw(); });
    const tbl = el("div", "", p2), st = el("div", "", p2), vd = el("div", "", p2);
    function draw() {
      btns.forEach((b, i) => b.classList.toggle("on", chosen.has(VECS[i])));
      let good = 0;
      const rows = BASES.map((b, i) => {
        const k = b.filter((v) => chosen.has(v)).length;
        if (k === 1) good++;
        return `<tr><td>B${i + 1}</td>${b.map((v) => `<td style="background:${chosen.has(v) ? "#f6dcc0" : "#fff"};font-weight:${chosen.has(v) ? 600 : 400}">${v}</td>`).join("")}<td style="color:${k === 1 ? C.green : C.red};font-weight:600">${k}</td></tr>`;
      });
      tbl.innerHTML = `<table class="res"><tr><th>basis</th><th colspan="4">its four orthogonal vectors</th><th>#1s</th></tr>${rows.join("")}</table>`;
      stats(st, [["bases satisfied", `${good} of 9`, "need all nine"], ["total 1s counted basis by basis", `${2 * chosen.size}`, "each vector sits in two bases: always even"], ["needed", "9", "one per basis: odd"]]);
      verdict(vd, good < 9 ? "lose" : "win", good < 9 ? "Nine bases need an odd total of 9, but counting each coloured vector twice always gives an even number. Some basis is always left with zero or two 1s." : "All nine? Impossible; please report a bug.");
    }
    draw();
  }
}
