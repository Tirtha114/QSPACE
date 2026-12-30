// Two photons on a beam splitter: the Hong–Ou–Mandel dip, counted event by event.
import { C, Plot, bench, button, controls, el, linspace, note, rng, slider, stats, toggle, verdict } from "../kit";

export function mount(root: HTMLElement) {
  const s = { d: 120, w: 5, pol: 0, R: 50, on: true }, p = el("div", "lab-panel on", root), r = rng(21); let n = { cc: 0, a: 0, b: 0 }, raf = 0; const pts = new Map<number, [number, number]>();
  const rig = bench(p, () => import("../scenes/beamsplitter"), { delay: 0.12, pc: 0.5, pa: 0.25, rate: 1, n: 0 }, { title: "Two photons meet at a half mirror", line: "A crystal makes pairs of equal photons. One path can be made longer by moving a mirror." });
  const row = controls(p);
  slider(row, "Path difference (µm)", -150, 150, 1, s.d, (v) => { s.d = v; reset(); }, (v) => v.toFixed(0));
  slider(row, "Colour spread of the photons (nm)", 1, 20, 0.5, s.w, (v) => { s.w = v; pts.clear(); reset(); }, (v) => v.toFixed(1));
  slider(row, "Turn one polarisation (°)", 0, 90, 1, s.pol, (v) => { s.pol = v; pts.clear(); reset(); }, (v) => v.toFixed(0));
  slider(row, "Reflectivity of the mirror (%)", 0, 100, 1, s.R, (v) => { s.R = v; pts.clear(); reset(); }, (v) => v.toFixed(0));
  toggle(row, "Count", s.on, (v) => { s.on = v; go(); });
  const br = el("div", "btnrow", p); button(br, "Scan the delay", () => { pts.clear(); for (let d = -150; d <= 150; d += 7.5) { const q = P(d); let c = 0; for (let i = 0; i < 1500; i++) if (r() < q.c) c++; pts.set(d, [c, 1500]); } draw(); }, true);
  const st = el("div", "", p), vd = el("div", "", p), pl = new Plot(p, { w: 760, h: 340, x: [-150, 150], y: [0, 1], title: "How often both detectors click", xLabel: "path difference (µm)", yLabel: "coincidences per pair" });
  note(p, "If both photons arrive together and are alike in every way, the two histories “both pass” and “both are reflected” cancel, and the detectors never click together. Any difference between the photons, in time, colour or polarisation, tells the histories apart and spoils the cancellation. The width of the dip is the length of a photon: here you measure it with a ruler.");
  /** Overlap of the two photons: Gaussian spectra of the given width (FWHM) around 810 nm. */
  const V = (d: number) => { const sig = ((2 * Math.PI * 2.998e8 * s.w * 1e-9) / (810e-9) ** 2) / 2.3548, t = (d * 1e-6) / 2.998e8; return Math.exp(-((sig * t) ** 2)) * Math.cos((s.pol * Math.PI) / 180) ** 2; };
  const P = (d: number) => { const R = s.R / 100, T = 1 - R, v = V(d); return { c: T * T + R * R - 2 * R * T * v, a: R * T * (1 + v), v }; };
  const reset = () => { n = { cc: 0, a: 0, b: 0 }; draw(); go(); };
  const tick = () => { raf = 0; if (!p.isConnected || !p.offsetParent || !s.on) return; const q = P(s.d); for (let i = 0; i < 6; i++) { const u = r(); if (u < q.c) n.cc++; else if (u < q.c + q.a) n.a++; else n.b++; } const t = n.cc + n.a + n.b; if (t % 30 === 0) draw(); if (t < 12000) raf = requestAnimationFrame(tick); };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function draw() {
    const q = P(s.d), t = n.cc + n.a + n.b, xs = linspace(-150, 150, 301); rig.set({ delay: s.d / 150, pc: q.c, pa: q.a, rate: s.on ? 1 : 0, n: t });
    stats(st, [["Both detectors", t ? `${((100 * n.cc) / t).toFixed(1)} %` : "…", `predicted ${(100 * q.c).toFixed(1)} %`], ["Both photons left", t ? `${((100 * n.a) / t).toFixed(1)} %` : "…", ""], ["Both photons right", t ? `${((100 * n.b) / t).toFixed(1)} %` : "…", ""], ["How alike they are", `${(100 * q.v).toFixed(0)} %`, "overlap of the two photons"], ["Pairs counted", String(t)]]);
    pl.clear(); pl.hline(0.5, { color: C.muted, label: "50 %: what separate particles would do" }); pl.line(xs, xs.map((d) => P(d).c), { color: C.cyan, width: 2.8 }); pts.forEach(([c, m], d) => pl.point(d, c / m, { color: C.amber, size: 4 })); pl.point(s.d, t ? n.cc / t : q.c, { color: C.pink, size: 7 });
    if (t > 200) verdict(vd, n.cc / t < 0.05 ? "win" : n.cc / t < 0.45 ? "info" : "", n.cc / t < 0.05 ? "<b>They always leave together.</b> No classical wave could bring the coincidences below half." : "The photons are partly alike, so the histories cancel in part.");
  }
  new IntersectionObserver((e) => { if (e[0].isIntersecting) go(); }).observe(p); draw(); go();
}
