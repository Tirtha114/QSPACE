---
title: "Generalised Measurements"
key: "Generalised Measurements"
part: "foundations"
order: 10
summary: "Measurements beyond projectors: POVMs and why they are the right notion, how they arise from a probe, Kraus operators, channels, and measurements that no projective measurement can match."
plain: "Real measurements are noisy, or coarse, or done indirectly by letting the system bump into a probe and then reading the probe. None of these is described by a set of orthogonal projectors. The general rule is simpler than it sounds: a measurement is any list of positive operators that add up to the identity. Every such measurement can be built from an ordinary projective measurement on a bigger system, and some of them can do jobs no projective measurement can, like ruling out a state with certainty."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.2.6 (POVMs) and ch. 8 (quantum operations)", "A. Peres, *Quantum Theory: Concepts and Methods* (Kluwer, 1993), ch. 9", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["usd_lab", "antidistinguishability_game"]
minutes: 10
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=generalised-measurements"
---
## Four measurements that are not made of projectors

Here are four perfectly reasonable things an experimenter might do. In each case write $p(\text{outcome}) = \mathrm{tr}(M\rho)$ and look at what $M$ is.

**1. A random choice of measurement.** Toss a coin. With probability $p$ measure $\{P_+,P_-\}$, otherwise measure $\{Q_+,Q_-\}$, and report only "$+$" or "$-$". By the law of total probability,

$$
p(\pm) = p\,\mathrm{tr}(P_\pm\rho) + (1-p)\,\mathrm{tr}(Q_\pm\rho) = \mathrm{tr}(M_\pm\rho),\qquad M_\pm = pP_\pm + (1-p)Q_\pm .
$$

The $M_\pm$ are averages of projectors, and in general **not projectors** themselves.

**2. The useless measurement.** Ignore the system and toss a fair coin. Then $p(\pm) = \frac12$ for every state, so $M_\pm = \frac12\mathbb 1$ (in dimension $d$ with $d$ outcomes, $\frac1d\mathbb 1$ each).

**3. A noisy measurement.** With probability $\mu$ measure $Z$ properly; otherwise toss a coin. Using $P_\pm = \frac12(\mathbb 1\pm Z)$:

$$
M_\pm = \mu\,\tfrac12(\mathbb 1\pm Z) + (1-\mu)\,\tfrac12\mathbb 1 = \tfrac12\big(\mathbb 1\pm\mu Z\big) .
$$

The number $\mu$ between 0 and 1 is the **sharpness**: $\mu = 1$ is the perfect measurement, $\mu = 0$ the useless one.

**4. Coarse-graining.** Merge outcomes 2 and 3 of a three-outcome measurement: $M_1 = P_1$, $M_2 = P_2 + P_3$. (This one happens to be projective, but it shows that outcomes can be merged and relabelled freely.)

## The general rule: POVMs

What do all four examples have in common? Only two things are needed for $p(i) = \mathrm{tr}(M_i\rho)$ to be a sensible list of probabilities for **every** state $\rho$:

- **Never negative.** Take $\rho = |\psi\rangle\langle\psi|$: we need $\langle\psi|M_i|\psi\rangle\ge0$ for every $|\psi\rangle$. That is precisely $M_i\ge0$ (positive operators).
- **Add up to 1.** We need $\mathrm{tr}\big(\sum_iM_i\,\rho\big) = 1$ for every $\rho$, which forces $\sum_iM_i = \mathbb 1$.

A list of operators with these two properties is called a **POVM** (positive operator-valued measure; the $M_i$ are its **effects** or POVM elements):

$$
M_i\ge0,\qquad \sum_iM_i = \mathbb 1,\qquad p(i) = \mathrm{tr}(M_i\,\rho) .
$$

Projective measurements are the special case where every $M_i$ is a projector. A POVM can have **more outcomes than the dimension**: a qubit can have a three- or four-outcome POVM, which is impossible for projective measurements (at most two orthogonal projectors fit in two dimensions, apart from trivial ones).

