// Checks answers on the spot and keeps the best score of each chapter on this device.
import { save } from "./store";
/** "1,5e-3", "3 × 10^8", "−13.6", "1/3" as numbers. */
export function parse(s: string): number {
  const t = s.replace(/[−–]/g, "-").replace(/\s/g, "").replace(/(\d),(\d{3})(?!\d)/g, "$1$2").replace(",", ".").replace(/[×x*·]10\^?\(?([+-]?\d+)\)?/i, "e$1").replace(/^10\^([+-]?\d+)$/, "1e$1").replace(/%$/, "");
  const f = t.match(/^([+-]?[\d.]+)\/([\d.]+)$/); return f ? +f[1] / +f[2] : t === "" ? NaN : Number(t.replace(/[^\d.eE+-].*$/, ""));
}
export function arm(box: HTMLElement, done?: (right: number, of: number) => void) {
  const qs = [...box.querySelectorAll<HTMLElement>(".q")], url = box.dataset.quiz!; const res = new Map<HTMLElement, boolean>();
  const settle = (q: HTMLElement, ok: boolean, tell = ok ? "Right." : "Not quite.") => {
    if (!res.has(q)) res.set(q, ok); q.classList.add(ok ? "right" : "wrong"); if (ok) q.classList.remove("wrong");
    const w = q.querySelector<HTMLElement>(".why")!; w.hidden = false; w.querySelector(".ok")!.textContent = tell;
    if (res.size === qs.length) {
      const n = [...res.values()].filter(Boolean).length, s = box.querySelector(".score")!;
      s.innerHTML = `<b>${n} of ${qs.length}</b> right at the first try. <button type="button" class="tbtn again">Try again</button>`;
      if (!box.dataset.exam) save((d) => { const o = d.quiz[url]; if (!o || n >= o.best || o.of !== qs.length) d.quiz[url] = { best: n, of: qs.length, t: Date.now() }; }); done?.(n, qs.length);
    }
  };
  box.addEventListener("click", (e) => {
    const t = e.target as HTMLElement; if (t.closest(".again")) { res.clear(); qs.forEach((q) => { q.classList.remove("right", "wrong"); q.querySelector<HTMLElement>(".why")!.hidden = true; q.querySelectorAll<HTMLButtonElement>(".opts button").forEach((b) => { b.className = ""; b.disabled = false; }); const i = q.querySelector("input"); if (i) i.value = ""; }); box.querySelector(".score")!.innerHTML = ""; qs[0]?.scrollIntoView({ block: "center" }); return; }
    const q = t.closest<HTMLElement>(".q"); if (!q) return;
    const b = t.closest<HTMLButtonElement>(".opts button");
    if (b && !res.has(q)) { const a = +q.dataset.a!, ok = +b.dataset.i! === a; q.querySelectorAll<HTMLButtonElement>(".opts button").forEach((x, i) => { x.disabled = true; x.className = i === a ? "good" : x === b ? "bad" : ""; }); settle(q, ok); }
    else if (t.closest(".numin button")) number(q);
  });
  box.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.target as HTMLElement).matches(".numin input")) number((e.target as HTMLElement).closest<HTMLElement>(".q")!); });
  function number(q: HTMLElement) {
    const v = parse(q.querySelector("input")!.value), a = +q.dataset.a!, tol = +q.dataset.tol!; if (!isFinite(v)) { q.querySelector("input")!.focus(); return; }
    const ok = Math.abs(v - a) <= Math.max(tol * Math.abs(a), 1e-12) + 1e-15, near = !ok && a !== 0 && Math.abs(v + a) <= tol * Math.abs(a);
    settle(q, ok, ok ? "Right." : near ? "Right size, wrong sign." : Math.abs(a) > 0 && v !== 0 && Math.abs(Math.log10(Math.abs(v / a))) > 0.95 && Math.abs(Math.log10(Math.abs(v / a)) % 1) < 0.02 ? "Check the power of ten." : "Not quite.");
  }
}
document.querySelectorAll<HTMLElement>(".quiz[data-quiz]:not([data-exam])").forEach((b) => arm(b));
document.querySelectorAll<HTMLElement>(".worked").forEach((w) => {
  const steps = [...w.querySelectorAll<HTMLElement>("ol > li, .ans")], b = w.querySelector<HTMLButtonElement>(".more")!; let n = 0;
  const show = () => { steps.forEach((s, i) => (s.hidden = i >= n)); b.textContent = n === 0 ? "Show the first step" : n < steps.length - 1 ? "Next step" : n < steps.length ? "Show the answer" : "Hide the solution"; };
  b.addEventListener("click", () => { n = n >= steps.length ? 0 : n + 1; show(); }); show();
  addEventListener("beforeprint", () => steps.forEach((s) => (s.hidden = false))); addEventListener("afterprint", show);
});
