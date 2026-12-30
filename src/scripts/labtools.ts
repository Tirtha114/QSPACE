// The strip under every lab's name: guided tour, challenges, notebook, a link that keeps the settings, and sound.
import { C, Plot } from "../labs/kit";
import { sound } from "../labs/sound";
import { goTab, knob, knobs, openTab, pack, reading, readings, restore, setup, unpack, type Setup } from "../labs/state";
import type { Guide, Move, Test } from "../data/guide-types";
import { copy, download, escape, load, save, toast, u } from "./store";

const ICON: Record<string, string> = {
  tour: "M5 19V5l12 4-12 4", goal: "M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 6L12 16.4 6.6 19.4l1.2-6L3.4 9.3l6-.7z", book: "M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 4v16M12 8h4M12 12h4",
  link: "M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5", loud: "M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11", mute: "M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4", reset: "M5 12a7 7 0 1 0 2-5M5 4v4h4",
};
const svg = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent?: Element, html = "") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; parent?.appendChild(e); return e; };
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Move controls one after another, showing which. */
export async function perform(lab: HTMLElement, moves: Move[], show = true): Promise<string[]> {
  const missed: string[] = [];
  for (const [k, v] of moves) {
    if (k === "tab") { if (!goTab(lab, v as string)) missed.push(`tab ${v}`); await pause(30); continue; }
    if (k === "press") { const all = [...lab.querySelectorAll<HTMLButtonElement>(".lab-body button")].filter((x) => x.offsetParent && !x.closest(".lab-tabs")), text = (x: Element) => (x.textContent || "").replace(/\s+/g, " ").trim().toLowerCase(), w = String(v).toLowerCase(), b = all.find((x) => text(x) === w) ?? all.find((x) => text(x).includes(w)); if (b) b.click(); else missed.push(`button ${v}`); await pause(30); continue; }
    const c = knob(lab, k); if (!c) { missed.push(k); continue; }
    if (!c.set(v)) missed.push(`${k} = ${v}`);
    if (show) { const e = (knob(lab, k) ?? c).el; e.classList.remove("moved"); void e.offsetWidth; e.classList.add("moved"); setTimeout(() => e.classList.remove("moved"), 2200); }
    await pause(15);
  }
  return missed;
}
/** Is a challenge met by what the lab shows now? */
export function passes(lab: HTMLElement, tests: Test[]): boolean {
  return tests.every(([k, op, want]) => {
    let text = "", v = NaN;
    if (k === "tab") { text = lab.querySelector(".lab-tabs .on")?.textContent ?? ""; }
    else if (k.startsWith("ctl:")) { const c = knob(lab, k.slice(4)); if (!c) return false; const x = c.get(); text = String(x); v = typeof x === "number" ? x : toNum(text); }
    else if (k === "says") text = [...lab.querySelectorAll<HTMLElement>(".verdict")].filter((e) => e.offsetParent).map((e) => e.textContent).join(" ");
    else { const r = reading(lab, k); if (!r) return false; text = r.text; v = r.value; }
    if (op === "has") return text.toLowerCase().includes(String(want).toLowerCase());
    const w = +want; return op === ">" ? v > w : op === "<" ? v < w : op === "=" ? Math.abs(v - w) < 1e-9 + 1e-6 * Math.abs(w) : Math.abs(v - w) <= 0.02 * Math.max(Math.abs(w), 1e-12);
  });
}

interface Row { t: number; tab: string; k: Record<string, string | number | boolean>; r: Record<string, string> }
interface Book { guess?: number; rows: Row[]; end: string }
const bookKey = (id: string) => `qspace.book.${id}`;
const readBook = (id: string): Book => { try { return { rows: [], end: "", ...JSON.parse(localStorage.getItem(bookKey(id)) || "{}") }; } catch { return { rows: [], end: "" }; } };

