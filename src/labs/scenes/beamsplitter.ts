// An optics table: laser, crystal, two arms (one with a movable mirror), a beam splitter and two photon counters.
import { mat, type Bench, type P3 } from "../bench";

export interface S { delay: number; pc: number; pa: number; rate: number; n: number }
export function build(b: Bench, s0: S) {
  b.table(24, 13); b.view(-0.35, 0.62, 15.6, [0.2, 0.9, 0]); const H = 1.25;
  b.laser(-7.2, H, 0, 0x7a5cff, 2.4); const cr = b.box(0.5, 0.5, 0.5, mat.glass(0xcfe8ff, 0.6), [-5, H, 0], undefined, 0.04); void cr; b.box(0.7, 0.12, 0.7, mat.black(), [-5, H - 0.32, 0]); b.post(-5, 0, H - 0.4); b.beam([-7, H, 0], [-5, H, 0], 0x8a6bff, 0.03);
  const A: P3 = [-1.6, H, 3], B: P3 = [-1.6, H, -3], O: P3 = [1.8, H, 0]; const ma = b.mount(...A, -Math.PI / 2 - 0.02, "mirror", 0.42), stage = b.group(undefined); const mb = b.mount(...B, Math.PI / 2 + 0.02, "mirror", 0.42); void ma; stage.add(mb); b.box(1.2, 0.18, 2.2, mat.steel(), [B[0], 0.09, B[2] - 0.2]); b.cyl(0.14, 1, mat.brass(), [B[0], 0.2, B[2] - 1.7], undefined, "z");
  const bs = b.box(0.08, 1.1, 1.3, mat.glass(0xbfe2ff, 0.45), O, undefined, 0.02); bs.rotation.y = 0; b.box(0.3, 0.14, 1.5, mat.black(), [O[0], H - 0.62, 0]); b.post(O[0], 0, H - 0.7);
  const D1: P3 = [5.4, H, 3.18], D2: P3 = [5.4, H, -3.18], a = Math.atan2(3.18, 3.6), d1 = b.detector(D1[0], H, D1[2], -a, 0xff6379), d2 = b.detector(D2[0], H, D2[2], a, 0x5cc0ff), arm = [b.beam([-5, H, 0], A, 0xff5544, 0.014).power(0.3), b.beam([-5, H, 0], B, 0xff5544, 0.014).power(0.3), b.beam(A, O, 0xff5544, 0.014).power(0.3), b.beam(B, O, 0xff5544, 0.014).power(0.3), b.beam(O, D1, 0xff5544, 0.014).power(0.3), b.beam(O, D2, 0xff5544, 0.014).power(0.3)]; void arm;
  const m = b.meter([6.6, 0, -0.1], -0.5, "Both click", 2.4, 1.5); b.tag([-5, H + 0.4, 0], "Pair source", 30); b.tag([B[0], H + 0.5, B[2]], "Movable mirror", 34); b.tag([O[0], H + 0.6, 0], "Half mirror", 40); b.tag([5.6, H + 0.4, 3.2], "Detector 1", 30); b.tag([5.6, H + 0.4, -3.2], "Detector 2", 30);
  const ph = [b.halo([0, 0, 0], 0xff8a6a, 1), b.halo([0, 0, 0], 0xffc46a, 1)], lerp = (p: P3, q: P3, u: number): P3 => [p[0] + (q[0] - p[0]) * u, H, p[2] + (q[2] - p[2]) * u]; let s = s0, u = 0, out = 0, last = -1, cc = 0, tot = 0;
  return {
    update(q: S) { if (q.pc !== s.pc) { cc = tot = 0; } s = q; m.say(`${(100 * q.pc).toFixed(0)} %`, "of all pairs, as computed"); },
    tick(_t: number, dt: number) {
      stage.position.z += (-s.delay * 0.55 - stage.position.z) * Math.min(1, dt * 6); d1.tick(dt); d2.tick(dt); if (!s.rate) { ph.forEach((h) => (h.visible = false)); return; }
      u += dt * 0.62; if (u > 1) { u = 0; const r = Math.random(); out = r < s.pc ? 0 : r < s.pc + s.pa ? 1 : 2; last = -1; }
      const f = u / 0.92, two = [u, u - Math.abs(s.delay) * 0.05]; ph.forEach((h, i) => { const w = Math.max(0, Math.min(1, two[i] / 0.92)), arm: P3 = i ? B : A, to = out === 0 ? (i ? D2 : D1) : out === 1 ? D1 : D2; h.visible = u < 0.92; h.position.set(...(w < 0.33 ? lerp([-5, H, 0], arm, w / 0.33) : w < 0.66 ? lerp(arm, O, (w - 0.33) / 0.33) : lerp(O, to, (w - 0.66) / 0.34))); }); if (f >= 1 && last < 0) { last = 1; tot++; if (out === 0) { d1.flash(); d2.flash(); cc++; } else (out === 1 ? d1 : d2).flash(); } void cc; void tot;
    },
  };
}
