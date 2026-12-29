// The Meissner effect: a disc in liquid nitrogen or helium. Below T_c it pushes out the magnet's field and the magnet floats.
import { THREE, mat, v3, type Bench, type P3 } from "../bench";

export interface S { t: number; Tc: number; gap: number }     // T/T_c, T_c (K), Δ(T)/Δ(0)

export function build(b: Bench, s0: S) {
  b.table(22, 12); b.view(0.45, 0.3, 9.6, [0, 1.75, 0]); b.lo = 0.08;
  // the bath: a double-walled dish
  const wall = mat.paint(0xdfe4e6, 0.3); b.mesh(new THREE.LatheGeometry([[0, 0.12], [1.9, 0.12], [2.15, 0.3], [2.25, 0.95], [2.42, 0.97], [2.45, 0.85], [2.36, 0.1], [2.2, 0], [0, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 96), wall).material.side = THREE.DoubleSide;
  const liquid = b.cyl(2.18, 0.02, new THREE.MeshPhysicalMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.35, roughness: 0.08, envMapIntensity: 2 }), [0, 0.62, 0]);
  b.cyl(1.0, 0.5, mat.copper(), [0, 0.37, 0]); const disc = b.cyl(1.28, 0.32, std(0x20242a), [0, 0.78, 0], undefined, "y", 1.28, 72); b.ring(1.28, 0.035, mat.copper(), [0, 0.66, 0]);
  const magnet = b.group([0, 1.2, 0]); const nickel = new THREE.MeshStandardMaterial({ color: 0xe3e7ea, metalness: 1, roughness: 0.12 });
  b.cyl(0.52, 0.17, nickel, [0, 0.085, 0], magnet); b.cyl(0.52, 0.17, nickel, [0, -0.085, 0], magnet); b.ring(0.522, 0.012, mat.dark(), [0, 0, 0], magnet); b.box(0.16, 0.012, 0.5, mat.paint(0xd1495b), [0, 0.172, 0], magnet, 0.004);
  // field lines of the magnet; the image magnet in the disc bends them away as the gap opens
  const LN = 9, lines = Array.from({ length: LN * 2 }, () => b.trace([[0, 0, 0], [0, 1, 0]], 0x62c4ff, 0.012)); lines.forEach((l) => { l.m.opacity = 0.75; });
  const vap = b.vapour(46, [3.6, 1.1, 3.6], [0, 0.65, 0], 0xd6ecfa, 2.2);
  const m = b.meter([-4.4, 0, -1.6], 0.5, "Disc temperature", 2.6, 1.5); b.cable([-3.4, 0.4, -1], [-1.9, 0.5, -0.5], 0.3); const m2 = b.meter([4.3, 0, -1.8], -0.45, "Energy gap", 2.6, 1.5);
  b.tag(v3(0, 1.4, 0), "Magnet", 40); const mt = b.tags[b.tags.length - 1]; b.tag([1.05, 0.9, 0.6], "Superconducting disc", 26); b.tag([-2.2, 0.95, 0.6], "Cold bath", 26);
  function std(c: number) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0.15 }); }
  let y = 1.4, vy = 0, aim = 1.12, s = s0, spin = 0, drawn = -9, tilt = 0;
  /** Follow the field of a dipole (moment up) and its image of strength k below the surface z = 0. */
  function field(h: number, k: number) {
    const B = (x: number, z: number): [number, number] => { let bx = 0, bz = 0; for (const [c, q] of [[h, 1], [-h, -k]] as [number, number][]) { const dz = z - c, r2 = x * x + dz * dz + 0.012, r5 = r2 ** 2.5; bx += (q * 3 * x * dz) / r5; bz += (q * (3 * dz * dz - r2)) / r5; } return [bx, bz]; };
    for (let i = 0; i < LN; i++) for (const sg of [1, -1]) {
      const a = 0.09 + (0.36 * i) / (LN - 1); let x = a, z = h + 0.19; const p: P3[] = [];
      for (let n = 0; n < 260; n++) { p.push([sg * x, z + 0.94, 0]); const [u, w] = B(x, z), L = Math.hypot(u, w) || 1; x += (0.045 * u) / L; z += (0.045 * w) / L; if (x < 0 || Math.hypot(x, z - h) < 0.2 || x > 4.2 || z > 4.2) break; if (z < 0 && k > 0.6) break; if (z < -0.75) break; }
      const l = lines[2 * i + (sg > 0 ? 0 : 1)]; if (p.length > 3) { l.obj.visible = true; l.set(p.filter((_, q) => q % 4 === 0 || q === p.length - 1)); } else l.obj.visible = false;
    }
  }
  return {
    update(q: S) { s = q; aim = s.t < 1 ? 1.12 + 1.02 * Math.min(1, s.gap * 1.02) ** 0.7 : 1.115; const T = s.t * s.Tc; m.say(`${T.toFixed(1)} K`, s.t < 1 ? `below T_c = ${s.Tc.toFixed(1)} K` : `above T_c = ${s.Tc.toFixed(1)} K`, s.t < 1 ? "#8fd8ff" : "#ffb38a"); m2.say(`${(s.gap * 0.152 * s.Tc).toFixed(2)} meV`, s.t < 1 ? "superconducting" : "normal metal"); (disc.material as any).color.set(s.t < 1 ? 0x1c2733 : 0x2a2623); vap.power(1.25 - 0.5 * Math.min(1.2, s.t)); },
    tick(t: number, dt: number) {
      const n = 3; for (let i = 0; i < n; i++) { const h = dt / n; vy += (-(y - aim) * 60 - vy * 3.2) * h; y += vy * h; if (y < 1.115) { y = 1.115; vy = Math.abs(vy) * 0.25; } }
      const up = Math.min(1, (y - 1.115) * 3), Y = y + 0.012 * up * Math.sin(t * 2.1); spin += dt * 0.55 * up; tilt = 0.035 * up * Math.sin(t * 1.3); magnet.position.y = Y; magnet.rotation.set(tilt, spin, 0.6 * tilt); mt.at.y = Y + 0.18;
      const k = s.t < 1 ? Math.min(1, s.gap * 1.02) : 0; if (Math.abs(Y - drawn) > 0.006 + 0.00 * k || (drawn < 0)) { drawn = Y; field(Y - 0.94, k); }
      liquid.position.y = 0.62 + 0.004 * Math.sin(t * 3); vap.tick(dt);
    },
  };
}
