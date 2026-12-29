// Quantum key distribution: Alice's photons cross the bench to Bob, past an eavesdropper. Every photon is one row of the lab's table.
import { mat, type Bench } from "../bench";

interface Round { aBit: number; aBasis: number; eve: boolean; eBasis: number; bBasis: number; bBit: number; keep: boolean }
export interface S { rounds: Round[]; q: number; f: number }
const H = 1.45, XA = -7.6, XB = 7.4, POL = [0, 90, 45, -45], COL = [0x58b9ff, 0xffb257];

export function build(b: Bench, s0: S) {
  b.table(26, 11); b.view(0.1, 0.36, 16.6, [0, 1.1, 0]);
  const station = (x: number, c: number) => { b.box(2.6, 2.1, 2.2, mat.paint(0x2a333b, 0.45), [x, 1.05, 0], undefined, 0.12); b.box(2.3, 0.06, 1.9, mat.paint(c, 0.4), [x, 2.12, 0], undefined, 0.02); b.cyl(0.32, 0.3, mat.steel(), [x + (x < 0 ? 1.4 : -1.4), H, 0], undefined, "x"); };
  station(XA, 0x7a4fb0); station(XB, 0x1f6fa8);
  const ra = b.rotator(XA + 2.4, H, 0, 0, 0.55), rb = b.rotator(XB - 2.4, H, 0, 0, 0.55), line = b.beam([XA + 1.5, H, 0], [XB - 1.5, H, 0], 0x9fd4ff, 0.012); line.power(0.18);
  const eve = b.group([0, 0, 0]); b.box(1.7, 1.5, 1.5, mat.paint(0x14171a, 0.3), [0, 0.95, -1.15], eve, 0.1); b.mesh(b.box(0.1, 0.1, 0.1, mat.black(), undefined, eve).geometry, mat.black(), [0, -9, 0], eve); const arm = b.group([0, H, -0.3], eve); b.box(0.12, 0.9, 0.9, mat.glass(0xff8a96, 0.4), [0, 0, 0.3], arm, 0.02); b.box(0.2, 0.12, 1.1, mat.black(), [0, -0.5, 0], arm, 0.03); const eye = b.halo([0, H, 0], 0xff4b5c, 2.4), lamp = b.cyl(0.1, 0.08, mat.glow(0xff4b5c, 1.6), [0.5, 1.74, -0.8], eve); void lamp;
  const phot = b.group(), hal = b.halo([0, 0, 0], 0xffffff, 1.3, phot), barM = mat.glow(0xffffff, 1.4), bar = b.box(0.05, 1, 0.07, barM, [0, 0, 0], phot, 0.02); bar.castShadow = false;
  const m = b.meter([6.1, 0, -4.1], -0.24, "Error rate, checked bits", 3, 1.6), ma = b.meter([-3.9, 0, -4.1], 0.16, "Alice sends", 3, 1.6), mk = b.meter([2.7, 0, -4.1], -0.08, "Bob's basis and bit", 3, 1.6);
  b.tag([XA, 2.2, 0], "Alice"); b.tag([XB, 2.2, 0], "Bob"); b.tag([0, 1.8, -1], "Eve", 34, () => s.f > 0); b.tag([XA + 2.4, H + 0.75, 0], "Sets the polarisation", 26); b.tag([XB - 2.4, H + 0.75, 0], "Chooses a basis", 26);
  let s = s0, i = 0, u = 0, hit = 0; const KET = ["|0⟩", "|1⟩", "|+⟩", "|−⟩"];
  return {
    update(q: S) { s = q; i = 0; u = 0; eve.visible = s.f > 0; m.say(`${(100 * s.q).toFixed(1)} %`, s.q > 0.11 ? "too high: no secret key" : "low enough for a key", s.q > 0.11 ? "#ff9aa6" : "#8fe6b5"); },
    tick(_t: number, dt: number) {
      const r = s.rounds[i % s.rounds.length]; if (!r) return; u += dt * 0.85; hit = Math.max(0, hit - dt * 3);
      const p = Math.min(1, u / 0.8), x = XA + 1.5 + p * (XB - XA - 3), caught = r.eve && x > 0, basis = caught ? r.eBasis : r.aBasis, bit = r.aBit;
      const ang = (d: number) => (d * Math.PI) / 180, to = (o: { rotation: { x: number } }, a: number) => (o.rotation.x += (a - o.rotation.x) * Math.min(1, dt * 12));
      to(ra.dial, ang(POL[r.aBit + 2 * r.aBasis])); to(rb.dial, ang(r.bBasis ? 45 : 0));
      phot.visible = p < 1; phot.position.set(x, H, 0); bar.rotation.x = ang(POL[bit + 2 * basis]); barM.color.set(COL[basis]); hal.material.color.set(COL[basis]);
      if (r.eve && x > 0 && x < 1) hit = 1; eye.material.opacity = hit; arm.position.z = -0.3 - (r.eve ? 0 : 0.75);
      ma.say(KET[r.aBit + 2 * r.aBasis], `photon ${(i % s.rounds.length) + 1}, basis ${"ZX"[r.aBasis]}`); if (p >= 1) mk.say(`${"ZX"[r.bBasis]} → ${r.bBit}`, r.keep ? (r.aBit === r.bBit ? "kept, agrees with Alice" : "kept, but wrong") : "other basis: thrown away", r.keep ? (r.aBit === r.bBit ? "#8fe6b5" : "#ff9aa6") : "#8ea2b0");
      if (u > 1.25) { u = 0; i++; }
    },
  };
}
