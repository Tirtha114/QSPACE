// Checks the exercises: every number is recomputed from its `calc`, every formula is typeset, every link leads somewhere.
// Usage: node tools/check_learn.mjs
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import katex from "katex";

const SITE = fileURLToPath(new URL("..", import.meta.url)), dir = join(SITE, "src/data/learn");
const parts = JSON.parse(await readFile(join(SITE, "src/data/parts.json"), "utf8")), urls = new Set(parts.flatMap((p) => p.chapters.map((c) => c.url)));
const K = { pi: Math.PI, sqrt: Math.sqrt, exp: Math.exp, ln: Math.log, log10: Math.log10, log2: Math.log2, sin: Math.sin, cos: Math.cos, tan: Math.tan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, coth: (x) => 1 / Math.tanh(x), acos: Math.acos, asin: Math.asin, atan: Math.atan, abs: Math.abs, cbrt: Math.cbrt,
  h: 6.62607015e-34, hbar: 1.054571817e-34, e: 1.602176634e-19, me: 9.1093837e-31, mp: 1.67262192e-27, mn: 1.67492750e-27, u: 1.66053907e-27, kB: 1.380649e-23, c: 299792458, eps0: 8.8541878128e-12, mu0: 1.25663706212e-6, muB: 9.2740100783e-24, NA: 6.02214076e23, alpha: 7.2973525693e-3, a0: 5.29177210903e-11, Ry: 13.605693, G: 6.6743e-11, sigmaSB: 5.670374e-8, R: 8.314462618, phi0: 2.067833848e-15, H2: (p) => -(p ? p * Math.log2(p) : 0) - (1 - p ? (1 - p) * Math.log2(1 - p) : 0) };
let bad = 0, n = 0, nums = 0; const seen = new Set(), say = (...a) => { bad++; console.log(...a); }, spread = [0, 0, 0, 0, 0];
const texts = (s, at) => { for (const m of s.replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => { tex(x, at); return ""; }).matchAll(/\$([^$]+)\$/g)) tex(m[1], at); if ((s.match(/\$/g) || []).length % 2) say(at, "odd number of $:", s.slice(0, 80)); for (const m of s.matchAll(/\]\((\/[^)#]*)/g)) if (!urls.has(m[1]) && !m[1].startsWith("/labs/")) say(at, "no such page:", m[1]); };
const tex = (x, at) => { try { katex.renderToString(x, { throwOnError: true, strict: false }); } catch (e) { say(at, "formula:", x, e.message); } };
for (const f of (await readdir(dir)).filter((f) => f.endsWith(".ts"))) {
  const part = f.slice(0, -3), D = (await import(pathToFileURL(join(dir, f)))).default;
  for (const [slug, L] of Object.entries(D)) {
    const at = `${part}/${slug}`; n++; seen.add(`/${at}/`); if (!urls.has(`/${at}/`)) say(at, "is not a chapter");
    for (const q of L.needs) if (!urls.has(`/${q}/`)) say(at, "needs an unknown chapter:", q);
    for (const t of [L.simple, L.deeper.t, L.deeper.x, L.worked.q, ...L.worked.s, L.worked.a, L.story?.x ?? ""]) texts(t, at);
    for (const q of L.quiz) {
      [q.q, q.why, q.unit ?? "", ...(q.o ?? [])].forEach((t) => texts(t, at));
      if (q.o) { if (!(q.a >= 0 && q.a < q.o.length) || new Set(q.o).size !== q.o.length) say(at, "options:", q.q); spread[q.a]++; continue; }
      nums++; if (!q.calc) { say(at, "no calc:", q.q); continue; }
      const v = new Function(...Object.keys(K), `"use strict"; return (${q.calc});`)(...Object.values(K)), tol = q.tol ?? 0.03;
      if (!(Math.abs(v - q.n) <= Math.max(0.5 * tol * Math.abs(q.n), 1e-12))) say(at, `answer ${q.n}, computed ${v}:`, q.q);
    }
  }
}
const missing = [...urls].filter((u) => !seen.has(u));
console.log(`${n} chapters, ${nums} numbers recomputed, right answers at A–E: ${spread.join(" ")}, ${bad} problems, ${missing.length} chapters without exercises${process.argv.includes("-v") ? `: ${missing.join(" ")}` : ""}`);
process.exitCode = bad ? 1 : 0;
