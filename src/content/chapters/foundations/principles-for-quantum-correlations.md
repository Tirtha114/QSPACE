---
title: "Principles for Quantum Correlations"
key: "Principles for Quantum Correlations"
part: "foundations"
order: 23
summary: "Why does nature stop at 2√2? Principles that rule out the PR box: easy communication complexity, information causality, macroscopic locality, local orthogonality; the almost-quantum set; Tsirelson's problem and MIP* = RE; and reconstructions of quantum theory from simple axioms."
plain: "Relativity alone would allow correlations stronger than quantum ones, all the way to the 'PR box' that wins the CHSH game every time. Something else must hold nature back. Physicists have proposed principles phrased only in terms of what devices can do: no free lunch in communication, no learning more than was sent, ordinary behaviour at large scales. Each of them rules out the PR box, but none yet picks out exactly the quantum correlations. What makes quantum theory special is still an open question."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 9–10 and Appendix G.8", "M. Pawłowski et al., 'Information causality as a physical principle', Nature 461, 1101 (2009)", "M. Navascués, Y. Guryanova, M. J. Hoban and A. Acín, 'Almost quantum correlations', Nat. Commun. 6, 6288 (2015)", "Z. Ji, A. Natarajan, T. Vidick, J. Wright and H. Yuen, 'MIP* = RE', arXiv:2001.04383 (2020)"]
labs: ["chsh_game"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=principles-for-quantum-correlations"
---
## The question

No-signalling allows CHSH values up to $S = 4$ (PR boxes). Quantum mechanics stops at $2\sqrt2$, and the quantum set $\mathcal Q$ is a curved shape strictly inside the no-signalling polytope (chapter [*Quantum Nonlocality*](/foundations/quantum-nonlocality/)).

Can we **derive** the quantum set from simple principles about what boxes with inputs and outputs can do, without mentioning Hilbert spaces? Each proposal below is a property that quantum correlations have and PR boxes lack. The challenge is to find a principle (or a few) that fails for **everything** outside the quantum set.

## Principle 1: communication should not be trivial

In **communication complexity**, Alice holds some data $x$, Bob holds $y$, and they want to compute some function $f(x,y)$ while sending as few bits as possible.

Van Dam (2005) showed that with unlimited PR boxes, **every** yes/no function can be computed by sending **a single bit**. The trick, for the "inner product" function $\sum_ix_iy_i\bmod2$: for each $i$, feed $x_i$ and $y_i$ into a PR box; its outputs satisfy $a_i\oplus b_i = x_iy_i$. Alice adds up her outputs (mod 2) and sends the single resulting bit; Bob adds it to the sum of his outputs, which gives $\sum_ix_iy_i\bmod2$. Since every function can be built from such pieces, communication becomes trivial, which seems absurd.

Brassard and colleagues (2006) went further: any box that wins the CHSH game with probability above

$$
\frac{3 + \sqrt6}{6}\approx0.908
$$

makes communication complexity trivial. Quantum correlations win only $\cos^2\frac\pi8\approx0.854$, so they are safe. The principle "communication complexity is not trivial" therefore rules out a large part of the region beyond the quantum limit, but not all of it.

## Principle 2: information causality

**Information causality** (Pawłowski and colleagues, 2009) says: if Alice sends Bob $m$ classical bits, then the total information Bob can gain about Alice's data is at most $m$ bits, whatever correlations they share in advance. In symbols, if Alice has $N$ independent bits $a_1,\dots,a_N$ and Bob, wanting bit $k$, makes a guess $\beta_k$:

$$
\sum_{k=1}^N I\big(a_k : \beta_k\,\big|\,b = k\big)\ \le\ m,
$$

where $I$ is the mutual information (the number of bits $\beta_k$ reveals about $a_k$).

Classical and quantum correlations obey it. PR boxes violate it as badly as possible: with van Dam's trick, Bob could learn **any** one of Alice's bits of his choice from a single transmitted bit.

The striking result: for noisy CHSH-type boxes with correlators $E_1,E_2$ in a particular random-access-coding protocol, information causality demands

$$
E_1^2 + E_2^2\ \le\ 1,
$$

which reproduces **Tsirelson's bound** exactly. (For the symmetric case $E_1 = E_2 = E$ this gives $E\le\frac1{\sqrt2}$, and $S = 4E\le2\sqrt2$.) However, information causality does not recover the full quantum set in every scenario.

## Principles 3 and 4: macroscopic locality and local orthogonality

**Macroscopic locality** (Navascués and Wunderlich, 2010). If a source produces a huge number of independent pairs and we only measure coarse intensities, as in a classical optics experiment, the results should be explainable by a local model. This turns out to be exactly equivalent to the first level $\mathcal Q_1$ of the NPA hierarchy: it contains the quantum set but is strictly larger.

**Local orthogonality** (Fritz and colleagues, 2013), equivalent to Cabello's **exclusivity principle** from contextuality: if a set of events are pairwise "locally exclusive" (any two differ in some party's output for the same input of that party), their probabilities add up to at most 1. Applied to several copies of a behaviour, it rules out many non-quantum boxes and leads to neat bounds from graph theory (the Lovász theta number).