## Where POVMs come from: probe and readout

POVMs are not a new postulate. They are what projective measurements look like when you measure **indirectly**.

**A simple example first.** The system is a qubit $a|0\rangle + b|1\rangle$. A probe qubit starts in $|0\rangle$. They interact so that the probe gets tilted by an angle $\theta$ only if the system is $|1\rangle$:

$$
|0\rangle|0\rangle\ \to\ |0\rangle|0\rangle,\qquad |1\rangle|0\rangle\ \to\ |1\rangle\big(\cos\theta|0\rangle + \sin\theta|1\rangle\big) .
$$

By linearity the joint state becomes $a|0\rangle|0\rangle + b|1\rangle(\cos\theta|0\rangle + \sin\theta|1\rangle)$. Group it by the probe's state:

$$
\big(a|0\rangle + b\cos\theta|1\rangle\big)|0\rangle\ +\ \big(b\sin\theta|1\rangle\big)|1\rangle = F_0|\psi\rangle\otimes|0\rangle + F_1|\psi\rangle\otimes|1\rangle,
$$

with

$$
F_0 = |0\rangle\langle0| + \cos\theta\,|1\rangle\langle1|,\qquad F_1 = \sin\theta\,|1\rangle\langle1| .
$$

Now read the probe projectively. Outcome $k$ has probability $\|F_k|\psi\rangle\|^2 = \langle\psi|F_k^\dagger F_k|\psi\rangle$ and leaves the system in $F_k|\psi\rangle$ (rescaled). So the effective POVM on the system is $M_k = F_k^\dagger F_k$:

$$
M_0 = |0\rangle\langle0| + \cos^2\theta\,|1\rangle\langle1|,\qquad M_1 = \sin^2\theta\,|1\rangle\langle1| .
$$

Check: $M_0 + M_1 = |0\rangle\langle0| + (\cos^2\theta + \sin^2\theta)|1\rangle\langle1| = \mathbb 1$. ✓ For $\theta = 90^\circ$ this is an ordinary $Z$ measurement; for small $\theta$ it is a **weak measurement** that learns a little about the system and disturbs it only a little.

**The general case.** Any interaction $\tilde U$ between system and probe (probe starting in $|0\rangle$), followed by reading the probe in a basis $\{|k\rangle\}$, works the same way:

$$
\tilde U\big(|\psi\rangle|0\rangle\big) = \sum_kF_k|\psi\rangle\otimes|k\rangle .
$$

The operators $F_k$ are called **Kraus operators** or measurement operators. Outcome $k$ has probability $p(k) = \langle\psi|F_k^\dagger F_k|\psi\rangle$ and leaves the system in $F_k|\psi\rangle/\sqrt{p(k)}$. Because $\tilde U$ is unitary the joint state stays a unit vector, so these probabilities add to 1 for every $|\psi\rangle$, which forces

$$
\sum_kF_k^\dagger F_k = \mathbb 1 .
$$

For mixed states: $p(k) = \mathrm{tr}\big(F_k\rho F_k^\dagger\big)$ and $\rho\to F_k\rho F_k^\dagger/p(k)$.

**POVM versus instrument.** The POVM $M_k = F_k^\dagger F_k$ fixes the *statistics* only. The full list of maps $\rho\mapsto F_k\rho F_k^\dagger$, called an **instrument**, also fixes the state left behind. Different instruments can share a POVM: $F_k$ and $WF_k$ (for any unitary $W$) give the same $M_k$ but different after-states. This is fact 5 of the formalism chapter (square roots are not unique) at work.

**Naimark's theorem: the converse.** Given *any* POVM $\{M_k\}$, choose $F_k = \sqrt{M_k}$. The rule $|\psi\rangle|0\rangle\mapsto\sum_kF_k|\psi\rangle|k\rangle$ preserves brackets (because $\sum F_k^\dagger F_k = \mathbb 1$), so it can be completed to a unitary on system plus probe. **Every POVM is a projective measurement on a bigger system.** Nothing new is added to the rules of quantum theory; POVMs are what projective measurements look like from inside a part.