function tools(slot: HTMLElement) {
  const lab = slot.querySelector<HTMLElement>(".lab"), id = slot.dataset.lab!; if (!lab || lab.querySelector(".labbar")) return;
  const g = JSON.parse(slot.querySelector(".guide")?.textContent || "null") as Guide | null, name = slot.dataset.title ?? "Lab", alone = slot.hasAttribute("data-alone");
  const bar = make("div", "labbar"), box = make("div", "labside"); lab.querySelector(".lab-head")!.after(bar, box); box.hidden = true;
  const first: Setup = setup(lab); let open = "";
  const btn = (key: string, label: string, f: () => void) => { const b = make("button", "", bar, `${svg(ICON[key])}<span>${label}</span>`) as HTMLButtonElement; b.type = "button"; b.addEventListener("click", f); return b; };
  const panel = (key: string, draw: () => void, b: () => HTMLButtonElement) => () => { const same = open === key; open = same ? "" : key; box.hidden = same; box.className = `labside ${key}`; bar.querySelectorAll("button[aria-expanded]").forEach((x) => x.setAttribute("aria-expanded", "false")); if (!same) { b().setAttribute("aria-expanded", "true"); draw(); } };
  const close = () => { open = ""; box.hidden = true; bar.querySelectorAll("button[aria-expanded]").forEach((x) => x.setAttribute("aria-expanded", "false")); };

  // ------------------------------------------------ guided tour
  if (g) {
    let i = 0; const draw = async () => {
      const s = g.tour[i], n = g.tour.length;
      box.innerHTML = `<div class="step"><b>${i + 1} of ${n}</b><p>${s.say}</p></div><div class="steps"><button type="button" class="tbtn" data-d="-1" ${i ? "" : "disabled"}>← Back</button><button type="button" class="tbtn next" data-d="1">${i < n - 1 ? "Next →" : "Finish"}</button></div>`;
      if (s.do) await perform(lab, s.do);
    };
    const b = btn("tour", "Guided tour", () => { i = 0; run(); }), run = panel("tour", draw, () => b); b.setAttribute("aria-expanded", "false");
    box.addEventListener("click", (e) => { const d = +((e.target as HTMLElement).closest<HTMLElement>("[data-d]")?.dataset.d ?? 0); if (!d || open !== "tour") return; i += d; if (i >= g.tour.length) { close(); toast(g.goals.length ? "Tour finished. Try a challenge next." : "Tour finished"); } else draw(); });
  }
  // ------------------------------------------------ challenges
  if (g?.goals.length) {
    const done = () => load().goals[id] ?? [], label = () => `Challenges ${done().length}/${g.goals.length}`; let shown = new Set<number>(), helped = -1;
    const draw = () => { const d = done(); box.innerHTML = `<ol class="goals">${g.goals.map((q, i) => `<li class="${d.includes(i) ? "done" : ""}"><p>${q.t}</p>${shown.has(i) ? `<small>${q.hint}</small>` : ""}<span>${d.includes(i) ? "<b>Done ✓</b>" : `<button type="button" class="tbtn" data-hint="${i}">Hint</button>`}<button type="button" class="tbtn" data-show="${i}">Show me</button></span></li>`).join("")}</ol>`; };
    const b = btn("goal", label(), () => run()), run = panel("goal", draw, () => b); b.setAttribute("aria-expanded", "false");
    box.addEventListener("click", async (e) => {
      const t = e.target as HTMLElement, h = t.closest<HTMLElement>("[data-hint]"), s = t.closest<HTMLElement>("[data-show]");
      if (h) { shown.add(+h.dataset.hint!); draw(); } if (s) { helped = +s.dataset.show!; shown.add(helped); draw(); await perform(lab, g.goals[helped].by); }
    });
    const start = g.goals.map((q) => passes(lab, q.is)); let wait = 0;
    const check = () => {
      if (!lab.isConnected || !lab.offsetParent) return; const d = done();
      g.goals.forEach((q, i) => {
        if (d.includes(i)) return; const ok = passes(lab, q.is);
        if (!ok) { start[i] = false; if (helped === i) helped = -1; return; }
        if (open === "tour") { start[i] = true; return; }          // the tour did it, not the visitor
        if (start[i] || helped === i) return;                     // already so when the page opened, or shown by "Show me"
        save((s) => { const a = (s.goals[id] ??= []); if (!a.includes(i)) a.push(i); }); sound.chime(); toast(`Challenge met: ${q.t.replace(/<[^>]+>/g, "")}`); b.querySelector("span")!.textContent = label(); if (open === "goal") draw();
      });
    };
    const soon = () => { clearTimeout(wait); wait = window.setTimeout(check, 350); };
    lab.addEventListener("input", soon); lab.addEventListener("click", soon); addEventListener("qspace:saved", () => { b.querySelector("span")!.textContent = label(); });
  }
  // ------------------------------------------------ notebook
  {
    let book = readBook(id), ax = "", ay = ""; const keep = () => { try { localStorage.setItem(bookKey(id), JSON.stringify(book)); } catch { toast("This device has no room to save the notebook"); } };
    const take = (): Row => ({ t: Date.now(), tab: lab.querySelector(".lab-tabs .on")?.textContent?.trim() ?? "", k: Object.fromEntries(knobs(lab).map((x) => [x.key, x.get()])), r: Object.fromEntries(readings(lab).map((x) => [x.key, x.text])) });
    const columns = () => {
      const rows = book.rows.slice(-60), tab = rows.at(-1)?.tab, R = rows.filter((x) => x.tab === tab), ks = [...new Set(R.flatMap((x) => Object.keys(x.k)))], rs = [...new Set(R.flatMap((x) => Object.keys(x.r)))];
      const vary = ks.filter((k) => new Set(R.map((x) => String(x.k[k]))).size > 1), same = ks.filter((k) => !vary.includes(k) && R.length);
      return { R, tab, vary, same, rs };
    };
    const val = (row: Row, c: string) => (c[0] === "k" ? row.k[c.slice(2)] : row.r[c.slice(2)]), number = (x: unknown) => (typeof x === "number" ? x : typeof x === "string" ? toNum(x) : NaN);
    const chart = (host: HTMLElement, R: Row[], cols: string[]) => {
      host.innerHTML = ""; const good = cols.filter((c) => { const v = R.map((r) => number(val(r, c))); return v.filter(isFinite).length > 2 && new Set(v).size > 2; }); if (good.length < 2) { make("p", "labnote", host, "Record three or more readings at different settings to see them on a graph."); return; }
      if (!good.includes(ax)) ax = good[0]; if (!good.includes(ay) || ay === ax) ay = good.find((c) => c[0] === "r" && c !== ax) ?? good.find((c) => c !== ax)!;
      const pick = make("div", "bookaxes", host, `<label>Up <select data-ax="y">${good.map((c) => `<option value="${escape(c)}" ${c === ay ? "selected" : ""}>${escape(c.slice(2))}</option>`).join("")}</select></label><label>Along <select data-ax="x">${good.map((c) => `<option value="${escape(c)}" ${c === ax ? "selected" : ""}>${escape(c.slice(2))}</option>`).join("")}</select></label>`);
      pick.addEventListener("change", (e) => { const s = e.target as HTMLSelectElement; if (s.dataset.ax === "x") ax = s.value; else ay = s.value; chart(host, R, cols); });
      const P = R.map((r) => [number(val(r, ax)), number(val(r, ay))]).filter(([a, b]) => isFinite(a) && isFinite(b)).sort((a, b) => a[0] - b[0]), X = P.map((p) => p[0]), Y = P.map((p) => p[1]);
      const pad = (v: number[]): [number, number] => { const a = Math.min(...v), b = Math.max(...v), d = (b - a || Math.abs(a) || 1) * 0.08; return [a - d, b + d]; };
      const pl = new Plot(host, { w: 640, h: 320, x: pad(X), y: pad(Y), title: `My readings: ${ay.slice(2)} against ${ax.slice(2)}`, xLabel: ax.slice(2), yLabel: ay.slice(2), margin: { l: 74, r: 18, t: 34, b: 46 } });
      const L = line(X, Y), pos = X.every((v) => v > 0) && Y.every((v) => v > 0), W = pos ? line(X.map(Math.log), Y.map(Math.log)) : null, best = W && W.r2 > L.r2 + 0.002 ? "power" : "line", xs = Array.from({ length: 90 }, (_, i) => X[0] + ((X[X.length - 1] - X[0]) * i) / 89);
      if (Math.max(L.r2, W?.r2 ?? 0) > 0.7) pl.line(xs, xs.map((x) => (best === "power" ? Math.exp(W!.a) * x ** W!.b : L.a + L.b * x)), { color: C.amber, width: 2, dash: "6 4" });
      P.forEach(([a, b]) => pl.point(a, b, { color: C.cyan, size: 5.5 }));
      const f = (v: number) => (v !== 0 && (Math.abs(v) >= 1e4 || Math.abs(v) < 1e-3) ? v.toExponential(2) : String(+v.toPrecision(3)));
      make("p", "labnote", host, `Straight line: up = ${f(L.a)} ${L.b < 0 ? "−" : "+"} ${f(Math.abs(L.b))} × along, fits ${(100 * Math.max(0, L.r2)).toFixed(1)} %.${W ? ` Power law: up ∝ along<sup>${W.b.toFixed(2)}</sup>, fits ${(100 * Math.max(0, W.r2)).toFixed(1)} %.` : ""}`);
    };
    const table = (R: Row[], vary: string[], rs: string[]) => `<table class="res"><thead><tr><th>#</th>${vary.map((k) => `<th>${escape(k)}</th>`).join("")}${rs.map((k) => `<th>${escape(k)}</th>`).join("")}</tr></thead><tbody>${R.map((r, i) => `<tr><td>${i + 1}</td>${vary.map((k) => `<td>${escape(String(r.k[k] ?? "–"))}</td>`).join("")}${rs.map((k) => `<td>${escape(r.r[k] ?? "–")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const draw = () => {
      const { R, tab, vary, same, rs } = columns(), sl = knobs(lab).filter((x) => x.kind === "range");
      box.innerHTML = `${g ? `<section><h6>1 · Predict</h6><p>${g.ask.q}</p><div class="guesses">${g.ask.o.map((o, i) => `<button type="button" class="tbtn" data-g="${i}" aria-pressed="${book.guess === i}">${o}</button>`).join("")}</div>${book.guess !== undefined && R.length > 2 ? `<p class="said"><b>${book.guess === g.ask.a ? "Your prediction was right." : `You predicted “${g.ask.o[book.guess] ?? ""}”. The answer: ${g.ask.o[g.ask.a]}`}</b> ${g.ask.why}</p>` : book.guess !== undefined ? '<p class="said">Noted. Now measure: the answer appears after three readings.</p>' : ""}</section>` : ""}
        <section><h6>${g ? "2" : "1"} · Measure</h6><p>Set the controls, then record what the lab shows. Or let it run through a slider for you.</p>
          <div class="btnrow"><button type="button" class="lbtn primary" data-b="rec">Record this reading</button>${sl.length ? `<label class="sweep">Run through <select>${sl.map((x) => `<option>${escape(x.key)}</option>`).join("")}</select></label><button type="button" class="lbtn" data-b="sweep">12 readings</button>` : ""}${R.length ? '<button type="button" class="lbtn" data-b="undo">Remove last</button><button type="button" class="lbtn" data-b="clear">Empty the table</button>' : ""}</div>
          ${R.length ? `<div class="bookrows">${table(R, vary, rs)}</div>${same.length ? `<p class="labnote">Kept the same${tab ? ` (${escape(tab)})` : ""}: ${same.map((k) => `${escape(k)} = ${escape(String(R[0].k[k]))}`).join("; ")}</p>` : ""}` : ""}<div class="bookplot"></div></section>
        <section><h6>${g ? "3" : "2"} · Conclude</h6><textarea aria-label="My conclusion" placeholder="What did you find? Does it agree with the theory in the chapter?">${escape(book.end)}</textarea>
          <div class="btnrow"><button type="button" class="lbtn" data-b="print">Print the report</button><button type="button" class="lbtn" data-b="csv" ${R.length ? "" : "disabled"}>Save as table (CSV)</button></div></section>`;
      if (R.length) chart(box.querySelector<HTMLElement>(".bookplot")!, R, [...vary.map((k) => `k:${k}`), ...rs.map((k) => `r:${k}`)]);
      box.querySelector("textarea")!.addEventListener("input", (e) => { book.end = (e.target as HTMLTextAreaElement).value; keep(); });
    };
    const b = btn("book", "Notebook", () => run()), run = panel("book", draw, () => b); b.setAttribute("aria-expanded", "false");
    box.addEventListener("click", async (e) => {
      if (open !== "book") return; const t = e.target as HTMLElement, q = t.closest<HTMLElement>("[data-g]"), w = t.closest<HTMLElement>("[data-b]")?.dataset.b;
      if (q) { book.guess = +q.dataset.g!; keep(); draw(); return; } if (!w) return;
      if (w === "rec") { const r = take(); if (!Object.keys(r.r).length) toast("This view has no readouts to record: the settings were noted"); book.rows.push(r); }
      else if (w === "undo") book.rows.pop(); else if (w === "clear") { if (!confirm("Remove every reading of this lab?")) return; book.rows = []; }
      else if (w === "sweep") {
        const key = box.querySelector<HTMLSelectElement>(".sweep select")!.value, c = knob(lab, key), i = c?.el.querySelector<HTMLInputElement>("input"); if (!c || !i) return;
        const a = +i.min, z = +i.max, was = +i.value, st = +i.step || (z - a) / 100; (t as HTMLButtonElement).disabled = true;
        for (let n = 0; n < 12; n++) { const v = a + Math.round(((z - a) * n) / 11 / st) * st; knob(lab, key)?.set(+Math.min(z, v).toFixed(10)); await pause(70); book.rows.push(take()); } knob(lab, key)?.set(was); ax = `k:${key}`;
      } else if (w === "csv") { const { R, vary, same, rs } = columns(), cs = [...vary, ...same], q2 = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s); download(`qspace ${name} readings.csv`, "\ufeff" + [[...cs, ...rs].map(q2).join(","), ...R.map((r) => [...cs.map((k) => q2(String(r.k[k] ?? ""))), ...rs.map((k) => q2(r.r[k] ?? ""))].join(","))].join("\n"), "text/csv"); return; }
      else if (w === "print") { report(); return; }
      keep(); draw();
    });
    const report = () => {
      const { R, vary, same, rs } = columns(), d = make("div", "report", document.body, `<h1>Lab report: ${escape(name)}</h1><p class="who">Name: <span>${escape(load().name ?? "")}</span> Date: <span>${new Date().toLocaleDateString()}</span></p>${g ? `<h2>Prediction</h2><p>${g.ask.q}</p><p><b>${book.guess === undefined ? "No prediction made" : escape(g.ask.o[book.guess] ?? "")}</b></p>` : ""}<h2>Readings</h2>${R.length ? table(R, vary, rs) : "<p>None recorded.</p>"}${same.length ? `<p>Kept the same: ${same.map((k) => `${escape(k)} = ${escape(String(R[0].k[k]))}`).join("; ")}</p>` : ""}<div class="rp"></div><h2>Conclusion</h2><p>${escape(book.end).replace(/\n/g, "<br>") || "<i>Not written yet.</i>"}</p><footer>QSpace · ${escape(name)}</footer>`);
      const pl = box.querySelector(".bookplot svg"); if (pl) d.querySelector(".rp")!.appendChild(pl.cloneNode(true));
      document.body.classList.add("reporting"); const end = () => { document.body.classList.remove("reporting"); d.remove(); removeEventListener("afterprint", end); }; addEventListener("afterprint", end); print();
    };
  }
  // ------------------------------------------------ link, sound, start again
  btn("link", "Copy link", () => copy(`${location.origin}${u(`/labs/${id}/`)}#s=${pack(setup(lab), first)}`, "Link copied. It opens the lab with these settings."));
  const sb = btn(sound.on ? "loud" : "mute", sound.on ? "Sound on" : "Sound off", () => sound.set(!sound.on)); sb.classList.add("snd");
  const say = () => { sb.innerHTML = `${svg(ICON[sound.on ? "loud" : "mute"])}<span>${sound.on ? "Sound on" : "Sound off"}</span>`; sb.setAttribute("aria-pressed", String(sound.on)); }; say(); sb.addEventListener("click", () => { document.querySelectorAll(".labbar .snd").forEach((x) => x.dispatchEvent(new Event("say"))); }); sb.addEventListener("say", say);
  lab.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest(".lab-body button, .lab-panel button, .tg")) sound.key(); });
  btn("reset", "Start again", () => { restore(lab, first); toast("The lab is as it was"); });
  if (alone && location.hash.startsWith("#s=")) { const s = unpack(location.hash.slice(3)); if (s) { restore(lab, s); toast("Opened with the shared settings"); } }
  slot.dataset.tools = "1"; slot.dispatchEvent(new CustomEvent("qspace:tools"));
}
import { num as toNum } from "../labs/state";
/** Best straight line through points, and how much of the spread it explains. */
function line(x: number[], y: number[]) { const n = x.length, mx = x.reduce((a, b) => a + b, 0) / n, my = y.reduce((a, b) => a + b, 0) / n; let xx = 0, xy = 0, yy = 0; for (let i = 0; i < n; i++) { xx += (x[i] - mx) ** 2; xy += (x[i] - mx) * (y[i] - my); yy += (y[i] - my) ** 2; } const b = xx ? xy / xx : 0; return { a: my - b * mx, b, r2: xx && yy ? (xy * xy) / (xx * yy) : 0 }; }

for (const slot of document.querySelectorAll<HTMLElement>(".labslot[data-lab]")) {
  const live = slot.querySelector<HTMLElement>("[data-live-lab]");
  if (!live || live.dataset.ready) requestAnimationFrame(() => tools(slot)); else live.addEventListener("qspace:lab", () => tools(slot), { once: true });
}
