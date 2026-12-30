---
title: "Interpretations"
key: "Interpretations"
part: "foundations"
order: 25
summary: "The main ways out of the measurement problem, explained with their maths: why nonlinear dynamics signals, GRW collapse with numbers, many-worlds and its two problems, Bohmian mechanics, extended Wigner's friend, anti-realist views, and a map of the options."
plain: "Every interpretation of quantum mechanics is a precise way out of the measurement problem, and every one of them pays a price somewhere. Collapse models change the equations and could be tested. Many-worlds keeps the equations and multiplies the outcomes. Bohmian mechanics adds particles with definite positions, guided by the wave. Other views say outcomes are facts only relative to an observer. The theorems of the earlier chapters tell us which prices are unavoidable."
refs: ["Lecture notes, *Quantum Foundations* (course notes used for this site)", "G. C. Ghirardi, A. Rimini and T. Weber, Phys. Rev. D 34, 470 (1986)", "D. Wallace, *The Emergent Multiverse* (Oxford, 2012)", "D. Dürr, S. Goldstein and N. Zanghì, *Quantum Physics Without Quantum Philosophy* (Springer, 2013)", "D. Frauchiger and R. Renner, Nat. Commun. 9, 3711 (2018)", "K.-W. Bong et al., Nat. Phys. 16, 1199 (2020)"]
labs: ["bohm_lab"]
minutes: 11
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=interpretations"
---
## Why not just make the equation nonlinear?

A tempting fix for the measurement problem: change the Schrödinger equation so that it stays linear for small systems but becomes nonlinear and collapses superpositions for big ones, deterministically. Gisin (1990) showed this would allow **faster-than-light signalling**.

*The argument.* Alice and Bob share $|\Phi^+\rangle$.

- If Alice measures $Z$, Bob's qubit is left in $|0\rangle$ or $|1\rangle$, each with probability $\frac12$.
- If Alice measures $X$, Bob's qubit is left in $|+\rangle$ or $|-\rangle$, each with probability $\frac12$.

In ordinary quantum theory both cases give Bob the same density matrix $\frac12\mathbb 1$ (chapter *Density Matrices*: one matrix, many recipes), and since everything Bob can observe depends only on the density matrix, he can't tell what Alice did. That is why quantum theory doesn't signal.

Now suppose Bob's qubit evolves by a nonlinear map $\mathcal N$. It acts on each pure state that might be there, and in general

$$
\tfrac12\,\mathcal N\big(|0\rangle\langle0|\big) + \tfrac12\,\mathcal N\big(|1\rangle\langle1|\big)\ \ne\ \tfrac12\,\mathcal N\big(|+\rangle\langle+|\big) + \tfrac12\,\mathcal N\big(|-\rangle\langle-|\big),
$$

because a nonlinear map doesn't respect mixtures. After a while, Bob's density matrix depends on Alice's choice, and he could read it off: a message sent instantly. So viable modifications must be **random** (stochastic) and linear at the level of density matrices. That is exactly what collapse models do.

## Spontaneous collapse: GRW and CSL

Ghirardi, Rimini and Weber (GRW, 1986) proposed that every particle is occasionally "hit" by a random localisation:

- Each particle, independently, suffers a hit at random times, on average once every $\tau$ seconds.
- A hit multiplies the wavefunction by a narrow bell curve (a Gaussian) of width $\sigma$, centred at a random point $\mathbf q$. The centre is chosen with probability proportional to the squared length of the result, so the Born rule comes out automatically.

The proposed values are

$$
\tau\approx10^{16}\ \text{s}\ \ (\text{a few hundred million years}),\qquad \sigma\approx10^{-7}\ \text{m} .
$$

**Why this works.** A single particle is almost never hit, so atoms behave exactly as quantum mechanics says. But a measuring pointer contains about $N\approx10^{20}$ particles. If the pointer is in a superposition of two positions, a hit on **any one** of its particles localises the whole pointer, because they are all entangled together. Hits on the pointer happen at a rate $N/\tau$, so the superposition dies in about

$$
\frac{\tau}{N}\approx\frac{10^{16}}{10^{20}}\ \text{s} = 10^{-4}\ \text{s},
$$

and even faster for bigger objects. Small things stay quantum; big things become definite, with one equation for both.

