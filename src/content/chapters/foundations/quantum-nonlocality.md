---
title: "Quantum Nonlocality"
key: "Quantum Nonlocality"
part: "foundations"
order: 17
summary: "Three nested families of correlations (local, quantum, no-signalling), the PR box, Tsirelson's bound proved step by step, Fine's theorem, inequalities beyond CHSH, and how the quantum set is mapped out."
plain: "Correlations between two separated parties come in three nested families. Local ones can be produced by shared instructions. Quantum ones can be produced with entanglement and go further. No-signalling ones only forbid sending messages, and go further still, all the way to an imaginary 'PR box' that wins the CHSH game every time. Quantum theory stops at a precise limit, 2√2, proved here with a neat sum-of-squares trick. Why nature stops exactly there is one of the deep open questions."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 2 (§2.2–2.5), ch. 4, ch. 6 (the set of quantum behaviours, NPA) and ch. 9 (no-signalling polytope, PR box)", "N. Brunner, D. Cavalcanti, S. Pironio, V. Scarani and S. Wehner, 'Bell nonlocality', Rev. Mod. Phys. 86, 419 (2014)", "S. Popescu and D. Rohrlich, Found. Phys. 24, 379 (1994)", "M. Navascués, S. Pironio and A. Acín, Phys. Rev. Lett. 98, 010401 (2007)", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["bell_explorer_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-nonlocality"
---
## Three families of behaviours

Recall that a **behaviour** is the full table of probabilities $p(a,b|x,y)$ (Probability Basics). There are three natural families, each inside the next:

$$
\mathcal L\ \subsetneq\ \mathcal Q\ \subsetneq\ \mathcal{NS} .
$$

- $\mathcal L$, **local**: produced by shared instructions (local hidden variables). A polytope; its flat sides are the Bell inequalities.
- $\mathcal Q$, **quantum**: produced by measuring some shared quantum state, $p(a,b|x,y) = \mathrm{tr}\big[\rho\,(M_{a|x}\otimes N_{b|y})\big]$, with POVMs $M_{a|x}$ for Alice and $N_{b|y}$ for Bob, in any dimension. Its boundary is **curved**, not flat.
- $\mathcal{NS}$, **no-signalling**: any table in which neither party can send a message to the other by choosing their setting. In formulas, Alice's results on their own don't depend on Bob's setting, and vice versa:

$$
\sum_bp(a,b\,|\,x,y) = p(a\,|\,x)\ \text{ for every } y,\qquad \sum_ap(a,b\,|\,x,y) = p(b\,|\,y)\ \text{ for every } x .
$$

**Why quantum correlations can't signal.** Sum the quantum formula over Bob's outcomes. Bob's POVM elements add up to the identity, $\sum_bN_{b|y} = \mathbb 1$, whatever $y$ is:

$$
\sum_b\mathrm{tr}\big[\rho\,(M_{a|x}\otimes N_{b|y})\big] = \mathrm{tr}\big[\rho\,(M_{a|x}\otimes\mathbb 1)\big] = \mathrm{tr}\big[\rho_A\,M_{a|x}\big],
$$

which doesn't mention $y$ at all. Bob's choice is invisible in Alice's statistics.

**Example.** In the optimal CHSH strategy, every entry of the table is either $\frac12\cos^2\frac\pi8\approx0.43$ (for the two winning answer pairs) or $\frac12\sin^2\frac\pi8\approx0.07$ (for the two losing ones), and every single-party marginal is exactly $\frac12$.

## The PR box

Is it relativity, through no-signalling, that stops quantum correlations at $2\sqrt2$? Popescu and Rohrlich (1994) showed it isn't. Their imaginary box is defined by

$$
p(a,b\,|\,x,y) = \begin{cases}\tfrac12 & \text{if } a\oplus b = x\cdot y\\ 0 & \text{otherwise.}\end{cases}
$$

It **wins the CHSH game every time** ($S = 4$, $I = 4$). Yet each party's output on its own is a fair coin, $p(a|x) = p(b|y) = \frac12$, whatever the other does, so it is perfectly no-signalling. So relativity allows correlations far stronger than quantum ones. In the CHSH scenario the no-signalling polytope has 24 corners: the 16 local deterministic ones and 8 PR boxes (relabellings of the one above).

