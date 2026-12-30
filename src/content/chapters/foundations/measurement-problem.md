---
title: "Measurement Problem"
key: "Measurement Problem"
part: "foundations"
order: 13
summary: "Two rules for change in one theory, the chain of measuring devices, Wigner's friend worked out with numbers, what decoherence explains and what it does not, and Maudlin's trilemma."
plain: "Quantum theory has one rule for how things change on their own (smooth and predictable) and a different rule for what happens when they are measured (sudden and random). But measuring devices are made of atoms, so which rule applies to them? If the smooth rule applies to everything, measurements never have single results. Wigner imagined a friend doing a measurement inside a sealed lab and showed that the two rules then give different predictions that could, in principle, be tested. Every interpretation of quantum mechanics is a different way out of this bind."
refs: ["Lecture notes, *Quantum Foundations* (course notes used for this site)", "E. P. Wigner, 'Remarks on the mind–body question' (1961)", "W. H. Zurek, 'Decoherence, einselection, and the quantum origins of the classical', Rev. Mod. Phys. 75, 715 (2003)", "T. Maudlin, 'Three measurement problems', Topoi 14, 7 (1995)", "M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.2 and ch. 8 (decoherence as a quantum operation)"]
labs: ["decoherence_lab", "wigner_friend_lab", "zeno_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=measurement-problem"
---
## The problem in one paragraph

The formalism has two rules for change. **Rule 3:** a system left alone evolves smoothly by a unitary operator. **Rule 2:** when it is measured, it jumps at random to one outcome. The rules say *which* applies by asking "is this a measurement?", but they never define a measurement. A measuring device is a physical system made of atoms, and atoms obey rule 3. If rule 3 holds for everything, including the device and the person reading it, then (as we will now show) no jump ever happens, and measurements never have single, definite outcomes. Yet every experiment we have ever done has had one. That is the measurement problem.

## Why the smooth rule never produces one outcome

Let us model a measurement with rule 3 only. A qubit is measured by a device whose pointer starts at "ready", $|r\rangle$. A good measuring device works like this on the two basis states:

$$
|0\rangle|r\rangle\ \xrightarrow{\ U\ }\ |0\rangle|p_0\rangle,\qquad |1\rangle|r\rangle\ \xrightarrow{\ U\ }\ |1\rangle|p_1\rangle,
$$

where $|p_0\rangle$ and $|p_1\rangle$ are the pointer pointing at "0" and at "1" (orthogonal, since we can read them without error). Now feed in a superposition. The evolution $U$ is **linear**, so it acts on each term separately:

$$
\big(a|0\rangle + b|1\rangle\big)|r\rangle\ \xrightarrow{\ U\ }\ a\,|0\rangle|p_0\rangle + b\,|1\rangle|p_1\rangle .
$$

The result is not "the pointer points at 0" or "the pointer points at 1". It is an entangled superposition of both. And it doesn't stop there. The photons bouncing off the pointer, your retina, your brain: each gets entangled in turn, and the superposition just spreads. This is **von Neumann's chain**.

At some point along the chain we stop using rule 3 and apply rule 2. Where we draw this line, called the **Heisenberg cut**, turns out not to change any prediction about the qubit, which is why the theory works so well in practice. But the line has to be drawn *somewhere*, and the theory doesn't say where.

## Wigner's friend, with numbers

Eugene Wigner made the problem sharp. His friend $F$ is inside a sealed laboratory and measures $Z$ on a qubit in $|+\rangle = \frac1{\sqrt2}(|0\rangle + |1\rangle)$. The friend's memory starts blank, $|f\rangle$, and ends as $|f_0\rangle$ ("I saw 0") or $|f_1\rangle$ ("I saw 1"). Wigner, outside, treats the whole lab as one big quantum system.

**Description 1 (Wigner: rule 3 all the way).** By the chain argument, the lab ends up in the pure entangled state

$$
|L\rangle = \tfrac1{\sqrt2}\big(|0\rangle|f_0\rangle + |1\rangle|f_1\rangle\big) .
$$

**Description 2 (someone who applies rule 2 at the friend's measurement).** The friend saw a definite result, 0 or 1 with probability $\frac12$ each, so the lab is in the mixture

$$
\rho_{\rm lab} = \tfrac12\,|0\rangle\langle0|\otimes|f_0\rangle\langle f_0| + \tfrac12\,|1\rangle\langle1|\otimes|f_1\rangle\langle f_1| .
$$

**A test.** Wigner measures the whole lab with the two-outcome measurement "is the lab in state $|L\rangle$?", i.e. projectors $|L\rangle\langle L|$ and $\mathbb 1 - |L\rangle\langle L|$.

- Description 1 predicts "yes" with probability $\langle L|L\rangle\langle L|L\rangle = 1$.
- Description 2 predicts "yes" with probability $\mathrm{tr}\big(|L\rangle\langle L|\,\rho_{\rm lab}\big) = \frac12|\langle L|0f_0\rangle|^2 + \frac12|\langle L|1f_1\rangle|^2 = \frac12\cdot\frac12 + \frac12\cdot\frac12 = \frac12$.

**These are different predictions**, not just different words. This is unlike, say, describing electromagnetic induction from the magnet's or the coil's point of view, where the descriptions always agree on what is observed. Doing Wigner's measurement on a human-sized lab is hopelessly hard in practice, but nothing in quantum theory forbids it, and versions in which the "friend" is a single qubit or photon have been carried out.

## Decoherence: what it explains

Real devices are never isolated. The pointer constantly scatters air molecules and light, and each scattering records the pointer's position in the environment. Write the environment's state as $|E\rangle$; after the device reads the qubit, it quickly becomes

$$
a\,|0\rangle|p_0\rangle|E_0\rangle + b\,|1\rangle|p_1\rangle|E_1\rangle,
$$

where $|E_0\rangle$ and $|E_1\rangle$ are the environment's records of "pointer at 0" and "pointer at 1". Because the environment is huge and its records are many and scattered, these two states very quickly become orthogonal: $\langle E_0|E_1\rangle\to0$.

Now look at the qubit and pointer only, tracing out the environment (density-matrix chapter). The terms that mix "0" and "1" get multiplied by the overlap $\langle E_1|E_0\rangle$:

$$
\rho_{\rm qubit+pointer} = |a|^2\,|0p_0\rangle\langle0p_0| + |b|^2\,|1p_1\rangle\langle1p_1| + \big(ab^*\langle E_1|E_0\rangle\,|0p_0\rangle\langle1p_1| + \text{conjugate}\big) .
$$

As the overlap goes to zero, the coherences vanish and the state **looks exactly like** a coin-toss mixture of "pointer at 0" and "pointer at 1". The environment also selects *which* basis becomes diagonal (here, pointer positions), a process called **einselection**.

How fast? Estimates by Joos and Zeh: a dust grain a hundredth of a millimetre across, in air, loses superpositions over its own size in about $10^{-31}$ seconds. That is why we never see a chair in two places at once, and why the Heisenberg cut can be placed so freely: anywhere after decoherence, the predictions are the same.

## Decoherence: what it does not explain

Look again at the full state: qubit, pointer **and** environment together are still in the pure superposition $a|0p_0E_0\rangle + b|1p_1E_1\rangle$. Nothing has jumped.

The diagonal density matrix of qubit-plus-pointer is an **improper mixture**: it comes from *ignoring* part of an entangled whole, not from *not knowing* which of two things is really there. A proper mixture means "one of these is the case, I just don't know which". An improper mixture has the same matrix but no such story behind it. Reading it as "one of the outcomes happened, we just don't know which" is precisely the step the theory does not justify.

So decoherence turns the question "why don't we see interference between outcomes?" (answered!) into the question "why is there **one** outcome rather than all of them?" (not answered). The second question is the measurement problem proper. Every interpretation uses decoherence; none is completed by it.

## Maudlin's trilemma and the ways out

Tim Maudlin (1995) put the problem as three statements that **cannot all be true**:

1. **The wavefunction is complete:** it specifies every physical property of a system.
2. **The wavefunction always evolves smoothly** by the (linear) Schrödinger equation.
3. **Measurements always have single, definite outcomes.**

The chain argument above shows why: 1 and 2 give a superposition of pointer readings, and if that is the complete description, there is no single reading, contradicting 3.

Each family of interpretations gives up one statement:

- **Give up 1 (add something to the wavefunction):** Bohmian mechanics adds actual particle positions. ψ-epistemic views treat the wavefunction as knowledge about some deeper state.
- **Give up 2 (change the dynamics):** spontaneous-collapse models (GRW, CSL) make collapse a real physical process that happens rarely for one particle and almost instantly for big objects. (Deterministic nonlinear changes to the Schrödinger equation don't work: they would allow faster-than-light signalling.)
- **Give up 3 (no single outcome):** many-worlds keeps every branch of the superposition.
- **Give up the idea that outcomes are absolute facts:** Copenhagen-style views, QBism and relational quantum mechanics make outcomes relative to an observer, an agent or a system.

The chapters [*Ontological Models*](/foundations/ontological-models/), [*ψ-Ontology*](/foundations/psi-ontology/) and [*Interpretations*](/foundations/interpretations/) develop these options and the theorems that limit them.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Smooth unitary change and sudden collapse cannot both hold for everything; 'measurement' is undefined in the rules.
2. Linearity alone turns a measurement of a superposition into an entangled superposition of pointer readings (von Neumann's chain).
3. Wigner's friend: the two descriptions predict 1 and 1/2 for the same test, so they are not just words.
4. Decoherence explains why interference between pointer readings vanishes, astonishingly fast.
5. Decoherence gives improper mixtures; it does not pick a single outcome.
6. Maudlin: complete wavefunction, linear dynamics and single outcomes cannot all hold.

</div>
