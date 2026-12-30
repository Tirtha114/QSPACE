// A Mach–Zehnder interferometer with a bomb in its lower arm. The photon follows the event drawn by the lab.
import { mat, type Bench, type P3 } from "../bench";

export interface S { live: boolean; hidden: boolean; ev: number; out: number }
export function build(b: Bench, s0: S) {
  b.table(24, 13); b.view(-0.3, 0.6, 15.4, [0.2, 0.8, 0]); const H = 1.2, A: P3 = [-3.4, H, 2.2], B: P3 = [-3.4, H, -2.2], C: P3 = [3, H, 2.2], D: P3 = [3, H, -2.2]; b.laser(-7.2, H, 2.2, 0xffc04a, 2);
  const bs = (p: P3) => { const g = b.box(0.08, 1, 1.4, mat.glass(0xbfe2ff, 0.45), p, undefined, 0.02); g.rotation.y = -Math.PI / 4; b.post(p[0], p[2], H - 0.5); }, mir = (p: P3) => { b.mount(p[0], p[1], p[2], -Math.PI / 4 + Math.PI, "mirror", 0.45); }; bs(A); bs(D); mir(B); mir(C); const Y = 0xffb43a, L = [[[-7, H, 2.2], A], [A, B], [B, D], [A, C], [C, D]].map(([p, q]) => b.beam(p as P3, q as P3, Y, 0.016).power(0.28));
  const bright = b.detector(6.6, H, -2.2, 0, 0xffc04a), dark = b.detector(3, H, -5, Math.PI / 2, 0x46d3a0); b.beam(D, [6.5, H, -2.2], Y, 0.016).power(0.28); b.beam(D, [3, H, -4.9], 0x46d3a0, 0.016).power(0.12); void L;
  const g = b.group([-0.2, 0, 2.2]), body = b.ball(0.5, mat.gloss(0x1a1d20), [0, H, 0], g), cap = b.cyl(0.16, 0.2, mat.steel(), [0, H + 0.52, 0], g), fuse = b.tube([[0, H + 0.6, 0], [0.12, H + 0.85, 0], [0.32, H + 0.95, 0]], 0.03, mat.paint(0xc9b48a), g), spark = b.halo([0.34, H + 0.96, 0], 0xffb060, 0.7, g), stand = b.box(0.9, H - 0.45, 0.9, mat.paint(0x4a3b2e, 0.8), [0, (H - 0.45) / 2, 0], g); void cap; void stand; const crate = b.box(1.5, 1.7, 1.5, mat.paint(0x8a6a45, 0.85), [-0.2, 0.85, 2.2], undefined, 0.05), q1 = b.tag([-0.2, 1.8, 2.2], "Bomb", 24);
  b.tag([6.8, H + 0.4, -2.2], "Bright detector", 26); b.tag([3, H + 0.4, -5.2], "Dark detector", 26); const ph = b.halo([0, -9, 0], 0xffe0a0, 1.2), fire = b.sparks(120, 0.5, 0xff8a3a), F = Array.from({ length: 120 }, () => [0, 0, 0, 0]); let s = s0, u = 9, ev = s0.ev, blow = 9, done = true; const go = (p: P3, q: P3, k: number) => ph.position.set(p[0] + (q[0] - p[0]) * k, H, p[2] + (q[2] - p[2]) * k);
  return {
    update(q: S) { s = q; crate.visible = q.hidden; g.visible = !q.hidden; spark.visible = q.live; (body.material as any).color.set(q.live ? 0x1a1d20 : 0x6d757c); fuse.visible = q.live; q1.text = q.hidden ? "Live or dud?" : q.live ? "Live bomb" : "Dud"; if (q.ev !== ev) { ev = q.ev; if (q.out >= 0) { u = 0; done = false; } } },
    tick(t: number, dt: number) {
      bright.tick(dt); dark.tick(dt); spark.material.opacity = 0.6 + 0.35 * Math.sin(t * 31) * Math.sin(t * 17); u += dt * 1.1; blow += dt; ph.visible = !done;
      if (!done) { const low = s.out === 0; if (u < 0.6) go([-7, H, 2.2], A, u / 0.6); else if (low) { const k = (u - 0.6) / 0.35; go(A, [-0.6, H, 2.2], Math.min(1, k)); if (k >= 1) { done = true; blow = 0; F.forEach((f) => { const a = Math.random() * 6.28, c = 2 * Math.random() - 1, q = Math.sqrt(1 - c * c), v = 1.5 + 4 * Math.random(); f[0] = v * q * Math.cos(a); f[1] = v * Math.abs(c) + 1; f[2] = v * q * Math.sin(a); f[3] = Math.random(); }); } } else if (u < 1.0) go(A, B, (u - 0.6) / 0.4); else if (u < 1.6) go(B, D, (u - 1) / 0.6); else { const k = (u - 1.6) / 0.35, to: P3 = s.out === 2 ? [3, H, -4.9] : [6.5, H, -2.2]; go(D, to, Math.min(1, k)); if (k >= 1) { done = true; (s.out === 2 ? dark : bright).flash(); } } }
      F.forEach((f, i) => { const k = blow - f[3] * 0.1; if (k < 0 || k > 1.3 || !f[1]) { fire.off(i); return; } fire.put(i, -0.2 + f[0] * k * (1 - 0.3 * k), H + f[1] * k - 2.2 * k * k, 2.2 + f[2] * k * (1 - 0.3 * k)); fire.tint(i, k < 0.25 ? 0xfff0c0 : k < 0.7 ? 0xff8a3a : 0x5a4a44, 1.2 * (1 - k / 1.3)); }); fire.sync(); g.position.y = blow < 1.6 ? -5 : 0;
    },
  };
}
