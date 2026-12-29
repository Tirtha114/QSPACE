// The GHZ game on a bench: one source, three stations that cannot talk, and a referee who counts the wins.
import { mat, type Bench, type P3 } from "../bench";

export interface S { rounds: number }
export function build(b: Bench, _s: S) {
  b.table(24, 14); b.view(0.0, 0.5, 15.4, [0, 0.9, 0.2]); const H = 1.35, COL = [0x8a5ee0, 0x338fc7, 0x35b689], P: P3[] = [0, 1, 2].map((i) => { const a = Math.PI / 2 + (i * 2 * Math.PI) / 3 + Math.PI; return [5.6 * Math.cos(a), 0, 4.2 * Math.sin(a) + 0.6] as P3; });
  b.cyl(0.8, 0.9, mat.paint(0x2a333b), [0, 0.45, 0.6]); b.cyl(0.62, 0.2, mat.gold(), [0, 1, 0.6]); const src = b.halo([0, H, 0.6], 0xcfe8ff, 2.2); b.ball(0.16, mat.glow(0xe8f6ff, 2), [0, H, 0.6]);
  const T = P.map((p, i) => {
    const turn = Math.atan2(-p[0], 0.6 - p[2]), g = b.group(p); g.rotation.y = turn; b.box(2.3, 1.7, 1.7, mat.paint(0x2a333b, 0.45), [0, 0.85, -0.3], g, 0.12); b.box(2, 0.05, 1.4, mat.paint(COL[i], 0.35), [0, 1.72, -0.3], g, 0.02); b.cyl(0.3, 0.24, mat.steel(), [0, H, 0.62], g, "z");
    const knob = b.group([0, 1.78, -0.3], g); b.cyl(0.36, 0.14, mat.steel(), [0, 0.07, 0], knob); b.box(0.09, 0.06, 0.4, mat.glow(0xffffff, 1.2), [0, 0.16, 0.14], knob, 0.02);
    const yes = b.cyl(0.16, 0.1, mat.glow(0x35d08c, 1), [-0.7, 1.78, 0.1], g), no = b.cyl(0.16, 0.1, mat.glow(0xff7a5a, 1), [0.7, 1.78, 0.1], g), beam = b.beam([0, H, 0.6], [p[0] * 0.86, H, 0.6 + (p[2] - 0.6) * 0.86], COL[i], 0.018); beam.power(0.25); const ph = b.halo([0, H, 0], COL[i], 1.2); b.tag([p[0], 1.9, p[2]], `Player ${i + 1}`, 34); return { knob, yes, no, ph, p, lit: 0 };
  });
  const m = b.meter([-4.4, 0, -4.2], 0.25, "Rounds won", 3, 1.6), mr = b.meter([4.4, 0, -4.2], -0.25, "This round", 3, 1.6); b.tag([0, H + 0.2, 0.6], "Three-photon source");
  const IN = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]; let u = 9, inp = IN[0], out = [0, 0, 0], n = 0, won = 0, scored = true;
  return {
    tick(t: number, dt: number) {
      u += dt * 0.55; if (u > 1) { u = 0; scored = false; inp = IN[Math.floor(Math.random() * 4)]; const a = Math.random() < 0.5 ? 1 : 0, c = Math.random() < 0.5 ? 1 : 0; out = [a, c, a ^ c ^ (inp[0] | inp[1] | inp[2])]; mr.say(inp.map((v) => "XY"[v]).join(" "), "what each must measure"); }
      const f = (u - 0.25) / 0.35; src.material.opacity = 0.55 + 0.4 * Math.max(0, 1 - Math.abs(u - 0.25) * 9);
      T.forEach((q, i) => { q.knob.rotation.y += ((inp[i] ? 0.8 : -0.8) - q.knob.rotation.y) * Math.min(1, dt * 9); q.ph.visible = f > 0 && f < 1; q.ph.position.set(q.p[0] * 0.86 * f, H, 0.6 + (q.p[2] - 0.6) * 0.86 * f); const on = u > 0.6 ? 1 : 0; (q.yes.material as any).color.set(0x35d08c).multiplyScalar(on && !out[i] ? 2.4 : 0.12); (q.no.material as any).color.set(0xff7a5a).multiplyScalar(on && out[i] ? 2.4 : 0.12); });
      if (u > 0.6 && !scored) { scored = true; n++; const ok = (out[0] ^ out[1] ^ out[2]) === (inp[0] | inp[1] | inp[2]); if (ok) won++; mr.say(out.join(" "), ok ? "answers: they win" : "answers: they lose", ok ? "#8fe6b5" : "#ff9aa6"); m.say(`${won} / ${n}`, "best without entanglement: 3 in 4"); } void t;
    },
  };
}
