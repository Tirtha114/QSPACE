// A superconducting quantum processor: the gold plates of a dilution refrigerator, and the chip at its coldest end, magnified.
import { THREE, dispose, mat, type Bench, type P3 } from "../bench";

export interface S { q: number[]; bad?: boolean[]; big: string; small: string; ok?: boolean; mark?: string; wobble?: number; freq?: number }   // chance of 1 for each qubit; readout text; for a single qubit: its frequency (GHz) and how far stray charge moves it
export function build(b: Bench, s0: S) {
  b.table(26, 14); b.view(-0.14, 0.18, 16.4, [0.7, 2.7, 0]); b.lo = -0.1;
  // the refrigerator, hanging from a frame
  const X = -3.3, gold = mat.gold(), Y = [7.1, 5.75, 4.5, 3.4, 2.45], R = [2.35, 2.05, 1.75, 1.45, 1.15], T = ["50 K", "4 K", "0.8 K", "0.1 K", "0.01 K"];
  for (const [x, z] of [[-2.7, -1.6], [2.7, -1.6]]) b.box(0.28, 8.4, 0.28, mat.dark(), [X + x, 4.2, z]); b.box(5.9, 0.3, 0.4, mat.dark(), [X, 8.3, -1.6]); b.box(0.5, 0.3, 2.2, mat.dark(), [X, 8.3, -0.6]);
  Y.forEach((y, i) => { b.cyl(R[i], 0.13, gold, [X, y, 0], undefined, "y", R[i], 96); b.ring(R[i], 0.03, gold, [X, y - 0.065, 0]); if (i < 4) for (let k = 0; k < 3; k++) { const a = (k * 2 * Math.PI) / 3 + 0.5, r = R[i + 1] * 0.86; b.rod([X + r * Math.cos(a), y, r * Math.sin(a)], [X + r * Math.cos(a), Y[i + 1], r * Math.sin(a)], 0.055, mat.steel()); } });
  // coaxial lines with their little loops
  for (let k = 0; k < 14; k++) { const a = (k * 2 * Math.PI) / 14, pts: P3[] = []; for (let i = 0; i < 4; i++) { const r = R[i + 1] * 0.62, x = X + r * Math.cos(a), z = r * Math.sin(a), y0 = Y[i], y1 = Y[i + 1], w = 0.16; pts.push([x, y0 - 0.1, z], [x + w * Math.cos(a + 1.57), y0 - 0.4, z + w * Math.sin(a + 1.57)], [x - w * Math.cos(a + 1.57), (y0 + y1) / 2 - 0.1, z - w * Math.sin(a + 1.57)], [x, y1 + 0.14, z]); } b.tube(pts, 0.024, k % 3 ? mat.steel() : mat.copper()); for (let i = 1; i < 5; i++) { const r = R[i] * 0.62; b.cyl(0.05, 0.2, gold, [X + r * Math.cos(a), Y[i] + 0.15, r * Math.sin(a)]); } }
  b.cyl(0.42, 0.75, mat.steel(), [X + 0.2, 4.0, 0.2]); b.cyl(0.3, 0.6, gold, [X - 0.45, 2.9, 0.1]); b.cyl(0.5, 1.15, mat.copper(), [X, 1.75, 0]); b.cyl(0.54, 0.1, gold, [X, 2.33, 0]); b.cyl(0.54, 0.1, gold, [X, 1.18, 0]); b.halo([X, 1.75, 0.4], 0x58b9ff, 1.8).material.opacity = 0.35;
  // the chip, magnified, tilted to the viewer
  const chip = b.group([3.3, 2.35, 0.9]); chip.rotation.set(0.62, -0.12, 0); const W = 5.2, D = 3.4;
  b.box(W + 0.7, 0.24, D + 0.7, gold, [0, -0.16, 0], chip, 0.08); b.box(W, 0.1, D, new THREE.MeshPhysicalMaterial({ color: 0x12233a, metalness: 0.25, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.3 }), [0, 0, 0], chip, 0.02);
  for (let i = 0; i < 20; i++) for (const z of [-1, 1]) b.box(0.1, 0.05, 0.24, gold, [-W / 2 + 0.25 + (i * (W - 0.5)) / 19, 0.04, z * (D / 2 + 0.02)], chip, 0.01);
  for (const [x, z] of [[-2.1, 1.3], [2.1, 1.3]]) { const p = b.cyl(0.07, 1.3, mat.black(), [3.3 + x, 0.65, 0.9 + z * 0.75]); void p; } b.trace([[X + 0.5, 1.75, 0.2], [X + 1.7, 1.9, 0.5], [3.3 - W / 2 - 0.4, 2.5, 0.8]], 0x58b9ff, 0.012).m.opacity = 0.5;
  const alu = new THREE.MeshStandardMaterial({ color: 0xdfe9f2, metalness: 0.9, roughness: 0.25 }), qb: { g: THREE.Group; h: THREE.Sprite; core: THREE.MeshBasicMaterial; tag: { on?: () => boolean } }[] = []; const MAX = 10; let n = 0;
  const lay = b.group([0, 0.07, 0], chip), cap = new THREE.CanvasTexture(document.createElement("canvas"));
  function place(k: number) {
    dispose(lay); lay.clear(); qb.length = 0; n = k; const rows = k > 5 ? 2 : 1, per = Math.ceil(k / rows), sc = Math.min(1, 3.4 / per) * (k === 1 ? 1.7 : 1);
    for (let i = 0; i < k; i++) { const r = Math.floor(i / per), c = i % per, m = r === rows - 1 ? k - per * (rows - 1) : per, x = (c - (m - 1) / 2) * (W / per) * 0.94, z = rows > 1 ? (r ? 0.75 : -0.75) : 0, g = b.group([x, 0, z], lay); g.scale.setScalar(sc);
      b.box(1.05, 0.04, 0.2, alu, [0, 0, 0], g, 0.01); b.box(0.2, 0.04, 1.05, alu, [0, 0, 0], g, 0.01); const core = mat.glow(0xff6b7f, 1); b.box(0.16, 0.05, 0.16, core, [0, 0.02, 0], g, 0.01); const h = b.halo([0, 0.1, 0], 0xff6b7f, 1.7, g);
      const pts: P3[] = []; for (let j = 0; j <= 16; j++) pts.push([j % 4 < 2 ? 0.16 : -0.16, 0, 0.62 + j * 0.035]); b.tube(pts, 0.012, alu, g); if (c > 0) b.box(W / per / sc - 1.0, 0.03, 0.05, alu, [-(W / per / sc) / 2, 0, 0], g, 0.01);
      qb.push({ g, h, core, tag: {} }); }
  }
  void cap; void MAX; const m = b.meter([-3.2, 0, 2.7], 0.1, "Readout", 3.7, 1.5); T.forEach((t, i) => b.tag([X + R[i] * 0.95, Y[i], 0.3], t, i === 0 ? 14 : 16)); b.tag([3.3, 2.6, 0.2], "The chip, magnified", 86);
  let s = s0, now: number[] = [];
  return {
    update(q: S) { s = q; if (q.q.length !== n) { place(q.q.length); now = q.q.map(() => 0); } if (!q.freq) m.say(q.big, q.small, q.ok === undefined ? "#bfe9ff" : q.ok ? "#8fe6b5" : "#ff9aa6"); },
    tick(t: number, dt: number) {
      qb.forEach((o, i) => { now[i] += (s.q[i] - now[i]) * Math.min(1, dt * 7); const v = now[i], c = s.bad?.[i] ? 0xffb43a : v > 0.5 ? 0xff6b7f : 0x58b9ff, k = Math.abs(v - 0.5) * 2, pulse = 1 + 0.08 * Math.sin(t * 3 + i); o.core.color.set(c).multiplyScalar(0.7 + 1.5 * (v > 0.5 ? v : 0.35)); o.h.material.color.set(c); o.h.material.opacity = (v > 0.5 ? 0.45 + 0.5 * v : 0.22 + 0.25 * k) * pulse; o.h.scale.setScalar((1.1 + 1.1 * v) * pulse); });
      if (s.freq) { const f = s.freq + (s.wobble ?? 0) * 0.5 * Math.sin(1.7 * Math.sin(t * 1.9) + 2.3 * Math.sin(t * 0.83 + 1)); m.say(`${f.toFixed(6)} GHz`, s.small, s.ok ? "#8fe6b5" : "#ffc38a"); }
    },
  };
}
