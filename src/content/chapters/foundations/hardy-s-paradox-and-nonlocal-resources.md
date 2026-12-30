---
title: "Hardy’s Paradox and Nonlocal Resources"
key: "Hardy's Paradox and Nonlocal Resources"
part: "foundations"
order: 19
summary: "Hardy's all-or-nothing Bell test and its 9% quantum maximum, why every pure entangled state is nonlocal, the Horodecki formula for two qubits, entangled states with local models, and why nonlocality and entanglement are different resources."
plain: "Hardy found a Bell test in which a single kind of event, if it ever happens, already rules out every local explanation: no inequality and no averaging, just a coincidence that local instructions forbid. Quantum mechanics makes it happen about one time in eleven. More broadly, every entangled pure state violates some Bell inequality, but some entangled mixed states never do, at least in simple tests. Entanglement and nonlocality turn out to be related but different things."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 3 (§3.3, mixed entangled states as nonlocal resources), ch. 4 (§4.4, Hardy's test) and Appendix G.2", "L. Hardy, 'Nonlocality for two particles without inequalities for almost all entangled states', Phys. Rev. Lett. 71, 1665 (1993)", "R. F. Werner, Phys. Rev. A 40, 4277 (1989)", "N. Brunner et al., 'Bell nonlocality', Rev. Mod. Phys. 86, 419 (2014)"]
labs: ["bell_explorer_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=hardy-s-paradox-and-nonlocal-resources"
---
## Hardy's test: logic without inequalities

Two parties, each with a setting (0 or 1) and an answer (0 or 1). Hardy asks for three things that **never** happen and one thing that **sometimes** happens:

$$
p(1,1\,|\,0,0) = q > 0,\qquad p(1,0\,|\,0,1) = 0,\qquad p(0,1\,|\,1,0) = 0,\qquad p(1,1\,|\,1,1) = 0 .
$$

(Read $p(a,b|x,y)$ as "Alice answers $a$ and Bob answers $b$ when the settings are $x$ and $y$".)

**Why local instructions can't do it.** Suppose the particles carry answer sheets $a_0,a_1,b_0,b_1$. Take a run where the sheets have $a_0 = 1$ and $b_0 = 1$ (the event that is supposed to happen with probability $q$). Then:

- Since $a_0 = 1$, the second condition (never "Alice 1, Bob 0" at settings 0,1) forces $b_1 = 1$.
- Since $b_0 = 1$, the third condition (never "Alice 0, Bob 1" at settings 1,0) forces $a_1 = 1$.
- But then $a_1 = b_1 = 1$, which the fourth condition forbids.

So any sheet with $a_0 = b_0 = 1$ breaks one of the "never" rules. A local model obeying the three zeros must have $q = 0$. **A single observed $(1,1)$ at settings $(0,0)$ refutes locality**: a "proof without inequalities" for two parties. (The GHZ argument, in the next chapter, does the same with perfect correlations but needs three parties.)

**The quantum value.** Hardy (1993) showed that every pure entangled two-qubit state, **except** the maximally entangled one, achieves $q > 0$ with suitable measurements. The best possible, over all states and measurements, is

$$
q_{\max} = \frac{5\sqrt5 - 11}{2}\approx0.090,
$$

about one run in eleven, reached by a state that is only partly entangled. Maximally entangled states cannot satisfy the three zeros with $q > 0$ at all: an early sign that "most entangled" is not "most nonlocal" for every task.

In real experiments the "zeros" are only approximately zero, so one tests a CHSH-type inequality instead; Hardy's conditions sit at a special point on a face of the local polytope.

## Every pure entangled state is nonlocal

**Gisin's theorem** (1991; extended to many parties by Popescu and Rohrlich, 1992): every pure entangled state of two systems violates a CHSH inequality for suitable measurements.

For two qubits, any pure state can be written (after local changes of basis) in **Schmidt form**, $|\psi_\theta\rangle = \cos\theta\,|00\rangle + \sin\theta\,|11\rangle$ with $0\le\theta\le\frac\pi4$. The angle $\theta$ measures entanglement: $\theta = 0$ is a product state, $\theta = \frac\pi4$ is $|\Phi^+\rangle$. The best CHSH value is

$$
S_{\max} = 2\sqrt{1 + \sin^22\theta},
$$

which is bigger than 2 as soon as $\theta > 0$, and equals $2\sqrt2$ at $\theta = \frac\pi4$.

**The Horodecki formula** gives the best CHSH value for **any** two-qubit state, pure or mixed. Write the state in terms of Pauli matrices:

$$
\rho = \tfrac14\Big(\mathbb 1\otimes\mathbb 1 + \vec a\cdot\vec\sigma\otimes\mathbb 1 + \mathbb 1\otimes\vec b\cdot\vec\sigma + \sum_{i,j}T_{ij}\,\sigma_i\otimes\sigma_j\Big),
$$

where $T_{ij} = \mathrm{tr}\big[\rho\,(\sigma_i\otimes\sigma_j)\big]$ is the $3\times3$ **correlation matrix**. Let $t_1^2\ge t_2^2$ be the two largest eigenvalues of $T^{\mathsf T}T$. Then (Horodecki, Horodecki and Horodecki, 1995)

$$
S_{\max} = 2\sqrt{t_1^2 + t_2^2} .
$$

Examples: for $|\Phi^+\rangle$, $T = \mathrm{diag}(1,-1,1)$, so $t_1^2 = t_2^2 = 1$ and $S = 2\sqrt2$. For $|\psi_\theta\rangle$, $T = \mathrm{diag}(\sin2\theta, -\sin2\theta, 1)$, which reproduces Gisin's formula. For the isotropic state with visibility $p$, every entry is multiplied by $p$, giving $S = 2\sqrt2\,p$.

## Entangled but local: Werner states

Werner (1989) wrote down an explicit local hidden-variable model reproducing **all** projective measurements on the two-qubit state

$$
\rho_W = p\,|\Psi^-\rangle\langle\Psi^-| + (1-p)\,\tfrac14\mathbb 1\qquad\text{for } p\le\tfrac12,
$$

although this state is entangled for every $p > \frac13$. Barrett (2002) extended local models to all POVMs, for smaller $p$. So for single copies measured once, **entanglement is necessary but not sufficient for Bell nonlocality**. The exact critical $p$ for projective measurements is $1/K_G(3)$, the inverse of a number from pure mathematics called a Grothendieck constant, known only to lie between about 0.68 and 0.70.

**Hidden nonlocality.** Popescu (1995) showed that some of these "local" entangled states reveal nonlocality after a first round of local operations: a local filter, keeping only the runs where it succeeds, concentrates the entanglement into a state that violates CHSH.

**Activation.** Some states that are local for single copies become nonlocal when several copies are measured together (Palazuelos, 2012), or when placed in networks of several sources (Cavalcanti and others). Whether **every** entangled state is nonlocal in some generalised scenario is still open.

## Nonlocality is not entanglement

Several "anomalies" show that entanglement and nonlocality are measured differently:

- **CGLMP**: for three-outcome measurements, the largest violation comes from a non-maximally entangled state (Acín, Durt, Gisin and Latorre, 2002).
- **Eberhard**: the detection efficiency needed to close the detection loophole drops from 82.8% to 2/3 using weakly entangled states (chapter [*Bell Experiments and Loopholes*](/foundations/bell-experiments-and-loopholes/)).
- **Hardy**: the maximally entangled state gives $q = 0$.
- In the **NPA** picture, some extreme points of the quantum set can only be reached with partially entangled states.

There is a deeper reason. In the theory of entanglement as a resource, the "free" operations are local operations **plus classical communication**. In the theory of nonlocality, they are local operations plus shared randomness **without** communication (communication would let you fake any correlation). Different free operations, different resources. Device-independent tasks (certified randomness, key distribution, self-testing) consume nonlocality, not merely entanglement.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Hardy: three 'never' conditions plus $p(1,1|0,0)=q>0$ is impossible for answer sheets; quantum reaches $q_{\max}=(5\sqrt5-11)/2\approx0.09$.
2. Gisin: every pure entangled state violates CHSH; for $\cos\theta|00\rangle+\sin\theta|11\rangle$, $S_{\max}=2\sqrt{1+\sin^22\theta}$.
3. Horodecki: $S_{\max}=2\sqrt{t_1^2+t_2^2}$ from the correlation matrix $T_{ij}=\mathrm{tr}[\rho\,\sigma_i\otimes\sigma_j]$.
4. Werner states are entangled yet have local models for projective measurements when p ≤ 1/2.
5. Hidden nonlocality, activation, and the CGLMP/Eberhard/Hardy anomalies separate nonlocality from entanglement.

</div>
