// Two sheets of carbon atoms, one turned on the other. Where the atoms line up, a pattern far larger than the atoms appears.
import { mat, type Bench } from "../bench";

export interface S { deg: number; moire: number }
export function build(b: Bench, s0: S) {
  b.table(24, 14); b.view(0.0, 0.98, 13.6, [0, 0.8, 0.1]); b.hi = 1.5; const R = 4.6, a = 0.246, K = 1.18, pts: [number, number][] = []; for (let i = -30; i <= 30; i++) for (let j = -30; j <= 30; j++) for (const f of [0, 1]) { const x = (i + j / 2) * a * K, y = (j * Math.sqrt(3) * a * K) / 2 + (f * a * K) / Math.sqrt(3); if (Math.hypot(x, y) < R) pts.push([x, y]); }
  const n = pts.length, lo = b.balls(n, 0.062, mat.gloss(0x3fa2e6), undefined, 12), up = b.balls(n, 0.062, mat.gloss(0xf0566e), undefined, 12); b.cyl(R + 0.5, 0.3, mat.black(), [0, 0.15, 0]); b.ring(R + 0.45, 0.03, mat.glow(0x58b9ff, 1.2), [0, 0.3, 0]); b.cyl(R + 0.25, 0.04, mat.white(), [0, 0.32, 0]).receiveShadow = true; pts.forEach(([x, y], i) => lo.put(i, x, 0.5, -y)); lo.sync();
  const m = b.meter([-6.9, 0, 1.4], 0.35, "Pattern repeats every", 2.9, 1.6); let s = s0, th = (s0.deg * Math.PI) / 180; const put = () => { const c = Math.cos(th), q = Math.sin(th); pts.forEach(([x, y], i) => up.put(i, x * c - y * q, 0.86, -(x * q + y * c))); up.sync(); }; put();
  return { update(q: S) { s = q; m.say(`${q.moire.toFixed(1)} nm`, `turned by ${q.deg.toFixed(2)}°`, Math.abs(q.deg - 1.08) < 0.06 ? "#8fe6b5" : "#bfe9ff"); }, tick(_t: number, dt: number) { const g = (s.deg * Math.PI) / 180; if (Math.abs(g - th) > 1e-5) { th += (g - th) * Math.min(1, dt * 7); put(); } } };
}
