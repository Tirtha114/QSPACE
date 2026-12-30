// Chapter markdown as plain words, for the search index and reading aids.
const SYM: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η", theta: "θ", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ",
  sigma: "σ", tau: "τ", phi: "φ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω", Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
  hbar: "ħ", infty: "∞", partial: "∂", nabla: "∇", times: "×", cdot: "·", pm: "±", to: "→", rightarrow: "→", leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", ne: "≠", approx: "≈", simeq: "≃", sim: "~",
  propto: "∝", dagger: "†", langle: "⟨", rangle: "⟩", ket: "", bra: "", sum: "Σ", int: "∫", prod: "∏", otimes: "⊗", oplus: "⊕", in: "∈", ell: "ℓ", uparrow: "↑", downarrow: "↓", dots: "…", cdots: "…", ldots: "…",
  sin: "sin", cos: "cos", tan: "tan", exp: "exp", ln: "ln", log: "log", tr: "tr", max: "max", min: "min", circ: "°", equiv: "≡", ll: "≪", gg: "≫", sqrt: "√",
};
export const mathText = (m: string) => m.replace(/\\(?:text|mathrm|rm|mathbf|mathcal|mathbb|boldsymbol|hat|vec|bar|tilde|operatorname|big|Big|left|right|quad|qquad|,|;|!|tfrac|dfrac|frac|begin\{\w+\}|end\{\w+\})/g, " ")
  .replace(/\\([A-Za-z]+)/g, (_, w) => SYM[w] ?? " ").replace(/[\\{}^_&$]/g, " ").replace(/\s+/g, " ").trim();
export function plain(md: string): string {
  return md.replace(/^import .*$/gm, "").replace(/<[^>]+>/g, " ").replace(/\$\$([\s\S]*?)\$\$/g, (_, m) => ` ${mathText(m)} `).replace(/\$([^$\n]+)\$/g, (_, m) => mathText(m))
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^[#>|\-*\d.\s]*(?=\S)/gm, "").replace(/[*`|]/g, "").replace(/\\([_#%&])/g, "$1").replace(/\s+/g, " ").trim();
}