**Testing it.** Collapse models predict small deviations from quantum mechanics: tiny random kicks that heat matter, and the eventual loss of large superpositions. If hits were too frequent, matter would heat up measurably; if too rare, macroscopic superpositions would survive. **Continuous spontaneous localisation** (CSL) is a refined version. Experiments with levitated nanoparticles, vibrating cantilevers, gravitational-wave detectors and searches for spontaneous X-rays underground are steadily shrinking the allowed values.

## Many worlds

Everett (1957): **drop the collapse rule altogether.** The universe's state always evolves smoothly by the Schrödinger equation. A measurement produces

$$
\alpha\,|0\rangle|F_+\rangle + \beta\,|1\rangle|F_-\rangle,
$$

where $|F_\pm\rangle$ are states of the observer having seen each result. **Both branches are real**; each version of the observer sees one outcome, and everything is consistent within each branch.

**Problem 1: why split this way? (the preferred-basis problem).** The same state can be rewritten in other ways. For example, one can check by expanding that

$$
\alpha|0\rangle|F_+\rangle + \beta|1\rangle|F_-\rangle = \tfrac12\big(\alpha|0\rangle + \beta|1\rangle\big)\big(|F_+\rangle + |F_-\rangle\big) + \tfrac12\big(\alpha|0\rangle - \beta|1\rangle\big)\big(|F_+\rangle - |F_-\rangle\big) .
$$

So why are the worlds "the observer saw +" and "the observer saw −", and not something stranger? **Answer: decoherence.** Records like $|F_\pm\rangle$ are robust: interactions with the environment copy them without disturbing them ($|i\rangle|E\rangle\to|i\rangle|E_i\rangle$), while superpositions of records are destroyed almost instantly. Worlds are emergent, approximately defined patterns picked out by this robustness.

**Problem 2: what does probability mean? (the probability problem).** If every outcome happens, what does $|\alpha|^2$ mean? Simply counting branches would give $\frac12$ each, regardless of $\alpha$, contradicting experiment. Deutsch (1999) and Wallace argued, using decision theory, that a rational agent who knows the universe branches must bet as if outcomes had probabilities $|\alpha|^2$ and $|\beta|^2$. Zurek's "envariance" is a related symmetry argument. Whether this recovers genuine *probability*, rather than just rational betting, is still debated.

**What is probability, anyway?** Three classic answers: **frequentist** (the long-run fraction of outcomes), **objective chance** (a physical tendency, or propensity), and **Bayesian** (a degree of belief, required to obey the rules of probability because otherwise a bookie could set up bets that you lose whatever happens, a "Dutch book"). Each interpretation of quantum mechanics leans on one of these.

## Bohmian mechanics

De Broglie (1927) and Bohm (1952): the complete state is the pair $(\psi,\eta)$, where $\psi$ is the usual wavefunction and $\eta$ is the **actual positions** of all particles. The wavefunction obeys the ordinary Schrödinger equation and is never collapsed. The particles move along definite paths, guided by the wave.

**The guidance equation.** Write the wavefunction in polar form, $\psi = R\,e^{iS/\hbar}$ (a size $R$ and a phase $S$). Each particle of mass $m$ moves with velocity

$$
\frac{d\eta}{dt} = \frac1m\,\nabla S = \frac\hbar m\,\mathrm{Im}\,\frac{\nabla\psi}{\psi},
$$

evaluated at the particle's position. (The two forms agree: $\nabla\psi/\psi = \nabla R/R + i\nabla S/\hbar$, and the imaginary part is $\nabla S/\hbar$.) The particle surfs on the phase of the wave.

**Why the Born rule holds.** If the particles' positions are initially spread with probability density $|\psi|^2$ (called **quantum equilibrium**), the guidance equation keeps it so for all later times. So Bohmian mechanics reproduces every quantum prediction, while being completely **deterministic**: randomness is ignorance of the initial positions.

**Measurement without collapse.** A measurement entangles the system with a pointer: $\alpha|0\rangle|\Phi_+\rangle + \beta|1\rangle|\Phi_-\rangle$, where the two pointer wavefunctions occupy separate regions of space. The actual pointer particles are in exactly one of these regions. From then on only that "occupied" branch guides them; the other branch is still there but "empty" and has no further effect. This is an effective collapse, with probabilities $|\alpha|^2$ and $|\beta|^2$, but no collapse law. (If the branches are later brought back together, which is possible in principle, the effective collapse undoes itself, as it should.)

**The double slit.** Each particle goes through **one** slit, along a smooth path. The paths bunch up where the interference pattern is bright, and never cross the symmetry line between the slits.

