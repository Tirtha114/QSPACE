// Matrix machine: a 2×2 matrix moving the plane (its columns are where the basis vectors land), and why order matters.
import { C, cols, controls, el, fmt, note, plane, select, sfmt, slider, stats, tabs, tex, verdict } from "../kit";

type M2 = [[number, number], [number, number]];
const s2 = Math.SQRT1_2;
const PRESETS: Record<string, M2> = {
  "Identity": [[1, 0], [0, 1]], "X (flip)": [[0, 1], [1, 0]], "Z (phase flip)": [[1, 0], [0, -1]],
  "H (Hadamard)": [[s2, s2], [s2, -s2]],
  "Rotation by 30°": [[Math.cos(Math.PI / 6), -Math.sin(Math.PI / 6)], [Math.sin(Math.PI / 6), Math.cos(Math.PI / 6)]],
  "Stretch": [[1.6, 0], [0, 0.6]], "Shear": [[1, 0.8], [0, 1]], "Projector |+⟩⟨+|": [[0.5, 0.5], [0.5, 0.5]],
};
const mul = (A: M2, B: M2): M2 => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
const app = (A: M2, v: [number, number]): [number, number] => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
const mtex = (M: M2) => String.raw`\begin{pmatrix}${M[0][0].toFixed(2)} & ${M[0][1].toFixed(2)}\\ ${M[1][0].toFixed(2)} & ${M[1][1].toFixed(2)}\end{pmatrix}`;

