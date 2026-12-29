// Phonons and heat capacity: acoustic and optical branches of a diatomic chain, then Debye versus Einstein.
import { C, Plot, type Ctl, bench, controls, el, linspace, note, seg, slider, stats, tabs } from "../kit";
import { trapz } from "../qm";

/** Debye heat capacity C/3Nk_B·3 (i.e. in units of Nk_B), integrated on 600 points like the original. */
const debyeC = (T: number, th: number) => { const xm = th / T, x = linspace(1e-6, xm, 600); return 9 * (T / th) ** 3 * trapz(x.map((v) => (v ** 4 * Math.exp(-v)) / (-Math.expm1(-v)) ** 2), x); };
const einsteinC = (T: number, th: number) => { const x = th / T; return (x * x * Math.exp(-x)) / (-Math.expm1(-x)) ** 2; };

export function mount(root: HTMLElement) {
  const [t1, t2, t3] = tabs(root, ["Dispersion", "Heat capacity", "Low temperature"], () => drawC());
  {
    const s = { ratio: 2, K: 1, q: 0.3, opt: 0 };
    const rig = bench(t1, () => import("../scenes/lattice"), { kind: "phonon" as const, ratio: s.ratio, ka: 1, w: 1, u: [1, 1] as [number, number] }, { title: "A crystal shaking in one wave", line: "Acoustic: neighbours move together, like sound. Optical: they move against each other." });
    const row = controls(t1);
    slider(row, "Mass ratio M₂/M₁", 1, 6, 0.1, s.ratio, (v) => { s.ratio = v; draw(); }, (v) => v.toFixed(1));
    slider(row, "Spring constant K (relative)", 0.5, 2, 0.1, s.K, (v) => { s.K = v; draw(); }, (v) => v.toFixed(1));
    slider(row, "Wave shown, ka/π", 0, 1, 0.01, s.q, (v) => { s.q = v; draw(); }, (v) => v.toFixed(2));
    seg(row, "Branch shown", [[0, "acoustic"], [1, "optical"]], s.opt, (v) => { s.opt = v; draw(); });
    const pl = new Plot(t1, { w: 760, h: 400, x: [-1, 1], y: [0, 1], title: "Diatomic chain: ω(k) in the first Brillouin zone", xLabel: "ka/π", yLabel: "ω (√(K/M₁) units)" });
    const st = el("div", "", t1);
    note(t1, "At long wavelengths the two atoms move together (sound) on the acoustic branch, and against each other on the optical branch. Unequal masses open a gap at the zone edge; set the ratio to 1 and the gap closes, the branches joining into the folded dispersion of a simple chain.");
    const k = linspace(-Math.PI, Math.PI, 401);
    function draw() {
      const m1 = 1, m2 = s.ratio, K = s.K, sm = 1 / m1 + 1 / m2;
      const root2 = k.map((q) => Math.sqrt(Math.max(sm ** 2 - (4 * Math.sin(q / 2) ** 2) / (m1 * m2), 0)));
      const wa = root2.map((r) => Math.sqrt(K * (sm - r))), wo = root2.map((r) => Math.sqrt(K * (sm + r))), mono = k.map((q) => 2 * Math.sqrt(K / m1) * Math.abs(Math.sin(q / 4)));
      pl.setRange([-1, 1], [0, Math.max(...wo, ...mono) * 1.08]); pl.clear();
      const x = k.map((q) => q / Math.PI);
      pl.line(x, wa, { color: C.cyan, width: 3 }); pl.line(x, wo, { color: C.pink, width: 3 }); pl.line(x, mono, { color: C.muted, width: 1.5, dash: "2 3" });
      pl.legend([{ label: "acoustic", color: C.cyan }, { label: "optical", color: C.pink }, { label: "equal masses (for comparison)", color: C.muted, dash: "2 3" }]);
      // the chosen wave: its frequency, and how far each kind of atom moves (from (2K − M₁ω²)u₁ = 2K cos(ka/2) u₂ and its partner)
      const ka = s.q * Math.PI, rt = Math.sqrt(Math.max(sm ** 2 - (4 * Math.sin(ka / 2) ** 2) / (m1 * m2), 0)), w2 = K * (s.opt ? sm + rt : sm - rt), cc = 2 * K * Math.cos(ka / 2), e1 = [cc, 2 * K - m1 * w2], e2 = [2 * K - m2 * w2, cc], ev = Math.hypot(...e1) > Math.hypot(...e2) ? e1 : e2, nm = Math.max(Math.abs(ev[0]), Math.abs(ev[1])) || 1;
      pl.point(s.q, Math.sqrt(w2), { size: 7, color: C.amber }); rig.set({ ratio: s.ratio, ka, w: Math.sqrt(w2), u: [ev[0] / nm, ev[1] / nm] as [number, number], optical: !!s.opt });
      const lo = Math.sqrt((2 * K) / Math.max(m1, m2)), hi = Math.sqrt((2 * K) / Math.min(m1, m2));
      stats(st, [["Gap at zone edge", `${lo.toFixed(2)} – ${hi.toFixed(2)}`, "√(2K/M_heavy) to √(2K/M_light)"], ["Top of optical branch", Math.sqrt(2 * K * sm).toFixed(2), "at k = 0: √(2K(1/M₁+1/M₂))"], ["Sound speed", `${Math.sqrt(K / (2 * (m1 + m2))).toFixed(3)} a`, "slope of acoustic branch at k → 0"]]);
    }
    draw();
  }
  const s = { thd: 343, the: 250 };
  const ctls: Ctl<number>[][] = [];
  for (const t of [t2, t3]) {
    const row = controls(t);
    ctls.push([
      slider(row, "Debye temperature Θ_D (K)", 50, 2300, 1, s.thd, (v) => { s.thd = v; ctls.forEach((c) => c[0].set(v)); drawC(); }),
      slider(row, "Einstein temperature Θ_E (K)", 50, 2300, 1, s.the, (v) => { s.the = v; ctls.forEach((c) => c[1].set(v)); drawC(); }),
    ]);
  }
  const hp = new Plot(t2, { w: 760, h: 400, x: [0, 1], y: [0, 1.1], title: "Heat capacity C/3Nk_B", xLabel: "T (K)", yLabel: "C / 3Nk_B" });
  const lp = new Plot(t3, { w: 760, h: 400, x: [1, 1000], y: [1e-8, 2], xLog: true, yLog: true, title: "Log–log: the T³ law versus exponential freeze-out", xLabel: "T (K)", yLabel: "C / 3Nk_B" });
  const sts = [el("div", "", t2), el("div", "", t3)];
  for (const t of [t2, t3]) note(t, "Einstein freezes all modes out together, so his heat capacity falls exponentially; Debye keeps the soft long-wavelength sound waves, which are always excited, giving the T³ law seen in insulators. Try diamond (Θ_D ≈ 2230 K): even at room temperature it is far below Dulong–Petit.");
  function drawC() {
    const { thd, the } = s, on2 = t2.classList.contains("on"), on3 = t3.classList.contains("on");
    if (!on2 && !on3) return;
    if (on2) {
      const T = linspace(2, 1.3 * Math.max(thd, the), 300);
      hp.setRange([0, T[T.length - 1]], [0, 1.1]); hp.clear();
      hp.hline(1, { color: C.muted, dash: "2 3", label: "Dulong–Petit 3Nk_B" });
      hp.line(T, T.map((v) => debyeC(v, thd) / 3), { color: C.cyan, width: 3 });
      hp.line(T, T.map((v) => einsteinC(v, the)), { color: C.pink, width: 3, dash: "6 4" });
      hp.legend([{ label: "Debye", color: C.cyan }, { label: "Einstein", color: C.pink, dash: "6 4" }], "tl");
    } else {
      const top = 1.5 * Math.max(thd, the), T = Array.from({ length: 300 }, (_, i) => 10 ** ((Math.log10(top) * i) / 299));
      lp.setRange([1, top], [1e-8, 2]); lp.clear();
      lp.line(T, T.map((v) => debyeC(v, thd) / 3), { color: C.cyan, width: 3 });
      lp.line(T, T.map((v) => Math.max(einsteinC(v, the), 1e-12)), { color: C.pink, width: 3, dash: "6 4" });
      lp.line(T, T.map((v) => ((12 * Math.PI ** 4) / 15) * (v / thd) ** 3), { color: C.amber, width: 1.5, dash: "2 3" });
      lp.legend([{ label: "Debye", color: C.cyan }, { label: "Einstein", color: C.pink, dash: "6 4" }, { label: "(12π⁴/15)(T/Θ_D)³", color: C.amber, dash: "2 3" }], "tl");
    }
    sts.forEach((st) => stats(st, [["C at 300 K (Debye)", (debyeC(300, thd) / 3).toFixed(3), "fraction of Dulong–Petit"], ["C at 300 K (Einstein)", einsteinC(300, the).toFixed(3), "fraction of Dulong–Petit"], ["Debye T³ valid below", `≈ ${Math.round(thd / 50)} K`, "roughly Θ_D/50"]]));
  }
}
