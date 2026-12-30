// A row of glass Bloch balls. Each arrow is the reduced state of one qubit, so entangled qubits show short arrows.
import { mat, type Bench } from "../bench";

export interface S { v: number[][]; names?: string[]; cols?: number[] }
const COL = [0xd9922a, 0x4fb0f2, 0xff6379, 0x46d3a0, 0xa27bf0];
export function build(b: Bench, s0: S) {
  b.table(24, 10); b.view(0.18, 0.2, 11.8, [0, 1.8, 0]); const G = Array.from({ length: 5 }, (_, i) => { const g = b.globe([0, 1.95, 0], 0.98, COL[i]), base = b.cyl(0.5, 0.14, mat.black(), [0, 0.07, 0]), rod = b.cyl(0.05, 0.9, mat.steel(), [0, 0.5, 0]), t = b.tag([0, 3, 0], `Qubit ${i + 1}`, 12, () => i < s.v.length), z = b.tag([0, 2.95, 0], "|0⟩", -4, () => false); void z; return { g, base, rod, t, now: [0, 0, 1] }; }), links = Array.from({ length: 4 }, () => b.beam([0, 0, 0], [1, 0, 0], 0xa27bf0, 0.03)); let s = s0;
  const X = (i: number, n: number) => (i - (n - 1) / 2) * Math.min(3.4, 11 / Math.max(1, n - 0.2));
  return {
    update(q: S) { s = q; const n = q.v.length; G.forEach((o, i) => { const on = i < n; o.g.g.visible = o.base.visible = o.rod.visible = on; if (!on) return; const x = X(i, n); o.g.g.position.x = o.base.position.x = o.rod.position.x = x; o.t.at.set(x, 3.0, 0); if (q.names?.[i]) o.t.text = q.names[i]; if (q.cols?.[i]) (o.g.a.m as any).color.set(q.cols[i]); }); links.forEach((l, i) => { const on = i < n - 1 && Math.hypot(...q.v[i]) < 0.98 && Math.hypot(...q.v[i + 1]) < 0.98; l.power(0); if (on) l.set([X(i, n), 1.95, 0], [X(i + 1, n), 1.95, 0]).power(0.35 * (1 - Math.min(Math.hypot(...q.v[i]), Math.hypot(...q.v[i + 1])))); }); },
    tick(_t: number, dt: number) { const k = 1 - Math.exp(-dt * 8); G.forEach((o, i) => { const v = s.v[i]; if (!v) return; for (let j = 0; j < 3; j++) o.now[j] += (v[j] - o.now[j]) * k; o.g.aim(o.now[0], o.now[1], o.now[2]); }); },
  };
}