## The almost-quantum barrier

Navascués, Guryanova, Hoban and Acín (2015) identified a set of correlations called **almost-quantum**, $\tilde{\mathcal Q}$ (a particular level of the NPA hierarchy, "1+AB"). It satisfies **every** device-independent principle proposed so far (no-signalling, non-trivial communication complexity, macroscopic locality, local orthogonality), yet it is strictly larger than the quantum set.

So any principle that singles out exactly the quantum correlations must be something new, perhaps involving many parties or dynamics, not just two-party input–output statistics. This is the current frontier.

**Tsirelson's problem, and a surprise for mathematics.** There are two natural ways to define the quantum set: (i) Alice and Bob each have their own Hilbert space, combined by a tensor product; (ii) there is one Hilbert space, and Alice's operators merely commute with Bob's. In finite dimensions these agree. In infinite dimensions, Slofstra (2019) showed the first set is not closed, and the complexity-theory result **MIP* = RE** (Ji, Natarajan, Vidick, Wright and Yuen, 2020) implies that even their closures differ. This resolved Tsirelson's problem negatively and, through it, a famous open question in pure mathematics (Connes' embedding problem): a physics question settling a problem in operator algebras.

## Generalised probabilistic theories and reconstructions

A broader approach places quantum theory inside a landscape of **generalised probabilistic theories** (GPTs). A GPT specifies a convex set of states (like the triangle of classical probabilities or the Bloch ball), the possible measurements, the transformations, and how systems combine. Classical probability theory is one GPT (its state spaces are triangles, tetrahedra and their higher-dimensional cousins, called simplices). "Boxworld", which contains PR boxes, is another.

**Reconstructions** derive quantum theory from a few operational axioms, in the way special relativity follows from two postulates:

- Hardy (2001): simplicity plus **continuous reversibility** (any pure state can be turned into any other smoothly and reversibly; classical bits can't do this, since there is no smooth path from 0 to 1).
- Chiribella, D'Ariano and Perinotti (2011): a **purification** axiom (every mixed state is part of a pure state of a bigger system).
- Masanes and Müller (2011), Dakić and Brukner: other variants.

Typical conclusion: continuous reversible dynamics between pure states, plus **tomographic locality** (a joint state is determined by local measurements on the parts) and a few structural axioms, force the qubit state space to be exactly the Bloch ball and the theory to be complex Hilbert-space quantum mechanics. Experiments have even tested whether the **complex numbers** are necessary: Renou and colleagues (2021) showed that "real-number quantum theory" makes different predictions in a network Bell test, and experiments then ruled it out.

<div class="takeaways">
<h6>Key takeaways</h6>

1. No-signalling allows PR boxes (S = 4); device-independent principles try to cut back to the quantum limit.
2. With PR boxes any function is computable with one bit; above (3+√6)/6 ≈ 0.908 CHSH winning, communication complexity collapses.
3. Information causality (at most $m$ bits learned from $m$ sent) gives $E_1^2+E_2^2\le1$, i.e. Tsirelson's bound.
4. Macroscopic locality = NPA level 1; local orthogonality = exclusivity; the almost-quantum set satisfies every known principle.
5. MIP* = RE resolved Tsirelson's problem; reconstructions derive quantum theory from operational axioms, and experiments show complex numbers are needed.

</div>