**Why we don't see PR boxes.** Several principles have been proposed that exclude them: with PR boxes, distributed computing problems would become trivially easy (van Dam: any function computable with a single bit of communication); a principle called *information causality* would be violated; and so would *macroscopic locality*. Each of these recovers the $2\sqrt2$ limit for CHSH, but none is known to single out exactly the quantum set. The chapter [*Principles for Quantum Correlations*](/foundations/principles-for-quantum-correlations/) explores them.

## Tsirelson's bound, proved step by step

**Theorem (Tsirelson, 1980).** For any quantum state and any observables with outcomes $\pm1$, $S\le2\sqrt2$.

*Set-up.* Alice's observables are $A_0,A_1$ and Bob's $B_0,B_1$, each with eigenvalues $\pm1$, so each squares to the identity: $A_x^2 = B_y^2 = \mathbb 1$. (If the measurements are POVMs, first turn them into projective ones on a bigger space, by Naimark's theorem.) Alice's operators commute with Bob's because they act on different systems. Define the **Bell operator**

$$
\mathcal B = A_0B_0 + A_0B_1 + A_1B_0 - A_1B_1 = A_0\big(B_0 + B_1\big) + A_1\big(B_0 - B_1\big),
$$

so that $S = \langle\psi|\mathcal B|\psi\rangle$. (Here $A_0B_0$ is short for $A_0\otimes B_0$.)

*Step 1: two helper operators.* Let $C_0 = \frac{B_0 + B_1}{\sqrt2}$ and $C_1 = \frac{B_0 - B_1}{\sqrt2}$. Then $\mathcal B = \sqrt2\,(A_0C_0 + A_1C_1)$.

*Step 2: square the helpers.* Using $B_0^2 = B_1^2 = \mathbb 1$:

$$
C_0^2 = \tfrac12\big(B_0^2 + B_1^2 + B_0B_1 + B_1B_0\big) = \mathbb 1 + \tfrac12\{B_0,B_1\},\qquad C_1^2 = \mathbb 1 - \tfrac12\{B_0,B_1\},
$$

where $\{B_0,B_1\} = B_0B_1 + B_1B_0$ is the anticommutator. Notice $C_0^2 + C_1^2 = 2\,\mathbb 1$: the awkward terms cancel.

*Step 3: a sum of squares.* Expand, remembering that $A_x$ commutes with $C_x$:

$$
(A_0 - C_0)^2 + (A_1 - C_1)^2 = A_0^2 + A_1^2 + C_0^2 + C_1^2 - 2A_0C_0 - 2A_1C_1 = 4\,\mathbb 1 - \sqrt2\,\mathcal B .
$$

Dividing by $\sqrt2$:

$$
2\sqrt2\,\mathbb 1 - \mathcal B = \frac1{\sqrt2}\Big[(A_0 - C_0)^2 + (A_1 - C_1)^2\Big] .
$$

*Step 4: squares are positive.* Each $(A_x - C_x)$ is Hermitian, so its square is a positive operator ($\langle\psi|M^2|\psi\rangle = \|M\psi\|^2\ge0$). So $\langle\psi|(2\sqrt2\,\mathbb 1 - \mathcal B)|\psi\rangle\ge0$, i.e.

$$
S = \langle\psi|\mathcal B|\psi\rangle\ \le\ 2\sqrt2 .
$$

**When is the bound reached?** Only if both squares give zero on the state: $A_0|\psi\rangle = C_0|\psi\rangle$ and $A_1|\psi\rangle = C_1|\psi\rangle$. These equations force Alice's two observables to **anticommute** on the state, exactly like $Z$ and $X$. This is the starting point of **self-testing**: maximal violation reveals what is inside the boxes (chapter [*Device-Independent Quantum Information*](/information/device-independent-quantum-information/)).

(A shorter alternative proof: one can check that $\mathcal B^2 = 4\,\mathbb 1 - [A_0,A_1]\otimes[B_0,B_1]$, and each commutator has size at most 2, so $\mathcal B^2\le8\,\mathbb 1$.)

## Fine's theorem: Bell = no joint answer sheet

In the CHSH scenario the following three statements are equivalent (Arthur Fine, 1982):

1. A local hidden-variable model exists.
2. There is a single joint probability distribution $p(a_0,a_1,b_0,b_1)$ for all four answers at once, whose two-variable marginals are the observed $p(a_x,b_y)$.
3. All eight CHSH inequalities (the relabellings of $S\le2$) hold.

So Bell nonlocality says precisely this: the outcomes of Alice's two incompatible measurements (and Bob's) **cannot be glued into one table** of pre-existing answers. This links back to measurement incompatibility (if Alice's measurements were jointly measurable, statement 2 would hold automatically) and forward to the extended Wigner's-friend arguments in [*Interpretations*](/foundations/interpretations/).

## Beyond CHSH

CHSH is the simplest Bell inequality but far from the only one.

- **CGLMP** (Collins, Gisin, Linden, Massar, Popescu, 2002): two settings, $d$ outcomes each. Surprisingly, for $d\ge3$ the largest violation comes from a state that is **not** maximally entangled. Nonlocality and entanglement are different resources.
- **$I_{3322}$**: three settings, two outcomes per side. Some states violate it but not CHSH.
- **Chained inequalities** (Pearle; Braunstein and Caves): $m$ settings per side; as $m$ grows the quantum violation approaches the no-signalling maximum.
- **Several parties**: the Mermin and Svetlichny inequalities and the GHZ paradox (chapter [*Steering and Multipartite Nonlocality*](/foundations/steering-and-multipartite-nonlocality/)).

**Entangled but local.** Werner (1989) showed that some entangled mixed states admit a local model for all projective measurements (Barrett later extended this to all POVMs): entanglement is **necessary but not sufficient** for nonlocality. The standard example is the "isotropic" two-qubit state, a mixture of $|\Phi^+\rangle$ with white noise,

$$
\rho_p = p\,|\Phi^+\rangle\langle\Phi^+| + (1-p)\,\tfrac14\mathbb 1 .
$$

Noise scales every correlator by $p$, so $S = 2\sqrt2\,p$: it violates CHSH only for $p > \frac1{\sqrt2}\approx0.71$, although the state is entangled for every $p > \frac13$.

## Mapping the quantum set: the NPA hierarchy

Deciding whether a given table is quantum is hard, because the quantum state might live in a Hilbert space of any dimension. Navascués, Pironio and Acín (2007) found a systematic way to approach the quantum set from outside.

*The idea.* Collect a list of products of the measurement operators ("words" up to some length $k$), and arrange the numbers $\Gamma_{ij} = \langle\psi|S_i^\dagger S_j|\psi\rangle$ into a matrix, the **moment matrix**. For any genuine quantum strategy this matrix must be positive (it is a matrix of inner products of the vectors $S_i|\psi\rangle$) and must respect the algebra of the operators (projectors square to themselves, Alice's commute with Bob's). Asking "is there such a matrix agreeing with the observed table?" is a **semidefinite program**, a type of optimisation computers solve efficiently.

Level $k$ gives a set $\mathcal Q_k$ that contains $\mathcal Q$, and the sets shrink as $k$ grows, $\mathcal Q_1\supseteq\mathcal Q_2\supseteq\cdots$, converging to the quantum set. Level 1 already reproduces $2\sqrt2$ for CHSH. NPA is the standard numerical tool for bounding quantum violations, certified randomness and key rates.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $\mathcal L\subsetneq\mathcal Q\subsetneq\mathcal{NS}$: local is a polytope, quantum is curved, no-signalling is a bigger polytope.
2. Quantum correlations never signal, because $\sum_bN_{b|y}=\mathbb 1$ for every $y$.
3. The PR box is no-signalling and wins CHSH every time (S = 4), but is not quantum.
4. Tsirelson: $2\sqrt2\,\mathbb 1-\mathcal B=\frac1{\sqrt2}[(A_0-C_0)^2+(A_1-C_1)^2]\ge0$, so $S\le2\sqrt2$; equality forces anticommuting observables.
5. Fine: local model ⇔ one joint answer table ⇔ all CHSH inequalities.
6. Entanglement is necessary but not sufficient for nonlocality: the isotropic state is entangled for $p>1/3$ but violates CHSH only for $p>1/\sqrt2$.

</div>