## Forgetting the probe: channels

What if the probe (or the environment) interacts with the system but **nobody reads it**? Then we must average over all its possible results, which amounts to tracing it out. The system's state changes as

$$
\mathcal E(\rho) = \sum_kF_k\,\rho\,F_k^\dagger,\qquad \sum_kF_k^\dagger F_k = \mathbb 1 .
$$

A map of this form is a **quantum channel**. It is the most general way a state can change. Unitary evolution is the special case with just one Kraus operator ($F = U$). A measurement whose result is thrown away is the case $\mathcal E(\rho) = \sum_kP_k\rho P_k$.

**Example: dephasing.** Let the probe be fully tilted ($\theta = 90^\circ$ above; the interaction is then a CNOT gate). The Kraus operators are $F_0 = |0\rangle\langle0|$ and $F_1 = |1\rangle\langle1|$. For $\rho = \begin{pmatrix}a&b\\c&d\end{pmatrix}$:

$$
F_0\rho F_0^\dagger = \begin{pmatrix}a&0\\0&0\end{pmatrix},\qquad F_1\rho F_1^\dagger = \begin{pmatrix}0&0\\0&d\end{pmatrix},\qquad \mathcal E(\rho) = \begin{pmatrix}a&0\\0&d\end{pmatrix} .
$$

The coherences $b$ and $c$ are wiped out, though nobody looked at anything. The environment has "measured" the qubit by recording it, and that alone destroys interference. This is **decoherence**, the main character of the measurement-problem chapter. (The chapter [*Quantum Channels and Open Systems*](/information/quantum-channels-and-open-systems/) in Part IV goes further.)

## Measurements that projectors cannot do

**Ruling out a state: the trine measurement.** Take the three trine states $|\tau_0\rangle,|\tau_1\rangle,|\tau_2\rangle$, $120^\circ$ apart on a great circle of the Bloch sphere, and let $|\tau_k^\perp\rangle$ be the state opposite to $|\tau_k\rangle$ (orthogonal to it). Define

$$
M_k = \tfrac23\,|\tau_k^\perp\rangle\langle\tau_k^\perp|,\qquad k = 0,1,2 .
$$

*Is it a valid POVM?* Each $M_k$ is positive. The opposite points $|\tau_k^\perp\rangle$ also form a trine, so their Bloch vectors add to zero and $\sum_k|\tau_k^\perp\rangle\langle\tau_k^\perp| = \sum_k\frac12(\mathbb 1 - \vec n_k\cdot\vec\sigma) = \frac32\mathbb 1$. Multiplying by $\frac23$ gives $\sum_kM_k = \mathbb 1$. ✓