export function mount(root: HTMLElement) {
  const [p1, p2] = tabs(root, ["What a matrix does", "Order matters"]);

  {
    const s = { a: s2, b: s2, c: s2, d: -s2 };
    const top = controls(p1);
    const sl: Record<string, ReturnType<typeof slider>> = {};
    select(top, "Start from", Object.keys(PRESETS), "H (Hadamard)", (v) => {
      const m = PRESETS[v]; s.a = m[0][0]; s.b = m[0][1]; s.c = m[1][0]; s.d = m[1][1];
      for (const k of ["a", "b", "c", "d"] as const) sl[k].set(+s[k].toFixed(2));
      draw();
    });
    const row = controls(p1);
    const lab: Record<string, string> = { a: "a (top left)", b: "b (top right)", c: "c (bottom left)", d: "d (bottom right)" };
    for (const k of ["a", "b", "c", "d"] as const) sl[k] = slider(row, lab[k], -2, 2, 0.05, +s[k].toFixed(2), (v) => { s[k] = v; draw(); }, (v) => v.toFixed(2));
    const [L, R] = cols(p1, [1.3, 1]);
    const pl = plane(L, 2.6, "The unit circle (dotted) and where A sends it (amber)", 460);
    const mt = el("div", "texline", R), st = el("div", "", R), vd = el("div", "", R);
    note(R, "The violet column is A|0⟩ and the blue column is A|1⟩. Every other vector goes to the same combination of these two (linearity). Unitary matrices keep the circle a circle; others stretch it into an ellipse.");
    function draw() {
      const A: M2 = [[s.a, s.b], [s.c, s.d]];
      pl.clear();
      for (let v = -2; v <= 2 + 1e-9; v += 0.5) {
        for (const [p, q] of [[[v, -2], [v, 2]], [[-2, v], [2, v]]] as [number, number][][]) {
          const P = app(A, p), Q = app(A, q);
          pl.line([P[0], Q[0]], [P[1], Q[1]], { color: "rgba(31,111,168,0.18)", width: 1 });
        }
      }
      pl.circle(0, 0, 1);
      const xs: number[] = [], ys: number[] = [];
      for (let i = 0; i <= 240; i++) { const t = (2 * Math.PI * i) / 240; const w = app(A, [Math.cos(t), Math.sin(t)]); xs.push(w[0]); ys.push(w[1]); }
      pl.poly(xs, ys, { fill: "rgba(217,142,43,0.08)" });
      pl.line(xs, ys, { color: C.amber, width: 3 });
      pl.arrow(0, 0, 1, 0, { color: C.violet, width: 1.4, opacity: 0.55 });
      pl.arrow(0, 0, 0, 1, { color: C.cyan, width: 1.4, opacity: 0.55 });
      pl.arrow(0, 0, s.a, s.c, { color: C.violet, width: 3.4, label: "A|0⟩ = column 1", ly: 0.2 });
      pl.arrow(0, 0, s.b, s.d, { color: C.cyan, width: 3.4, label: "A|1⟩ = column 2", ly: -0.2 });
      tex(mt, String.raw`A=\begin{pmatrix}\color{#7a4fb0}{${s.a.toFixed(2)}} & \color{#1f6fa8}{${s.b.toFixed(2)}}\\ \color{#7a4fb0}{${s.c.toFixed(2)}} & \color{#1f6fa8}{${s.d.toFixed(2)}}\end{pmatrix}`);
      const det = s.a * s.d - s.b * s.c;
      const AtA = mul([[s.a, s.c], [s.b, s.d]], A);
      const unitary = Math.abs(AtA[0][0] - 1) < 0.01 && Math.abs(AtA[1][1] - 1) < 0.01 && Math.abs(AtA[0][1]) < 0.01;
      stats(st, [["det A = ad − bc", sfmt(det), "area scaling (negative = flipped)"], ["tr A = a + d", sfmt(s.a + s.d), "sum of eigenvalues"], ["Unitary?", unitary ? "yes" : "no", "keeps the circle a circle"]]);
      verdict(vd, Math.abs(det) < 1e-3 ? "info" : "", "<b>det = 0:</b> the whole plane is flattened onto a line. Some non-zero vector is sent to zero.");
    }
    draw();
  }

  {
    const mats: Record<string, M2> = { "X": [[0, 1], [1, 0]], "Z": [[1, 0], [0, -1]], "H": [[s2, s2], [s2, -s2]], "R(45°)": [[s2, -s2], [s2, s2]] };
    const s = { an: "X", bn: "Z", ang: 30 };
    const row = controls(p2);
    select(row, "A", Object.keys(mats), s.an, (v) => { s.an = v; draw(); });
    select(row, "B", Object.keys(mats), s.bn, (v) => { s.bn = v; draw(); });
    slider(row, "Starting vector angle", 0, 360, 5, s.ang, (v) => { s.ang = v; draw(); }, (v) => `${v}°`);
    const [L, R] = cols(p2, [1.2, 1]);
    const pl = plane(L, 1.6, "", 440);
    const t1 = el("div", "texline", R), t2 = el("div", "texline", R), t3 = el("div", "texline", R), vd = el("div", "", R);
    note(R, "In AB the operator on the right acts first. Try X and Z: the two results point in opposite directions, because XZ = −ZX.");
    function draw() {
      const A = mats[s.an], B = mats[s.bn], v: [number, number] = [Math.cos(s.ang * Math.PI / 180), Math.sin(s.ang * Math.PI / 180)];
      const Bv = app(B, v), ABv = app(A, Bv), Av = app(A, v), BAv = app(B, Av);
      pl.o.title = `${s.an}${s.bn}v (violet) versus ${s.bn}${s.an}v (blue)`; pl.clear();
      pl.circle(0, 0, 1);
      pl.arrow(0, 0, v[0], v[1], { color: C.text, width: 3, label: "v", lx: 0.08, ly: 0.08 });
      pl.arrow(0, 0, Bv[0], Bv[1], { color: C.violet, width: 1.6, label: `${s.bn}v`, lx: 0.1, ly: 0.1, opacity: 0.55 });
      pl.arrow(0, 0, ABv[0], ABv[1], { color: C.violet, width: 3.6, label: `${s.an}${s.bn}v`, lx: 0.14, ly: -0.1 });
      pl.arrow(0, 0, Av[0], Av[1], { color: C.cyan, width: 1.6, label: `${s.an}v`, lx: -0.1, ly: 0.1, opacity: 0.55 });
      pl.arrow(0, 0, BAv[0], BAv[1], { color: C.cyan, width: 3.6, label: `${s.bn}${s.an}v`, lx: -0.14, ly: -0.1 });
      const AB = mul(A, B), BA = mul(B, A);
      const comm: M2 = [[AB[0][0] - BA[0][0], AB[0][1] - BA[0][1]], [AB[1][0] - BA[1][0], AB[1][1] - BA[1][1]]];
      const nm = s.an.replace("(45°)", "_{45}"), nb = s.bn.replace("(45°)", "_{45}");
      tex(t1, `${nm}${nb} = ${mtex(AB)}`); tex(t2, `${nb}${nm} = ${mtex(BA)}`); tex(t3, `[${nm},${nb}] = ${mtex(comm)}`);
      const zero = comm.flat().every((x) => Math.abs(x) < 1e-9);
      verdict(vd, zero ? "win" : "lose", zero ? `<b>${s.an} and ${s.bn} commute:</b> the order does not matter.` : `<b>${s.an} and ${s.bn} do not commute:</b> doing ${s.bn} first then ${s.an} lands somewhere different from doing ${s.an} first then ${s.bn}.`);
    }
    draw();
  }
}
