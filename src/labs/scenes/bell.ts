// A Bell test: a pumped crystal makes photon pairs; each side turns a polariser and splits the light to two counters.
// Outcomes are drawn from the correlations the lab computes, so the S on the counter is measured, not copied.
import { mat, type Bench } from "../bench";

export interface S { a: [number, number]; b: [number, number]; E: number[][]; eta: number; honest?: boolean }   // polariser angles in degrees, correlations E[x][y], detector efficiency; honest: a missed photon counts as +1
const H = 1.5, X = 5.2, GA = 0xb18cff, GB = 0x58b9ff;

export function build(b: Bench, s0: S) {
  b.table(28, 12); b.view(0.12, 0.42, 17.5, [0, 1.1, 0.2]);
  const g = b.laser(-1.2, H, -4.6, 0x8a6bff, 2.4); void g; b.mount(0.55, H, -4.6, Math.PI * 0.75, "mirror", 0.42);
  b.beam([-1, H, -4.6], [0.5, H, -4.6], 0x8a6bff, 0.03); b.beam([0.5, H, -4.6], [0, H, 0], 0x8a6bff, 0.03);
  const cr = b.box(0.5, 0.5, 0.3, mat.glass(0xe6f4ff, 0.45), [0, H, 0], undefined, 0.03); b.box(0.7, 0.12, 0.5, mat.brass(), [0, H - 0.32, 0]); b.post(0, 0, H - 0.4); b.halo([0, H, 0], 0xb59cff, 1.3); void cr;
  const side = (sg: 1 | -1, col: number) => {
    const rot = b.rotator(sg * X, H, 0, 0, 0.62), cube = b.box(0.72, 0.72, 0.72, mat.glass(0xd8efff, 0.28), [sg * (X + 1.9), H, 0], undefined, 0.02), pl = b.box(0.01, 0.7, 1, mat.glass(0xffffff, 0.35), [sg * (X + 1.9), H, 0]); pl.rotation.y = (sg * Math.PI) / 4; b.box(0.9, 0.1, 0.9, mat.black(), [sg * (X + 1.9), H - 0.42, 0]); b.post(sg * (X + 1.9), 0, H - 0.45); void cube;
    const plus = b.detector(sg * (X + 3.6), H, 0, sg > 0 ? 0 : Math.PI, col), minus = b.detector(sg * (X + 1.9), H, 2.1, -Math.PI / 2, 0xffa05c);
    const lines = [b.beam([sg * 0.2, H, 0], [sg * (X + 1.9), H, 0], col, 0.018), b.beam([sg * (X + 1.9), H, 0], [sg * (X + 3.5), H, 0], col, 0.014), b.beam([sg * (X + 1.9), H, 0], [sg * (X + 1.9), H, 2], 0xffa05c, 0.014)]; lines.forEach((l) => l.power(0.2));
    const ph = b.halo([0, H, 0], col, 1.1); b.cable([sg * (X + 4.4), H, 0], [sg * 2.6, 0.4, -3.4], 0.7); return { rot, plus, minus, ph, sg };
  };
  const A = side(-1, GA), B = side(1, GB), m = b.meter([3.6, 0, -4.4], -0.28, "Measured S", 3, 1.7), m2 = b.meter([-4.6, 0, -4.4], 0.28, "Pairs counted", 3, 1.7);
  b.tag([0, H + 0.3, 0], "Pair source"); b.tag([-X, H + 0.8, 0], "Alice's polariser"); b.tag([X, H + 0.8, 0], "Bob's polariser"); b.tag([X + 3.9, H + 0.35, 0], "+ counter"); b.tag([X + 1.9, H + 0.3, 2.4], "− counter"); b.tag([-X - 3.9, H + 0.35, 0], "+ counter"); b.tag([-X - 1.9, H + 0.3, 2.4], "− counter");
  let s = s0, u = 1.2, x = 0, y = 0, oa = 1, ob = 1, ca = true, cb = true, key = "", n = [[0, 0], [0, 0]], sum = [[0, 0], [0, 0]], tot = 0;
  const pick = () => (Math.random() < 0.5 ? 0 : 1);
  function pair(i: number, j: number): [number, number] { let p = Math.random() < 0.5 ? 1 : -1, q = Math.random() < (1 + s.E[i][j]) / 2 ? p : -p; if (s.honest) { if (Math.random() > s.eta) p = 1; if (Math.random() > s.eta) q = 1; } n[i][j]++; sum[i][j] += p * q; tot++; return [p, q]; }
  return {
    update(q: S) { s = q; const k = JSON.stringify([q.a, q.b, q.E, q.eta]); if (k !== key) { key = k; n = [[0, 0], [0, 0]]; sum = [[0, 0], [0, 0]]; tot = 0; for (let i = 0; i < 400; i++) pair(pick(), pick()); } },
    tick(_t: number, dt: number) {
      u += dt * 0.95;
      if (u >= 1.25) { u = 0; x = pick(); y = pick(); [oa, ob] = pair(x, y); ca = Math.random() < s.eta; cb = Math.random() < s.eta; }
      if (tot < 60000) for (let i = 0; i < 14; i++) pair(pick(), pick());
      const turn = (d: { rotation: { x: number } }, deg: number) => { const w = (deg * Math.PI) / 180 - d.rotation.x; d.rotation.x += Math.atan2(Math.sin(w), Math.cos(w)) * Math.min(1, dt * 14); };
      turn(A.rot.dial, s.a[x]); turn(B.rot.dial, s.b[y]);
      for (const [q, o, c] of [[A, oa, ca], [B, ob, cb]] as [typeof A, number, boolean][]) {
        const L1 = X + 1.9, L2 = o > 0 ? 1.7 : 2.05, d = Math.max(0, u - 0.22) * 11; q.ph.visible = u > 0.22 && d < L1 + L2; if (d < L1) q.ph.position.set(q.sg * d, H, 0); else if (o > 0) q.ph.position.set(q.sg * d, H, 0); else q.ph.position.set(q.sg * L1, H, d - L1);
        if (d >= L1 + L2 && d - dt * 11 * 1.1 < L1 + L2 && c) (o > 0 ? q.plus : q.minus).flash(); q.plus.tick(dt); q.minus.tick(dt);
      }
      const e = (i: number, j: number) => (n[i][j] ? sum[i][j] / n[i][j] : 0), S = e(0, 0) + e(0, 1) + e(1, 0) - e(1, 1); m.say(S.toFixed(2).replace("-", "−"), Math.abs(S) > 2 ? "above 2: not local" : "2 or less: could be local", Math.abs(S) > 2 ? "#8fe6b5" : "#ffc38a"); m2.say(tot.toLocaleString("en"), `settings now: a${x} b${y}`);
    },
  };
}