*What it does.* Outcome $k$ **never** occurs if the input was $|\tau_k\rangle$, because $\langle\tau_k|\tau_k^\perp\rangle = 0$. So whichever trine state you are handed, the measurement names one state that it certainly was **not**. Three states that can be ruled out like this are called **antidistinguishable**. This property is the engine of the ψ-ontology theorems; the [*Antidistinguishability*](/foundations/psi-ontology/#lab-antidistinguishability_game) lab lets you try it.

**Identifying a state without error: unambiguous discrimination.** You are given $|0\rangle$ or $|+\rangle$, each with probability $\frac12$. Since they are not orthogonal, no measurement can always tell which. But you can sometimes tell **for sure**, at the price of sometimes saying "I don't know". Use three outcomes:

$$
M_{\rm it\,was\,0} = c\,|-\rangle\langle-|,\qquad M_{\rm it\,was\,+} = c\,|1\rangle\langle1|,\qquad M_? = \mathbb 1 - M_{\rm it\,was\,0} - M_{\rm it\,was\,+} .
$$

The first outcome can never happen for $|+\rangle$ (since $\langle-|+\rangle = 0$), so when it happens the state was $|0\rangle$. Likewise the second never happens for $|0\rangle$. The constant $c$ must be small enough that $M_?\ge0$: the largest eigenvalue of $|-\rangle\langle-| + |1\rangle\langle1|$ is $1 + |\langle-|1\rangle| = 1 + \frac1{\sqrt2}$, so $c = 1/(1+\frac1{\sqrt2})$ is the best choice. Each state is then identified with probability $c\,|\langle-|0\rangle|^2 = \frac c2$, i.e.

$$
p_{\rm success} = \frac{1}{2+\sqrt2} = 1 - \frac1{\sqrt2}\approx0.29 .
$$

This is the best possible (the Ivanovic–Dieks–Peres limit, $1 - |\langle0|+\rangle|$). A projective measurement can only reach $\frac14$ (measure in the $0/1$ basis: outcome 1 proves it was $|+\rangle$, which happens a quarter of the time).

**The best single-shot snapshot: a SIC-POVM.** Four pure states whose Bloch vectors point to the corners of a regular tetrahedron give $M_k = \frac12|\psi_k\rangle\langle\psi_k|$, $k = 1,\dots,4$. They add to $\mathbb 1$ because the four Bloch vectors add to zero: $\frac12\sum_k\frac12(\mathbb 1 + \vec n_k\cdot\vec\sigma) = \mathbb 1$. Its four probabilities determine the state completely, which makes it the measurement of choice for state tomography.

## Worked problem: a Bell measurement seen from one qubit

Qubit 1 is in an unknown state $|\psi\rangle$. Qubit 2 is fixed in $|+\rangle$. We measure the pair in the Bell basis. What POVM does this amount to on qubit 1?

The probability of Bell outcome $|B\rangle$ is $|\langle B|(|\psi\rangle|+\rangle)|^2$. Pull the known part out: define the qubit-1 vector $|v_B\rangle = (\mathbb 1\otimes\langle+|)|B\rangle$; then $\langle B|(|\psi\rangle|+\rangle) = \langle v_B|\psi\rangle$, so $M_B = |v_B\rangle\langle v_B|$.

Compute $|v_B\rangle$ for each Bell state, using $\langle+|0\rangle = \langle+|1\rangle = \frac1{\sqrt2}$:

$$
(\mathbb 1\otimes\langle+|)\,\frac{|00\rangle\pm|11\rangle}{\sqrt2} = \frac12\big(|0\rangle\pm|1\rangle\big),\qquad (\mathbb 1\otimes\langle+|)\,\frac{|01\rangle\pm|10\rangle}{\sqrt2} = \frac12\big(|0\rangle\pm|1\rangle\big) .
$$

So

$$
M_{\Phi^+} = M_{\Psi^+} = \tfrac12|+\rangle\langle+|,\qquad M_{\Phi^-} = M_{\Psi^-} = \tfrac12|-\rangle\langle-| .
$$

The impressive-sounding four-outcome Bell measurement is, from qubit 1's point of view, just an $X$ measurement whose two outcomes have each been split in two by a fair coin. As Naimark's theorem says, a joint measurement on a system and a known helper can only produce a POVM on the system, and here a rather dull one.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A measurement is a POVM: $M_i\ge0$, $\sum_iM_i=\mathbb 1$, $p(i)=\mathrm{tr}(M_i\rho)$. Noisy, random and coarse measurements are all POVMs.
2. Indirect measurement via a probe gives Kraus operators $F_k$ with $\sum_kF_k^\dagger F_k=\mathbb 1$ and POVM $M_k=F_k^\dagger F_k$.
3. Naimark: every POVM is a projective measurement on the system plus a helper.
4. An unread probe gives a channel $\rho\mapsto\sum_kF_k\rho F_k^\dagger$; recording without reading already destroys coherence.
5. POVMs can rule out states with certainty (trine) or identify them without error (unambiguous discrimination, success 1 − 1/√2 for |0⟩ vs |+⟩).

</div>
