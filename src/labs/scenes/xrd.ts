// A powder diffractometer: tube, sample, and a counter that swings round through 2θ, drawing the pattern as it goes.
import { THREE, mat, v3, type Bench } from "../bench";

export interface S { lines: { two: number; I: number; hkl: string }[]; name: string }   // positions in degrees, strongest = 100
const H = 1.7, R = 4.3;
export function build(b: Bench, s0: S) {
  b.table(24, 14); b.view(0.1, 0.58, 14.6, [0.2, 1.35, 0.1]);
  // the beam runs along +x through the sample at the origin; the counter turns in the horizontal plane
  b.box(2.7, 1.5, 1.5, mat.paint(0xd9d4c6, 0.45), [-6.4, H, 0], undefined, 0.12); b.cyl(0.2, 0.5, mat.brass(), [-4.85, H, 0], undefined, "x"); b.box(0.5, 0.36, 0.05, mat.paint(0xf2c230), [-6.4, H + 0.1, 0.78], undefined, 0.02); b.cyl(0.12, 0.1, mat.glow(0xffb43a, 2), [-6.9, H + 0.82, 0]); b.box(2.2, H - 0.7, 1.2, mat.dark(), [-6.4, (H - 0.7) / 2, 0]); b.box(0.08, 0.9, 0.9, mat.dark(), [-3.6, H, 0]); b.post(-3.6, 0, H - 0.45);
  b.cyl(1.5, 0.5, mat.black(), [0, 0.25, 0]); b.cyl(1.25, 0.24, mat.steel(), [0, 0.62, 0]); for (let i = 0; i < 72; i++) { const a = (i * Math.PI) / 36, t = b.box(i % 6 ? 0.08 : 0.16, 0.02, 0.014, mat.white(), [Math.cos(a) * 1.38, 0.51, Math.sin(a) * 1.38], undefined, 0.004); t.rotation.y = -a; t.castShadow = false; }
  b.cyl(0.14, H - 1.0, mat.steel(), [0, 0.74 + (H - 1.0) / 2, 0]); const sam = b.group([0, H, 0]); b.cyl(0.42, 0.1, mat.steel(), [0, 0, 0], sam, "x"); b.cyl(0.34, 0.12, new THREE.MeshStandardMaterial({ color: 0xe8a15a, roughness: 0.85, metalness: 0.3 }), [-0.02, 0, 0], sam, "x");
  b.beam([-4.6, H, 0], [0, H, 0], 0x9bd2ff, 0.03); b.beam([0, H, 0], [6.6, H, 0], 0x9bd2ff, 0.02).power(0.3); b.box(0.3, 0.7, 0.7, mat.black(), [6.7, H, 0]); b.post(6.7, 0, H - 0.35);
  const arm = b.group(); b.box(R + 0.6, 0.16, 0.42, mat.steel(), [(R + 0.6) / 2, 0.84, 0], arm, 0.03); b.cyl(0.09, H - 0.9, mat.steel(), [R, 0.84 + (H - 0.9) / 2, 0], arm); b.cyl(0.32, 1, mat.black(), [R + 0.4, H, 0], arm, "x"); b.cyl(0.35, 0.1, mat.steel(), [R - 0.1, H, 0], arm, "x"); const lamp = mat.glow(0x35d08c, 1); b.cyl(0.08, 0.05, lamp, [R + 0.5, H + 0.33, 0], arm); const hit = b.halo([R - 0.2, H, 0], 0x7fe0ff, 2, arm);
  const rays = Array.from({ length: 16 }, () => b.beam([0, H, 0], [1, H, 0], 0x7fc8ff, 0.014)), m = b.meter([2.6, 0, -5.2], -0.08, "Counts against angle", 5.4, 2.3), ma = b.meter([-3.4, 0, -5], 0.22, "Counter angle 2θ", 2.8, 1.6);
  b.tag([-6.4, H + 0.75, 0], "X-ray tube"); b.tag([0, H + 0.42, 0], "Powder sample", 30); const tc = b.tag(v3(0, 0, 0), "Counter", 30); b.tag([6.7, H + 0.35, 0], "Beam stop", 24);
  let s = s0, two = 10, rest = 0, k = 0; const at = (d: number) => s.lines.reduce((a, o) => { const u = (d - o.two) / 0.5; return Math.abs(u) < 5 ? a + o.I * Math.exp(-0.5 * u * u) : a; }, 0), dir = (d: number, r: number, y = H): [number, number, number] => { const a = (d * Math.PI) / 180; return [r * Math.cos(a), y, r * Math.sin(a)]; };
  return {
    update(q: S) { const fresh = q.name !== s.name; s = q; if (fresh) two = 10; rays.forEach((r, i) => { const l = [...q.lines].sort((a, c) => c.I - a.I)[i]; r.power(l ? 0.1 + 0.4 * Math.sqrt(l.I / 100) : 0); if (l) r.set([0, H, 0], dir(l.two, R - 0.2)); }); },
    tick(_t: number, dt: number) {
      if (two < 150) two = Math.min(150, two + dt * 13); else if ((rest += dt) > 2.4) { rest = 0; two = 10; } const c = at(two), l = Math.min(1, c / 40); arm.rotation.y = (-two * Math.PI) / 180; sam.rotation.y = (-two * Math.PI) / 360; hit.material.opacity = l; lamp.color.set(0x35d08c).multiplyScalar(0.15 + 2.4 * l); tc.at.set(...dir(two, R + 0.4, H + 0.36));
      ma.say(`${two.toFixed(1)}°`, l > 0.12 ? "a reflection!" : "quiet", l > 0.12 ? "#8fe6b5" : "#bfe9ff");
      if (++k % 3 === 0) m.paint((g, w, h) => { const X = (d: number) => 20 + ((w - 40) * (d - 10)) / 140, Y = (v: number) => h - 34 - ((h - 110) * Math.min(100, v)) / 100; g.strokeStyle = "rgba(140,170,190,.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(20, Y(0)); g.lineTo(w - 20, Y(0)); g.stroke(); g.strokeStyle = "#7fd8ff"; g.lineWidth = 3.5; g.beginPath(); for (let d = 10; d <= two; d += 0.25) g.lineTo(X(d), Y(at(d))); g.stroke(); g.fillStyle = "#8ea2b0"; g.font = "500 22px 'Instrument Sans Variable', sans-serif"; g.fillText("10°", 18, h - 8); g.fillText("150°", w - 66, h - 8); });
    },
  };
}
