// Teleportation, step by step: Alice's unknown state, a shared pair, a joint measurement, two ordinary bits, and Bob's correction.
import { mat, type Bench, type P3 } from "../bench";

export interface S { n: P3; p: number }
const XA = -5.6, XB = 5.6, H = 2.05;

export function build(b: Bench, s0: S) {
  b.table(24, 11); b.view(0, 0.44, 14.6, [0, 1.35, 0]);
  const pad = (x: number, z: number, c: number) => { b.cyl(0.62, 0.16, mat.steel(), [x, 0.95, z]); b.cyl(0.16, 0.95, mat.black(), [x, 0.47, z]); b.cyl(0.55, 0.1, mat.black(), [x, 0.05, z]); b.ring(0.63, 0.018, mat.glow(c, 1.4), [x, 1.0, z]); };
  pad(XA - 1.4, 0, 0xffb257); pad(XA + 1.5, 0, 0x58b9ff); pad(XB, 0, 0x58b9ff);
  const psi = b.globe([XA - 1.4, H, 0], 0.85, 0xd9922a), mine = b.globe([XA + 1.5, H, 0], 0.85, 0x338fc7), bob = b.globe([XB, H, 0], 1.05, 0xe8455c);
  const src = b.box(0.9, 0.7, 0.9, mat.paint(0x2a333b), [0, 1.35, 0], undefined, 0.1); b.post(0, 0, 1); void src; const glow = b.halo([0, 1.75, 0], 0x7cc8ff, 1.6), l1 = b.beam([-0.4, 1.5, 0], [XA + 2.3, H, 0], 0x58b9ff, 0.02), l2 = b.beam([0.4, 1.5, 0], [XB - 1, H, 0], 0x58b9ff, 0.02);
  const bell = b.box(3.9, 0.12, 1.5, mat.paint(0x7a4fb0), [XA, 0.62, 0.0], undefined, 0.04); void bell; const flash = b.halo([XA, H, 0], 0xc79bff, 5);
  const ma = b.meter([-3.3, 0, -4.4], 0.1, "Alice's two bits", 2.9, 1.6), mb = b.meter([3.3, 0, -4.4], -0.1, "Bob applies", 2.9, 1.6), mf = b.meter([0, 0, -4.4], 0, "Fidelity, on average", 2.9, 1.6);
  const wire: P3[] = [[XA + 0.6, 0.2, 2.4], [XA + 2, 0.09, 3], [0, 0.09, 3.3], [XB - 2, 0.09, 3], [XB - 0.4, 0.2, 2.2]]; b.tube(wire, 0.05, mat.paint(0x2b2f33)); const bits = [b.ball(0.13, mat.glow(0x8fe6b5, 1.7)), b.ball(0.13, mat.glow(0x8fe6b5, 1.7))]; const at = (u: number): P3 => { const k = u * (wire.length - 1), i = Math.min(wire.length - 2, Math.floor(k)), f = k - i; return [0, 1, 2].map((j) => wire[i][j] + (wire[i + 1][j] - wire[i][j]) * f) as P3; };
  b.tag([XA - 1.4, H + 0.9, 0], "State to send"); b.tag([XA + 1.5, H + 0.9, 0], "Alice's half"); b.tag([XB, H + 1.1, 0], "Bob's half"); b.tag([0, 1.1, 0], "Pair source", -40); b.tag([0, 0.15, 3.3], "Two ordinary bits", 22);
  let s = s0, u = 0, k = 0; const FIX = ["nothing", "X", "Z", "X, then Z"], turn = (v: P3, i: number): P3 => (i === 0 ? v : i === 1 ? [v[0], -v[1], -v[2]] : i === 2 ? [-v[0], -v[1], v[2]] : [-v[0], v[1], -v[2]]);
  const mix = (a: P3, c: P3, f: number): P3 => { const e = f * f * (3 - 2 * f), v = a.map((q, i) => q + (c[i] - q) * e) as P3, L = Math.hypot(...v), M = Math.hypot(...a) || 1; return L > 1e-3 ? (v.map((q) => (q / L) * M) as P3) : v; };
  return {
    update(q: S) { s = q; u = 0; mf.say(((1 + s.p) / 2).toFixed(3), s.p > 1 / 3 ? "better than any classical copy" : "a classical copy does as well", s.p > 1 / 3 ? "#8fe6b5" : "#ffc38a"); },
    tick(_t: number, dt: number) {
      u += dt * 0.15; if (u >= 1) { u = 0; k = Math.floor(Math.random() * 4); }
      // 0–0.2 share the pair · 0.2–0.34 measure · 0.34–0.62 send the bits · 0.62–0.8 correct · then hold
      const done = u > 0.28, n = s.n, sh = n.map((v) => v * s.p) as P3; l1.power(done ? 0 : 0.2 + 0.5 * Math.min(1, u / 0.15)); l2.power(done ? 0 : 0.2 + 0.5 * Math.min(1, u / 0.15)); glow.material.opacity = done ? 0.25 : 0.9;
      psi.aim(...((done ? [0, 0, 0] : n) as P3)); mine.aim(0, 0, 0); flash.material.opacity = Math.max(0, 1 - Math.abs(u - 0.28) / 0.05);
      const before = turn(sh, k); bob.aim(...(!done ? ([0, 0, 0] as P3) : u < 0.62 ? before : mix(before, sh, Math.min(1, (u - 0.62) / 0.16))));
      const f = (u - 0.34) / 0.28; bits.forEach((o, i) => { const q = f - i * 0.07; o.visible = q > 0 && q < 1; if (o.visible) o.position.set(...at(q)); });
      ma.say(done ? ["0 0", "0 1", "1 0", "1 1"][k] : "…", done ? "each result: 1 in 4" : "waiting"); mb.say(u > 0.62 ? FIX[k] : "…", u > 0.62 ? "the state is here" : done ? "a random-looking state" : "nothing yet");
    },
  };
}
