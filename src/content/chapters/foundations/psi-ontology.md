---
title: "ψ-Ontology"
key: "Psi-Ontology"
part: "foundations"
order: 24
summary: "Is the quantum state real or just knowledge? ψ-ontic versus ψ-epistemic models, overlaps and the Helstrom bound, antidistinguishability, the PBR theorem proved for |0⟩ and |+⟩, and the 2/d overlap bound."
plain: "Is the quantum state a real physical thing, like an electric field, or a summary of our knowledge, like the probabilities in a weather forecast? If it were knowledge, two different quantum states could sometimes correspond to the same underlying reality, which would neatly explain why non-orthogonal states are hard to tell apart. A series of theorems shows that this explanation can't work: under mild assumptions the quantum state must be real, or very nearly so."
refs: ["M. F. Pusey, J. Barrett and T. Rudolph, 'On the reality of the quantum state', Nat. Phys. 8, 475 (2012)", "M. S. Leifer, 'Is the quantum state real? An extended review of ψ-ontology theorems', Quanta 3, 67 (2014)", "J. Barrett, E. G. Cavalcanti, R. Lal and O. J. E. Maroney, Phys. Rev. Lett. 112, 250403 (2014)", "M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), Box 2.3 and §9.2 (distinguishing states)", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["antidistinguishability_game", "pbr_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=psi-ontology"
---
## Three kinds of model

Recall from [*Ontological Models*](/foundations/ontological-models/): each pure quantum state $\psi$ is prepared by producing an ontic state $\lambda$ with probability distribution $\mu(\lambda|\psi)$. Three possibilities:

- **ψ-complete:** $\lambda$ simply *is* $\psi$. (Orthodox quantum mechanics read literally.)
- **ψ-ontic:** for any two different states $\psi\ne\phi$, the distributions $\mu(\lambda|\psi)$ and $\mu(\lambda|\phi)$ **never overlap**. Then the ontic state $\lambda$ always tells you which $\psi$ was prepared, so $\psi$ is part of physical reality, possibly together with more (as in Bohmian mechanics, where $\lambda$ includes particle positions too).
- **ψ-epistemic:** for at least some pairs $\psi\ne\phi$, the distributions **overlap**: the very same physical state $\lambda$ can result from either preparation. Then $\psi$ is (at least partly) a description of our knowledge. The Kochen–Specker model of a qubit is ψ-epistemic.

The question "is the quantum state real?" becomes the precise question "must every model be ψ-ontic?".

## Overlap and distinguishability

**Epistemic overlap.** How much do two preparations overlap at the level of reality? Define

$$
\omega_e(\psi,\phi) = \int\min\big\{\mu(\lambda|\psi),\,\mu(\lambda|\phi)\big\}\,d\lambda,
$$

the probability weight that the two distributions share (draw both curves; $\omega_e$ is the area under the lower of the two).

**Why overlap limits distinguishing.** If you're given $\psi$ or $\phi$ with equal probability and must guess which, then whenever $\lambda$ falls in the shared region, nothing physical distinguishes the two cases and you can do no better than a coin toss there. This gives a success probability of at most $1 - \frac12\omega_e$.

**The quantum answer.** The best quantum measurement for telling two pure states apart (the **Helstrom measurement**, which projects onto the eigenvectors of $|\psi\rangle\langle\psi| - |\phi\rangle\langle\phi|$) succeeds with probability

$$
D(\psi,\phi) = \tfrac12 + \tfrac12\sqrt{1 - |\langle\psi|\phi\rangle|^2} .
$$

For a model to reproduce this, it needs $1 - \frac12\omega_e\ge D$, which rearranges to

$$
\omega_e(\psi,\phi)\ \le\ \omega_Q(\psi,\phi) = 1 - \sqrt{1 - |\langle\psi|\phi\rangle|^2} .
$$

If equality holds, the overlap of the distributions **fully** explains why the two states can't be told apart; such a model is called **maximally ψ-epistemic**. The Kochen–Specker qubit model is maximally ψ-epistemic. The theorems below show this can't continue in general.

## Antidistinguishability

A set of states is **antidistinguishable** if there is a measurement that always outputs a label $k$ such that the state was **not** $\psi_k$ (see [*Generalised Measurements*](/foundations/generalised-measurements/): the trine states are an example, using $M_k = \frac23|\tau_k^\perp\rangle\langle\tau_k^\perp|$).

**Antidistinguishable states can't share an ontic state.** Suppose some $\lambda$ could be produced by every state in the set. When the measurement sees that $\lambda$, it must output some label $k$, declaring "it wasn't $\psi_k$", but $\lambda$ might have come from $\psi_k$, so the declaration would sometimes be wrong. So the common overlap of all the distributions must be zero. For three states, quantitatively,

$$
A\ \le\ 1 - \tfrac13\int\min\big\{\mu(\lambda|\psi_1),\mu(\lambda|\psi_2),\mu(\lambda|\psi_3)\big\}\,d\lambda,
$$

where $A$ is the best probability of a correct "not this one" answer. Perfect antidistinguishability ($A = 1$) forces zero triple overlap.

**When are three states antidistinguishable?** (Caves, Fuchs and Schack, 2002.) Write $x_{ij} = |\langle\psi_i|\psi_j\rangle|^2$ for the three pairwise overlaps. Three pure states are antidistinguishable exactly when

$$
x_{12} + x_{13} + x_{23} < 1\qquad\text{and}\qquad (x_{12} + x_{13} + x_{23} - 1)^2\ \ge\ 4\,x_{12}\,x_{13}\,x_{23}
$$

(or one of the overlaps is zero). For the trine states each overlap is $\frac14$: the sum is $\frac34 < 1$ and $(\frac34 - 1)^2 = \frac1{16} = 4\cdot\frac1{64}$, so they just make it, with equality.

**Four product states, antidistinguished by an entangled measurement.** The four two-qubit states $|00\rangle$, $|0{+}\rangle$, $|{+}0\rangle$, $|{+}{+}\rangle$ are antidistinguished by measuring in the entangled basis

$$
\tfrac{|01\rangle + |10\rangle}{\sqrt2},\quad \tfrac{|0{-}\rangle + |1{+}\rangle}{\sqrt2},\quad \tfrac{|{+}1\rangle + |{-}0\rangle}{\sqrt2},\quad \tfrac{|{+}{-}\rangle + |{-}{+}\rangle}{\sqrt2} .
$$

The $k$-th basis vector is orthogonal to the $k$-th product state. Check the first: $\langle00|01\rangle = \langle00|10\rangle = 0$. Check the second: $\langle0{+}|0{-}\rangle = \langle+|-\rangle = 0$ and $\langle0{+}|1{+}\rangle = \langle0|1\rangle = 0$. This measurement is the heart of the PBR theorem.

## The PBR theorem

**Assumption (preparation independence).** Two systems prepared independently have independent ontic states: $\mu(\lambda_A,\lambda_B\,|\,\psi_A,\psi_B) = \mu(\lambda_A|\psi_A)\,\mu(\lambda_B|\psi_B)$.

**Theorem (Pusey, Barrett and Rudolph, 2012).** Every ontological model that satisfies preparation independence and reproduces quantum predictions is ψ-ontic.

**Proof for the pair $|0\rangle$ and $|+\rangle$, step by step.**

*Step 1.* Suppose, for contradiction, that $\mu(\lambda|0)$ and $\mu(\lambda|+)$ overlap: there is a region of ontic states that both preparations land in, with probability at least $q > 0$ each.

*Step 2.* Prepare two systems independently, each in $|0\rangle$ or $|+\rangle$. There are four possible joint preparations: $|00\rangle$, $|0{+}\rangle$, $|{+}0\rangle$, $|{+}{+}\rangle$. By preparation independence, whichever of the four was used, there is probability at least $q^2 > 0$ that **both** ontic states land in the overlap region.

*Step 3.* In such a run, the pair $(\lambda_A,\lambda_B)$ is compatible with **all four** preparations: nothing physical distinguishes them.

*Step 4.* Now perform the entangled measurement above. Whatever $(\lambda_A,\lambda_B)$ is, the measurement outputs some label $k$, which according to quantum theory **never** occurs for the $k$-th preparation. But $(\lambda_A,\lambda_B)$ could have come from the $k$-th preparation, which would then produce outcome $k$ with non-zero probability. Contradiction.

*Step 5.* So $q^2 = 0$, i.e. $q = 0$: the distributions for $|0\rangle$ and $|+\rangle$ do not overlap.

For pairs of states closer together than $|0\rangle$ and $|+\rangle$, the same argument works with $n$ copies and an $n$-qubit antidistinguishing measurement.

**What PBR does and doesn't show.** It rules out ψ-epistemic models that respect preparation independence. It doesn't rule out ψ-epistemic models that violate that assumption, nor views that deny there is any ontic state at all. It shows that the simplest route to "the quantum state is only knowledge" fails.

## Overlap bounds without extra assumptions

Drop preparation independence, and ψ-epistemic models **do** exist (Lewis and colleagues, 2012; Aaronson and colleagues, 2013). But they can't be anywhere near maximally ψ-epistemic in large systems.

**Mutually unbiased bases (MUBs).** Two orthonormal bases are mutually unbiased if every vector of one has the same overlap with every vector of the other: $|\langle\psi_i|\phi_j\rangle|^2 = \frac1d$. Measuring a state from one basis in the other gives a perfectly uniform result. In dimension $d$ there are at most $d + 1$ MUBs, and that many exist when $d$ is a prime power. For a qubit, the eigenbases of $Z$, $X$ and $Y$ are three MUBs.

**The argument** (Barrett, Cavalcanti, Lal and Maroney; Leifer). For $d\ge4$, any three vectors from three different MUBs have pairwise overlaps $\frac1d$, small enough to pass the Caves–Fuchs–Schack test, so they are antidistinguishable. Fix one state $\psi$ and let $\phi_j^k$ run over the $d^2$ vectors of $d$ other MUBs. Antidistinguishability of every triple forces the overlap regions of $\psi$ with the different $\phi$'s to be disjoint, and disjoint pieces of a probability distribution add up to at most 1:

$$
\sum_{j,k}\omega_e(\psi,\phi_j^k)\ \le\ 1 .
$$

But quantum theory requires, for maximal ψ-epistemicity, a total of $\sum\omega_Q = d^2\big(1 - \sqrt{1 - 1/d}\big)$. Dividing, and simplifying with $(1 - \sqrt{1-u})(1 + \sqrt{1-u}) = u$:

$$
\frac{\sum\omega_e}{\sum\omega_Q}\ \le\ \frac{1 + \sqrt{1 - 1/d}}{d}\ \le\ \frac2d\ \xrightarrow{\ d\to\infty\ }\ 0 .
$$

So in large systems, overlap explains only a vanishing fraction of why quantum states are hard to tell apart. (For dimensions that aren't prime powers, a similar bound $\frac4{d-1}$ follows by working inside a subspace of prime dimension.) Whatever the quantum state is, it is not merely a fuzzy description of some classical underlying state.

<div class="takeaways">
<h6>Key takeaways</h6>

1. ψ-ontic: distributions for different ψ never overlap, so ψ is real; ψ-epistemic: they sometimes overlap.
2. Distinguishing forces $\omega_e\le\omega_Q=1-\sqrt{1-|\langle\psi|\phi\rangle|^2}$; equality means maximally ψ-epistemic.
3. Antidistinguishable states can't share an ontic state.
4. PBR: preparation independence ⇒ ψ-ontic, proved with four product states and one entangled measurement.
5. MUB argument: overlap explains at most a fraction 2/d of indistinguishability, vanishing in large systems.

</div>
