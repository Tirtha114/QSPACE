// The quantum eraser: a double slit whose paths can be marked by polarisation, and the mark erased, also after the photon has landed.
import { C, Plot, bench, button, controls, el, linspace, note, rng, seg, slider, stats, tabs, verdict } from "../kit";

export function mount(root: HTMLElement) {
  const [a, b] = tabs(root, ["Mark and erase", "Decide later"], (i) => { if (i) later(); }), r = rng(77);
  {
    const s = { mark: 90, er: "none" as "none" | "45°" | "horizontal", N: 0 }, bins = new Float64Array(120); let raf = 0;
    const rig = bench(a, () => import("../scenes/eraser"), { mark: 90, er: 0, hits: [] as number[], n: 0 }, { title: "A double slit with polarisers", line: "The plates behind the slits turn the polarisation, which marks the path. The last polariser can wipe the mark out." });
    const row = controls(a);
    slider(row, "Difference of the two marks (°)", 0, 90, 1, s.mark, (v) => { s.mark = v; reset(); }, (v) => v.toFixed(0));
    seg(row, "Polariser before the screen", [["none", "none"], ["45°", "halfway: erases the mark"], ["horizontal", "along one mark"]] as ["none" | "45°" | "horizontal", string][], s.er, (v) => { s.er = v; reset(); });
    const br = el("div", "btnrow", a); button(br, "Clear the screen", () => reset());
    const st = el("div", "", a), vd = el("div", "", a), pl = new Plot(a, { w: 760, h: 320, x: [-6, 6], y: [0, 1], title: "Where the photons landed", xLabel: "place on the screen (mm)", yLabel: "photons" });
    note(a, "With the marks at right angles, the polarisation of each photon tells which slit it came through. Nobody has to look at it: it is enough that the information exists. The polariser at the halfway angle makes both kinds look the same again, and the stripes return, for the half of the photons that get through.");
    /** Amplitudes at x: envelope and phase of each slit; marks are polarisations at ±mark/2. */
    const I = (x: number) => { const e = sinc2(x / 5.4), ph = (2 * Math.PI * x) / 1.25, h = (s.mark * Math.PI) / 360; if (s.er === "none") return e * (1 + Math.cos(2 * h) * Math.cos(ph)); const t = s.er === "45°" ? 0 : h, c1 = Math.cos(h - t), c2 = Math.cos(-h - t); return e * 0.5 * (c1 * c1 + c2 * c2 + 2 * c1 * c2 * Math.cos(ph)); };
    const vis = () => { const h = (s.mark * Math.PI) / 360; if (s.er === "none") return Math.cos(2 * h); const t = s.er === "45°" ? 0 : h, c1 = Math.cos(h - t), c2 = Math.cos(-h - t); return (2 * c1 * c2) / (c1 * c1 + c2 * c2); }, pass = () => { const h = (s.mark * Math.PI) / 360; if (s.er === "none") return 1; const t = s.er === "45°" ? 0 : h; return (Math.cos(h - t) ** 2 + Math.cos(h + t) ** 2) / 2; };
    const reset = () => { bins.fill(0); s.N = 0; draw([], true); go(); }, go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const tick = () => { raf = 0; if (!a.isConnected || !a.offsetParent) return; const h: number[] = []; for (let k = 0; k < 14; k++) for (let t = 0; t < 60; t++) { const x = -6 + 12 * r(); if (r() * 2 < I(x)) { bins[Math.min(119, Math.floor((x + 6) * 10))]++; s.N++; h.push(x / 6); break; } else if (s.er !== "none" && t > 3 && r() > pass()) break; } draw(h); if (s.N < 9000) raf = requestAnimationFrame(tick); };
    function draw(h: number[], fresh = false) {
      const xs = linspace(-6, 6, 400), tot = xs.reduce((q, x) => q + I(x), 0) / 400, top = Math.max(6, Math.max(...bins) * 1.15); pl.setRange([-6, 6], [0, top]); pl.clear(); pl.bars(linspace(-5.95, 5.95, 120), Array.from(bins), { color: C.cyan, barWidth: 0.09 }); if (s.N > 60) pl.line(xs, xs.map((x) => ((I(x) / tot) * s.N) / 120), { color: C.amber, width: 2.4 });
      stats(st, [["Photons on the screen", String(s.N)], ["Contrast of the stripes", `${(100 * Math.abs(vis())).toFixed(0)} %`, "0 = no stripes"], ["Path knowledge", `${(100 * (s.er === "none" ? Math.sqrt(1 - vis() ** 2) : s.er === "45°" ? 0 : Math.sqrt(Math.max(0, 1 - vis() ** 2)))).toFixed(0)} %`, "contrast² + knowledge² = 1"], ["Get through", `${(100 * pass()).toFixed(0)} %`, "of all photons"]]);
      const v = Math.abs(vis()); verdict(vd, v > 0.9 ? "win" : "info", v > 0.9 ? (s.er === "45°" && s.mark > 60 ? "The mark is erased, and the stripes are back." : "No path information, full stripes.") : v < 0.1 ? "The path is marked. The stripes are gone, although nobody has read the mark." : "Some path information, weaker stripes."); rig.set({ mark: s.mark, er: s.er === "none" ? 0 : s.er === "45°" ? 1 : 2, hits: h, n: fresh ? -1 : s.N });
    }
    new IntersectionObserver((e) => { if (e[0].isIntersecting && s.N < 9000) go(); }).observe(a); draw([], true); go();
  }
  let ready = false;
  const later = () => {
    if (ready) return; ready = true; const s = { q: "erase" as "erase" | "which path", sort: "all" as string }, D: { x: number; u: number; v: number }[] = []; for (let i = 0; D.length < 5000; i++) { const x = -6 + 12 * r(); if (r() < sinc2(x / 5.4)) D.push({ x, u: r(), v: r() }); }
    const row = controls(b); seg(row, "Partner photon is measured later for", [["erase", "a blend: erases the path"], ["which path", "its path"]] as ["erase" | "which path", string][], s.q, (v) => { s.q = v; draw(); }); seg(row, "Show the dots whose partner gave", [["all", "any result"], ["+", "result +"], ["-", "result −"]], s.sort, (v) => { s.sort = v; draw(); });
    const st = el("div", "", b), pl = new Plot(b, { w: 760, h: 340, x: [-6, 6], y: [0, 1], title: "The same 5000 dots, sorted by what the partner showed", xLabel: "place on the screen (mm)", yLabel: "photons" }), vd = el("div", "", b);
    note(b, "Here each photon has an entangled partner that carries the path mark far away. All 5000 dots are on the screen before the partners are measured, and the full pattern never changes, whatever you choose. Only the sorting shows stripes: for “+” one set, for “−” the opposite one. They add up to a smooth hill. Nothing goes back in time, and no message can be sent.");
    const draw = () => { const ph = (x: number) => (2 * Math.PI * x) / 1.25, plus = (d: { x: number; u: number }) => (s.q === "erase" ? d.u < (1 + Math.cos(ph(d.x))) / 2 : d.u < 0.5), bins = new Float64Array(96); let n = 0; for (const d of D) if (s.sort === "all" || plus(d) === (s.sort === "+")) { bins[Math.min(95, Math.floor((d.x + 6) * 8))]++; n++; } const xs = linspace(-6, 6, 400), e = xs.map((x) => sinc2(x / 5.4)), sm = e.reduce((q, v) => q + v, 0) / 400, sg = s.sort === "+" ? 1 : -1, f = xs.map((x, i) => ((e[i] / sm) * 5000) / 96 * (s.sort === "all" ? 1 : s.q === "erase" ? (1 + sg * Math.cos(ph(x))) / 2 : 0.5)); pl.setRange([-6, 6], [0, 1.2 * Math.max(...bins)]); pl.clear(); pl.bars(linspace(-5.9375, 5.9375, 96), Array.from(bins), { color: s.sort === "-" ? C.pink : C.cyan, barWidth: 0.11 }); pl.line(xs, f, { color: C.amber, width: 2.4 }); const v = s.sort === "all" || s.q !== "erase" ? 0 : 100; stats(st, [["Dots shown", String(n), "of 5000"], ["Contrast of the stripes", `${v} %`], ["Total pattern", "smooth", "whatever you do with the partners"]]); verdict(vd, v ? "win" : "info", v ? `Stripes among the dots whose partner gave “${s.sort === "+" ? "+" : "−"}”. The other half has its stripes in the gaps.` : s.sort === "all" ? "All dots together: no stripes, for either choice." : "The partner knows the path, so no sorting brings the stripes back."); };
    draw();
  };
}
const sinc2 = (x: number) => { const t = Math.PI * x; return Math.abs(t) < 1e-9 ? 1 : (Math.sin(t) / t) ** 2; };
