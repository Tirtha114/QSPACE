---
title: "The Dirac Field"
key: "The Dirac Field"
part: "qft"
order: 4
summary: "Spin-½ fields: spinor representations of the Lorentz group, left- and right-handed Weyl spinors, chirality versus helicity, spin sums, quantisation with anticommutators and spin–statistics, and C, P, T."
plain: "Electrons, quarks and neutrinos are spin-½ particles, described by spinor fields. Spinors are what you get when you ask how something can transform under rotations and boosts if a full turn gives back minus itself. A spinor comes in left- and right-handed halves that only the mass connects. Quantising spinors only works if creation operators anticommute, and that is why no two electrons can share a state."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 3", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 10–12", "S. Weinberg, *The Quantum Theory of Fields*, vol. 1, ch. 5"]
labs: ["helicity_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-dirac-field"
---
## Spinors: how spin-½ things transform

The Lorentz group has six generators: three rotations $\mathbf J$ and three boosts $\mathbf K$. The combinations

$$
\mathbf J_\pm = \tfrac12\big(\mathbf J\pm i\mathbf K\big)
$$

turn out to obey **two independent copies** of the angular-momentum algebra ([*Three-Dimensional Problems and Angular Momentum*](/mechanics/three-dimensional-problems-and-angular-momentum/)). So every representation is labelled by two "spins" $(j_+,j_-)$:

- $(0,0)$: a **scalar** (one component);
- $(\frac12,0)$ and $(0,\frac12)$: **left- and right-handed Weyl spinors** (two components each);
- $(\frac12,\frac12)$: a **four-vector** (four components).

**Dirac's gamma matrices** ([*The Dirac Equation*](/mechanics/the-dirac-equation/)) give a concrete construction: any matrices with $\{\gamma^\mu,\gamma^\nu\} = 2\eta^{\mu\nu}$ make the combinations $S^{\mu\nu} = \frac i4[\gamma^\mu,\gamma^\nu]$ obey the Lorentz algebra. In the **chiral** (Weyl) basis,

$$
\gamma^\mu = \begin{pmatrix}0 & \sigma^\mu\\ \bar\sigma^\mu & 0\end{pmatrix},\qquad \sigma^\mu = (\mathbb 1,\boldsymbol\sigma),\quad \bar\sigma^\mu = (\mathbb 1,-\boldsymbol\sigma),\qquad \psi = \begin{pmatrix}\psi_L\\ \psi_R\end{pmatrix} .
$$

A **Dirac spinor** is a left-handed and a right-handed Weyl spinor stacked together. A rotation by $2\pi$ multiplies any spinor by $-1$.

## The Dirac Lagrangian and chirality

The Lorentz-invariant Lagrangian, written both ways:

$$
\mathcal L = \bar\psi\big(i\gamma^\mu\partial_\mu - m\big)\psi = i\psi_L^\dagger\bar\sigma^\mu\partial_\mu\psi_L + i\psi_R^\dagger\sigma^\mu\partial_\mu\psi_R - m\big(\psi_L^\dagger\psi_R + \psi_R^\dagger\psi_L\big),
$$

with $\bar\psi = \psi^\dagger\gamma^0$. Its Euler–Lagrange equation is the Dirac equation.

**Look at the right-hand form.** The kinetic terms never mix $\psi_L$ and $\psi_R$; **only the mass term does**. With $\gamma^5 = i\gamma^0\gamma^1\gamma^2\gamma^3$, the projectors $P_{L,R} = \frac12(1\mp\gamma^5)$ pick out the two halves.

**Chirality versus helicity.** *Helicity* is spin along the direction of motion; *chirality* is "which half of the spinor". For a **massless** fermion the two halves are independent and chirality **equals** helicity. For a massive one they differ, because you can overtake a massive particle and reverse its direction of motion (flipping helicity) but not its chirality. The [*Helicity versus chirality*](/qft/the-dirac-field/#lab-helicity_lab) lab shows the two coming together as the speed approaches $c$.

**Why it matters.** The weak interaction couples **only to $\psi_L$**. A mass term would mix $\psi_L$ with $\psi_R$, and so would break the symmetry the weak force is built on. In the Standard Model, fermion masses must therefore come from somewhere else: the **Higgs field** ([*Symmetry Breaking and the Higgs Mechanism*](/qft/symmetry-breaking-and-the-higgs-mechanism/)).

**The building blocks.** Two spinors can be combined into 16 independent "bilinears":

| Bilinear | Type | Count |
|---|---|---|
| $\bar\psi\psi$ | scalar | 1 |
| $\bar\psi\gamma^5\psi$ | pseudoscalar | 1 |
| $\bar\psi\gamma^\mu\psi$ | vector (conserved current) | 4 |
| $\bar\psi\gamma^\mu\gamma^5\psi$ | axial vector | 4 |
| $\bar\psi\sigma^{\mu\nu}\psi$ | tensor | 6 |

## Plane waves and spin sums

The Dirac equation has positive-frequency solutions $\psi = u(p)e^{-ip\cdot x}$ and negative-frequency solutions $\psi = v(p)e^{+ip\cdot x}$, with

$$
u^s(p) = \begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\ \sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix},\qquad v^s(p) = \begin{pmatrix}\sqrt{p\cdot\sigma}\,\eta^s\\ -\sqrt{p\cdot\bar\sigma}\,\eta^s\end{pmatrix},
$$

where $\xi^s$ and $\eta^s$ ($s = 1,2$) are ordinary two-component spinors that say which way the spin points. They are normalised by $\bar u^ru^s = 2m\delta^{rs}$ and $\bar v^rv^s = -2m\delta^{rs}$.

**Spin sums.** Experiments usually don't measure spins, so we average over initial spins and add over final ones. The identities that make this painless:

$$
\sum_su^s(p)\,\bar u^s(p) = \gamma\cdot p + m,\qquad \sum_sv^s(p)\,\bar v^s(p) = \gamma\cdot p - m .
$$

(The shorthand $\not p\equiv\gamma^\mu p_\mu$ is standard.) With these, spin sums turn into traces of gamma matrices, which have simple rules (chapter [*Tree-Level QED*](/qft/tree-level-qed/)).

## Quantising: why electrons must anticommute

**Expand in modes**, with operators for particles ($a$) and antiparticles ($b$) of each spin $s$:

$$
\psi(x) = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\sum_s\Big(a_{\mathbf p}^s\,u^s(p)\,e^{-ip\cdot x} + b_{\mathbf p}^{s\dagger}\,v^s(p)\,e^{ip\cdot x}\Big) .
$$

**Try commutators**, as for the scalar field. The Hamiltonian comes out as $\int E(a^\dagger a - b^\dagger b)$: every antiparticle you create **lowers** the energy, with no bottom. The vacuum would be unstable.

**Use anticommutators instead:**

$$
\{a_{\mathbf p}^r,a_{\mathbf q}^{s\dagger}\} = \{b_{\mathbf p}^r,b_{\mathbf q}^{s\dagger}\} = (2\pi)^3\delta^3(\mathbf p - \mathbf q)\,\delta^{rs} .
$$

Reordering now costs a minus sign, the bad sign flips, and

$$
H = \int\frac{d^3p}{(2\pi)^3}\,E_{\mathbf p}\sum_s\Big(a^{s\dagger}_{\mathbf p}a^s_{\mathbf p} + b^{s\dagger}_{\mathbf p}b^s_{\mathbf p}\Big),
$$

which is bounded below. ✓

**The Pauli principle falls out.** Anticommutation means $(a^\dagger)^2 = -(a^\dagger)^2$, so $(a^\dagger)^2 = 0$: you **can't** put two identical fermions into one state. Pauli exclusion is a consequence of Lorentz invariance plus a stable vacuum. Conversely, quantising a scalar with anticommutators violates causality. So half-integer spin must go with Fermi statistics and integer spin with Bose statistics: the **spin–statistics theorem**.

The $a^\dagger$ create electrons, the $b^\dagger$ create positrons, and the fermion's time-ordered two-point function is its **Feynman propagator**:

$$
S_F(p) = \frac{i(\not p + m)}{p^2 - m^2 + i\epsilon} .
$$


## Three mirrors: C, P and T

Besides rotations and boosts, three discrete operations act on the Dirac field:

- **Parity $P$** reflects space: $\psi(t,\mathbf x)\to\gamma^0\psi(t,-\mathbf x)$, swapping $\psi_L$ and $\psi_R$.
- **Charge conjugation $C$** swaps particles and antiparticles: $\psi\to-i\gamma^2\psi^*$.
- **Time reversal $T$** runs the film backwards (antiunitary, [*Symmetries and Conservation Laws*](/mechanics/symmetries-and-conservation-laws/)): it reverses momenta and spins.

**Who respects them?** Electromagnetism (QED) and the strong force (QCD) respect each one separately. The **weak interaction violates $P$ and $C$ maximally**: only left-handed neutrinos and right-handed antineutrinos take part. It also violates the combination $CP$ slightly, as observed in kaons and B mesons, a necessary ingredient for explaining why the universe contains more matter than antimatter.

**The CPT theorem.** Every local, Lorentz-invariant quantum field theory with a Hermitian Hamiltonian is invariant under the **combination** $CPT$. Consequence: particles and antiparticles have **exactly** equal masses and lifetimes. This has been tested in the neutral kaon system to about one part in $10^{18}$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Lorentz representations are labelled $(j_+,j_-)$; a Dirac spinor is a left- and a right-handed Weyl spinor, $(\frac12,0)\oplus(0,\frac12)$.
2. Only the mass term mixes chiralities; for massless fermions chirality = helicity; the weak force sees only left-handed fermions.
3. Spin sums $\sum u\bar u=\not p+m$ and $\sum v\bar v=\not p-m$ turn unpolarised calculations into traces.
4. Anticommutators are needed for a stable vacuum: spin–statistics and Pauli exclusion follow.
5. C, P and T can be violated separately (the weak force does), but CPT is a theorem.

</div>
