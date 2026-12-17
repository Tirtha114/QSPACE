---
title: "The Renormalization Group"
key: "The Renormalization Group"
part: "qft"
order: 12
summary: "How couplings change with the scale you look at: Wilson's coarse-graining, relevant and irrelevant terms, the Callan–Symanzik equation, running couplings and asymptotic freedom, fixed points and universal critical exponents."
plain: "The strength of a force depends on the distance at which you look. The renormalisation group is the bookkeeping for that dependence: zoom out step by step, averaging over the fine details, and watch how the couplings change. It explains why electric charge grows at short distances, why the strong force weakens there, and why water at its critical point behaves exactly like a magnet."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 12–13", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 23", "K. G. Wilson and J. Kogut, Phys. Rep. 12, 75 (1974)"]
labs: ["block_spin_lab", "running_coupling_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-renormalization-group"
---
## Wilson's picture: zooming out

**The procedure.** Give the theory a momentum cutoff $\Lambda$ (no modes with momentum above it, like the lattice spacing of a crystal). Then:

1. **Integrate out** the modes in a thin shell $b\Lambda < |k| < \Lambda$ (with $b$ a bit less than 1). What's left is a theory of the remaining modes, with the same kinds of terms but **different coefficients**.
2. **Rescale** momenta and fields so the cutoff is back at $\Lambda$.

Repeating this defines a **flow** of all the couplings as you zoom out. The [*Block-spin coarse-graining*](/qft/the-renormalization-group/#lab-block_spin_lab) lab does the real-space version on an Ising magnet: replace each $3\times3$ block of spins by its majority, and watch the picture flow towards order or disorder.

**Relevant, marginal, irrelevant.** Near a point where the theory looks the same at all scales, a term built from an operator of mass dimension $\Delta$ in $d$ dimensions has a coupling that scales like $b^{\Delta - d}$:

- $\Delta < d$: **relevant**, grows as you zoom out (mass terms);
- $\Delta = d$: **marginal**, changes slowly, logarithmically (the couplings of QED, QCD and $\phi^4$ in 4D);
- $\Delta > d$: **irrelevant**, shrinks as you zoom out.

**This explains renormalisability.** Whatever happens at the cutoff, the irrelevant couplings die away at long distances, leaving only the few relevant and marginal ones. **Low-energy physics is described by renormalisable theories automatically**: renormalisability is a consequence, not an assumption.

## The Callan–Symanzik equation

Defining the couplings at some "renormalisation scale" $M$ is a choice, and physics can't depend on it. Changing $M$ must be compensated by changing the coupling and rescaling the fields. For the $n$-point correlation functions this gives

$$
\Big[M\frac{\partial}{\partial M} + \beta(\lambda)\frac{\partial}{\partial\lambda} + n\,\gamma(\lambda)\Big]G^{(n)}(x_1,\dots,x_n;M,\lambda) = 0,
$$

with the **beta function** $\beta = M\,\frac{d\lambda}{dM}$ (how fast the coupling changes with scale) and the **anomalous dimension** $\gamma$ of the field. At one loop:

$$
\beta_{\phi^4} = \frac{3\lambda^2}{16\pi^2},\qquad \beta_{\rm QED}(e) = \frac{e^3}{12\pi^2},\qquad \beta_{\rm QCD}(g) = -\frac{g^3}{16\pi^2}\Big(11 - \frac{2n_f}{3}\Big),
$$

where $n_f$ is the number of quark flavours. Note the **sign**: positive for QED and $\phi^4$, negative for QCD.

## Running couplings and asymptotic freedom

Solving $\frac{d\alpha}{d\ln Q} = \beta$ at one loop:

$$
\text{QED:}\quad \frac{1}{\alpha(Q)} = \frac{1}{\alpha(\mu)} - \frac{2}{3\pi}\sum_fQ_f^2N_c^f\ln\frac{Q}{\mu},\qquad \text{QCD:}\quad \alpha_s(Q) = \frac{2\pi}{b_0\ln(Q/\Lambda_{\rm QCD})},\quad b_0 = 11 - \frac{2n_f}{3} .
$$

**QED's coupling grows** with energy, the screening of [*Radiative Corrections*](/qft/radiative-corrections/). It would blow up at a "Landau pole" at an absurdly high scale (far beyond the Planck mass), a sign that pure QED is only an effective theory.

**QCD's coupling shrinks** at high energy: **asymptotic freedom** (Gross, Wilczek and Politzer, 1973), as long as $n_f\le16$. The gluons, which carry colour themselves, *anti*-screen, and win over the quarks' screening (the 11 versus the $\frac23n_f$).

- **At high energy**, quarks inside a proton behave almost as free particles, explaining why deep inelastic scattering looks like hitting point-like constituents (Bjorken scaling).
- **At low energy**, around $\Lambda_{\rm QCD}\approx0.2$–$0.3$ GeV, the coupling becomes strong and **confines** quarks into hadrons. That is why we never see a free quark.

The [*Running couplings*](/qft/the-renormalization-group/#lab-running_coupling_lab) lab plots both.

## Fixed points and universality

**Fixed points.** A zero of the beta function, $\beta(\lambda_*) = 0$, is a **fixed point**: the theory looks the same at every scale. Near a continuous (second-order) phase transition, a magnet or a fluid has a correlation length $\xi\to\infty$ and is described by exactly such a scale-invariant theory.

**The Wilson–Fisher fixed point.** For the scalar field in $d = 4 - \epsilon$ dimensions, the coupling has dimension $\epsilon$, and

$$
\beta(\lambda) = -\epsilon\lambda + \frac{3\lambda^2}{16\pi^2}\quad\Longrightarrow\quad \lambda_* = \frac{16\pi^2\epsilon}{3} .
$$

The first term pushes $\lambda$ up as you zoom out, the second pushes it down; they balance at $\lambda_*$.

**Critical exponents.** Linearising the flow around the fixed point gives how quantities diverge at the transition, for example the correlation length $\xi\propto|T - T_c|^{-\nu}$ with

$$
\nu = \frac12 + \frac{\epsilon}{12} + O(\epsilon^2)\qquad\text{(Ising class)} .
$$

At $\epsilon = 1$ (three dimensions) this gives about 0.58 at first order; the accurate value is 0.630.

**Universality.** The exponents depend only on the dimension and the symmetry, **not** on microscopic details. The liquid–gas critical point of water and the ordering of a uniaxial magnet share the same numbers, because both flow to the same fixed point. This is the renormalisation group's most striking prediction, and it has been confirmed experimentally many times.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Zooming out (integrating out short distances) makes couplings flow; dimension decides relevant, marginal or irrelevant.
2. Irrelevant couplings die away, so low-energy physics is automatically renormalisable.
3. Callan–Symanzik: $[M\partial_M+\beta\partial_\lambda+n\gamma]G^{(n)}=0$; β > 0 for QED, β < 0 for QCD.
4. QED's coupling grows with energy; QCD's shrinks (asymptotic freedom) and becomes strong near 0.2–0.3 GeV (confinement).
5. Fixed points describe critical phenomena; exponents like ν ≈ 0.63 are universal.

</div>
