---
title: "QFT Foundations"
key: "QFT Foundations"
part: "qft"
order: 17
summary: "What a quantum field theory is at bottom: why fields follow from particles plus relativity, the axioms, spin–statistics and CPT, Haag's theorem, the entangled vacuum and the Unruh effect, and the effective-field-theory view."
plain: "Quantum field theory is the most precisely tested theory in science, yet its mathematical foundations are not finished. Some of its consequences follow from almost nothing: that matter particles obey the exclusion principle, and that the laws look the same if you swap particles for antiparticles, reflect space and reverse time. The empty vacuum turns out to be highly entangled, and an accelerating observer sees it as warm. Today most physicists read every quantum field theory as an approximation valid up to some energy."
refs: ["M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 12, 22–23", "M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 3 (§3.6) and ch. 12", "S. Weinberg, *The Quantum Theory of Fields*, vol. 1 (Cambridge, 1995), ch. 4–5", "R. Haag, *Local Quantum Physics*, 2nd ed. (Springer, 1996)"]
labs: ["unruh_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=qft-foundations"
---
## Why fields at all

Start from **particles**, **relativity**, and the **cluster decomposition principle**: experiments done far apart give uncorrelated results. Weinberg showed that interactions satisfying both Lorentz invariance and clustering are most naturally built from creation and annihilation operators assembled into **fields** $\psi_l(x)$ that

- transform covariantly (as scalars, spinors, vectors…), and
- commute (or anticommute) at spacelike separation.

**Causality then forces antiparticles**: to make the commutator vanish outside the light cone, the field must contain both $a$ (destroying particles) and $b^\dagger$ (creating antiparticles) terms, as in [*Field Quantization*](/qft/field-quantization/).

So fields are less a starting assumption than the only known way to make the relativistic quantum mechanics of particles consistent.

## What is a quantum field theory, exactly?

**The Wightman axioms** (1950s), roughly:
1. a Hilbert space carrying the symmetries of spacetime (the Poincaré group) as unitary operators;
2. a unique vacuum, unchanged by those symmetries;
3. all energies and momenta inside the forward light cone (energy is positive);
4. fields are operator-valued **distributions**: you must smear them over a small region, because $\phi(x)$ at a single point is too singular;
5. fields transform covariantly;
6. **local commutativity**: fields commute or anticommute at spacelike separation;
7. the vacuum is "cyclic": acting on it with fields reaches every state.

The **Osterwalder–Schrader axioms** are the equivalent imaginary-time version, which is how lattice QFT connects to real-time physics. **Haag–Kastler** (algebraic QFT) replaces fields by algebras of observables attached to spacetime regions.

**An unfinished foundation.** Only free theories and some interacting theories in two and three dimensions (e.g. $\phi^4$, by Glimm and Jaffe) have been constructed rigorously. Whether four-dimensional Yang–Mills theory exists, with a "mass gap" (its lightest particle having positive mass), is one of the seven **Millennium Prize problems**.

## Two theorems from almost nothing

**Spin–statistics.** In any theory satisfying the axioms, integer-spin fields must **commute** and half-integer-spin fields must **anticommute** at spacelike separation. The wrong choice violates either locality or the positivity of energy (Pauli 1940; Burgoyne, Lüders and Zumino 1958). For the free Dirac field you saw it directly: with commutators the Hamiltonian had no bottom ([*The Dirac Field*](/qft/the-dirac-field/)). **The exclusion principle, and with it all of chemistry, is a theorem of relativistic quantum field theory.**

**The CPT theorem.** Every Lorentz-invariant local quantum field theory with a Hermitian Hamiltonian is unchanged by the **combination** of charge conjugation $C$, parity $P$ and time reversal $T$ (Lüders, Pauli, Schwinger, Jost). Consequences: particles and antiparticles have exactly equal masses and lifetimes, tested to about $10^{-18}$ for the neutral kaon masses and to parts per trillion for the proton–antiproton charge-to-mass ratio. $C$, $P$ and $T$ **separately** are violated by the weak interaction (Wu 1957; Cronin and Fitch 1964), but CPT is not.

## Haag's theorem: a warning about the formalism

**The theorem** (Haag, 1955). The interaction picture used in textbooks ([*Feynman Diagrams*](/qft/feynman-diagrams/)) can't exist rigorously: if an interacting field were unitarily equivalent to a free field at one moment, and the vacuum were invariant under spacetime symmetries, the theory would have to be free.

**Why.** With infinitely many degrees of freedom, there are many **inequivalent** ways to represent the canonical commutation relations, and interacting and free fields live in different ones. This can't happen in ordinary quantum mechanics with finitely many degrees of freedom (the Stone–von Neumann theorem guarantees uniqueness).

**Why perturbation theory works anyway.** It is always used with regulators (a finite box, a momentum cutoff) where the theorem doesn't apply, followed by renormalisation. Haag's theorem is a warning about the formalism, not about the physics.

## The vacuum is entangled, and acceleration makes it warm

**Reeh–Schlieder theorem.** Acting on the vacuum with operators confined to **any** small region of spacetime can approximate **any** state of the whole theory. Equivalently, the vacuum is highly **entangled** between a region and its surroundings ([*Tensor Products*](/foundations/tensor-products/)): no local operator annihilates it.

A practical face of this: the entanglement entropy of a region of size $R$ in the ground state grows with the **area** of its boundary, $S\sim R^{d-1}/\epsilon^{d-1}$ (with $\epsilon$ a short-distance cutoff), not with its volume. This "area law" connects to the entropy of black holes, $S = A/4G$.

**The Unruh effect.** A detector with constant proper acceleration $a$, moving through the vacuum, responds as if it were sitting in a **thermal bath** at temperature

$$
T_U = \frac{\hbar a}{2\pi c\,k_B}\approx4\times10^{-21}\ \text{K per m/s}^2 .
$$

The reason is entanglement: the accelerated observer can never see beyond a horizon, and the vacuum, restricted to the region they can see (the Rindler wedge), is a thermal state with respect to their own notion of time (Bisognano and Wichmann). **Hawking radiation** from black holes is the gravitational cousin, with

$$
T_H = \frac{\hbar c^3}{8\pi GMk_B},
$$

about $6\times10^{-8}$ K for a black hole of one solar mass. The [*Unruh and Hawking temperatures*](/qft/qft-foundations/#lab-unruh_lab) lab computes both.

## The modern view: effective field theory

Wilson's renormalisation group ([*The Renormalization Group*](/qft/the-renormalization-group/)) changed how quantum field theories are read. **Every QFT is an effective field theory** valid below some cutoff $\Lambda$, and its Lagrangian contains **all** terms allowed by symmetry, suppressed by powers of $E/\Lambda$ according to their dimension:

$$
\mathcal L_{\rm eff} = \mathcal L_{d\le4} + \sum_i\frac{c_i}{\Lambda^{d_i - 4}}\,\mathcal O_i .
$$

Renormalisable theories are simply those whose low-energy content is captured by the terms of dimension 4 or less.

**Examples.** Fermi's theory of beta decay (a dimension-6 term, $\Lambda\sim m_W$); chiral perturbation theory for pions; the Standard Model plus its dimension-5 Weinberg operator, which gives neutrinos mass; and general relativity, a fine quantum effective theory below the Planck scale.

**The new attitude.** Infinities are not a sickness: they signal that a theory doesn't know its own short-distance completion, **and doesn't need to**. The places where this logic currently strains are the naturalness puzzles: the Higgs mass and the cosmological constant.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Lorentz invariance plus cluster decomposition naturally lead to local fields, and causality forces antiparticles.
2. Wightman / Osterwalder–Schrader / Haag–Kastler axioms; the existence of 4D Yang–Mills with a mass gap is open.
3. Spin–statistics (hence the Pauli principle and chemistry) and CPT are theorems of local relativistic QFT.
4. The vacuum is entangled (Reeh–Schlieder, area law); acceleration gives the Unruh temperature $\hbar a/2\pi ck_B$.
5. Every QFT is an effective theory below a cutoff; renormalisability is a low-energy property.

</div>