**The price.** The velocity of each particle depends instantly on the positions of all particles it is entangled with, however far away. Bohmian mechanics is explicitly **nonlocal** (as Bell's theorem says any such theory must be), and it needs a preferred notion of "now" across space, which sits awkwardly with relativity. Bell, who admired the theory, wrote of first seeing it: "I saw the impossible done."

## Extended Wigner's friend: are outcomes objective facts?

Can we keep textbook quantum mechanics, applied unitarily to everything including friends in sealed labs, **and** treat every outcome anyone observes as an objective fact? A combination of Wigner's friend and Bell's theorem says no.

**The set-up.** Two sealed labs, each with a friend who measures one half of an entangled pair. Outside each lab stands a "Wigner". Each Wigner, at random, either:

- $x = 0$: opens the door and asks the friend what they saw (outcome $a_0$), or
- $x = 1$: reverses the friend's measurement with a unitary operation and then measures the whole lab in a different basis (outcome $a_1$).

Bob's side is the same, with outcomes $b_0, b_1$.

**If outcomes are objective facts,** the friend's result $a_0$ exists in every run, even when Wigner chooses $x = 1$ and never asks. Adding locality and free choice, there must then be joint probability tables $p(a_0,a_1,b_0)$ and $p(a_0,a_1,b_1)$, and these can be glued into one table for all four outcomes:

$$
p(a_0,a_1,b_0,b_1) = \frac{p(a_0,a_1,b_0)\,p(a_0,a_1,b_1)}{p(a_0,a_1)} .
$$

By Fine's theorem (chapter [*Quantum Nonlocality*](/foundations/quantum-nonlocality/)), the observed correlations would then satisfy every Bell inequality. **Quantum theory predicts they don't.**

**Conclusion** (Frauchiger and Renner, 2018; Bong and colleagues, 2020, "local friendliness"): universal unitary quantum mechanics, objective outcomes, locality and free choice cannot all be true. This is stronger than Bell's theorem, because it needs no hidden variables at all, only the assumption that observed outcomes are absolute facts.

## Anti-realism and a map of the options

**Anti-realist** views (Copenhagen variants, QBism, relational quantum mechanics, the informational views of Brukner and Zeilinger) posit no hidden $\lambda$. The quantum state encodes an agent's information or expectations about future experiences; outcomes are facts relative to an observer or a system, not absolute facts. Some variants say systems exist but can't be described as they are in themselves; others say properties exist only in interactions.

**A map of where each family stands:**

| Family | Is there an underlying reality? | Keeps textbook QM? | Single objective outcomes? |
|---|---|---|---|
| Collapse models | yes, ψ is real | no: dynamics changed | yes |
| Bohmian mechanics | yes, ψ plus positions | no: extra variables, preferred "now" | yes |
| Many worlds | yes, the universal ψ | yes (unitary part) | no |
| Anti-realist / perspectival | no $\lambda$ | yes | no: outcomes are relative |

**The theorems that bind them all.** Any realist reconstruction of quantum theory must be **nonlocal** (Bell), **contextual or indeterministic** (Kochen–Specker), **preparation contextual** (Spekkens), **ψ-ontic or violating preparation independence** (PBR), and **ψ-ontic in large systems** (overlap bounds). New interpretations keep appearing and old ones rarely disappear; these theorems are how the field makes progress anyway, by marking out which prices every interpretation must pay.

**Where this part ends.** We started with complex numbers and vectors, built up the four rules of quantum theory, and found that any deeper account of them must be nonlocal, contextual, preparation contextual and (largely) ψ-ontic, and that universal unitary quantum mechanics is in tension with objective outcomes. The same ideas turn into technology that needs no trust in the hardware: the chapter [*Device-Independent Quantum Information*](/information/device-independent-quantum-information/), in Part IV, picks up the story there.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Deterministic nonlinear dynamics allows signalling, because nonlinear maps don't respect 'one matrix, many recipes'.
2. GRW: each particle is hit about once per $10^{16}$ s with width $10^{-7}$ m; a pointer of $10^{20}$ particles collapses in about $10^{-4}$ s.
3. Many worlds faces the preferred-basis problem (answered by decoherence) and the probability problem (still debated).
4. Bohmian mechanics: $\dot\eta=\nabla S/m$; quantum equilibrium gives the Born rule; deterministic but explicitly nonlocal.
5. Unitary QM for friends + objective outcomes + locality + free choice is inconsistent (local friendliness).

</div>
