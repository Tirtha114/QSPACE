---
title: "Device-Independent Quantum Information"
key: "Device-Independent Quantum Information"
part: "information"
order: 7
summary: "Bell's theorem as technology: randomness certified without trusting the devices, measuring randomness with min-entropy, self-testing from the sum-of-squares proof, and device-independent key distribution."
plain: "Bell's theorem has a practical side. If two black boxes violate a Bell inequality, their outputs cannot have been written down in advance, so they contain genuine randomness, even if you bought the boxes from a supplier you don't trust. The strongest violation tells you even more: it pins down, up to irrelevant details, exactly which entangled state and measurements are inside the boxes. These ideas power random-number generators and secret-key distribution that need no trust in the hardware."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 6–8 (device-independent certification, self-testing, certifying randomness and DIQKD) and Appendix F", "S. Pironio et al., 'Random numbers certified by Bell's theorem', Nature 464, 1021 (2010)", "I. Šupić and J. Bowles, 'Self-testing of quantum systems: a review', Quantum 4, 337 (2020)", "A. Acín et al., Phys. Rev. Lett. 98, 230501 (2007)", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["randomness_meter_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=device-independent-quantum-information"
---
## Randomness you don't have to trust

Ordinary random number generators are either algorithms (deterministic, so not truly random) or chaotic physical processes (random only because we don't know the details). A quantum generator, for example measuring $|+\rangle$ in the $0/1$ basis, is random in principle. But only if the device really does what the manufacturer claims. A malicious device could simply play back a pre-recorded list of bits.

**The key observation.** Suppose an adversary could predict the outputs: given some hidden information $s$ she holds, every output is fixed, $p(a,b|x,y,s)\in\{0,1\}$. Combined with no-signalling (the boxes are in separate, shielded labs), each such deterministic table is a local deterministic strategy, and a mixture of them is local, so it satisfies **every** Bell inequality.

Turn this around: **if the boxes violate a Bell inequality, their outputs cannot have been predictable.** This conclusion needs no model of what's inside the boxes, hence "device-independent". The requirements are a small random seed to choose the settings $x,y$, and labs that don't leak information.

## Measuring randomness: min-entropy and guessing

How much randomness is there? The right measure for cryptography is the **min-entropy**, which asks how well the single best guess does:

$$
H_\infty(A) = -\log_2\max_ap(a) .
$$

It is 0 bits if one outcome is certain, and $\log_2d$ bits if all $d$ outcomes are equally likely (1 bit for a fair coin). Running $N$ rounds with min-entropy $h$ each gives about $Nh$ perfectly random bits after processing by a "randomness extractor".

**From the observed table alone.** In the optimal CHSH strategy, each pair of outputs $(a,b)$ occurs with probability at most $\frac12\cos^2\frac\pi8\approx0.427$ (chapter [*Quantum Nonlocality*](/foundations/quantum-nonlocality/)), so

$$
H_\infty(AB\,|\,x,y) = -\log_2\big(\tfrac12\cos^2\tfrac\pi8\big)\approx1.23\ \text{bits per round} .
$$

**Against an adversary who might be entangled with the boxes.** The honest measure is the adversary's best **guessing probability** $G$, maximised over every quantum setup (state $|\psi_{ABE}\rangle$ including her system $E$, and all measurements) that is consistent with the observed statistics.

- If all we observe is "the box measures $Z$ on $|+\rangle$ and outputs 50/50", the adversary could hold the other half of an entangled state and guess perfectly: $G = 1$, no certified randomness.
- If we observe the **maximal** CHSH violation $S = 2\sqrt2$, self-testing (next section) shows the boxes share exactly $|\Phi^+\rangle$, which is pure and so can't be entangled with anything else. Then $G = \frac12$: one perfect random bit per round.
- For intermediate violations (Pironio and colleagues, 2010),

$$
G(a\,|\,x)\ \le\ \tfrac12\Big(1 + \sqrt{2 - S^2/4}\Big) .
$$

Check the ends: at $S = 2$, $\sqrt{2 - 1} = 1$ and $G\le1$ (no guarantee); at $S = 2\sqrt2$, $\sqrt{2 - 2} = 0$ and $G\le\frac12$. The same paper demonstrated device-independent randomness with trapped ions.

## Self-testing: the boxes reveal what's inside

Ordinary tomography of a qubit measures $X$, $Y$, $Z$ and uses $p(+|\sigma_i) = \frac12(1 + n_i)$ to find the Bloch vector, but it **trusts** that the device really measures those operators. Without trust, statistics can never detect a change of basis done locally, or extra parts of the system that play no role. So the most one can hope for is to identify the state and measurements **up to such irrelevant local changes** (local isometries).

**Theorem** (Summers and Werner; Popescu and Rohrlich; Tsirelson). If two boxes reach $S = 2\sqrt2$, then there are local isometries $\Phi_A,\Phi_B$ (one for each lab) such that

$$
\big(\Phi_A\otimes\Phi_B\big)|\psi\rangle_{AB} = |\Phi^+\rangle\otimes|\text{junk}\rangle,
$$

and under them Alice's observables become $Z$ and $X$, and Bob's become $\frac{Z + X}{\sqrt2}$ and $\frac{Z - X}{\sqrt2}$. In words: **the only way to reach the quantum maximum is, essentially, the textbook strategy.**

**Sketch of why, from Tsirelson's proof.** Recall $2\sqrt2\,\mathbb 1 - \mathcal B = \frac1{\sqrt2}\big[(A_0 - C_0)^2 + (A_1 - C_1)^2\big]$ with $C_0 = \frac{B_0 + B_1}{\sqrt2}$, $C_1 = \frac{B_0 - B_1}{\sqrt2}$.

*Step 1.* At $S = 2\sqrt2$, the left side has zero average on $|\psi\rangle$, so each square does too. A square $M^2$ with $\langle\psi|M^2|\psi\rangle = \|M\psi\|^2 = 0$ means $M|\psi\rangle = 0$. So $A_0|\psi\rangle = C_0|\psi\rangle$ and $A_1|\psi\rangle = C_1|\psi\rangle$.

*Step 2.* Using these, and $C_0^2 + C_1^2 = 2\,\mathbb 1$, one shows $(A_0A_1 + A_1A_0)|\psi\rangle = 0$: Alice's two observables **anticommute** on the state, exactly like $Z$ and $X$.

*Step 3.* A mathematical result (Jordan's lemma) says two observables with eigenvalues $\pm1$ that anticommute can be rotated together into $Z\otimes\mathbb 1$ and $X\otimes\mathbb 1$ acting on a qubit times "junk". A "swap" circuit built from them then extracts $|\Phi^+\rangle$.

Robust versions tolerate small imperfections: an observed $S = 2\sqrt2 - \epsilon$ certifies a state within about $\sqrt\epsilon$ of $|\Phi^+\rangle$.

## Device-independent key distribution

In **device-independent quantum key distribution** (DIQKD; Ekert 1991 in spirit, Acín and colleagues 2007 for security), Alice and Bob share entangled pairs and:

1. In some randomly chosen rounds, they run a CHSH test and compute $S$.
2. In the other rounds, they use a setting pair that gives perfectly correlated outputs, and keep those outputs as raw key.
3. They correct errors and shrink the key to remove whatever an eavesdropper might know.

Against "collective" attacks the final key rate per round is at least

$$
r\ \ge\ 1 - h\Big(\frac{1 + \sqrt{(S/2)^2 - 1}}{2}\Big) - h(Q),
$$

where $h(p) = -p\log_2p - (1-p)\log_2(1-p)$ is the binary entropy and $Q$ is the error rate in the key rounds. At $S = 2\sqrt2$, $(S/2)^2 - 1 = 1$, the first $h$ is $h(1) = 0$, and the rate is $1 - h(Q)$; at $S = 2$ the first $h$ is $h(\frac12) = 1$ and nothing can be certified.

Security rests only on quantum theory, no-signalling between the labs and a loophole-free Bell violation, **not** on trusting the devices. The first experimental demonstrations came in 2022 (Nadlinger and colleagues with trapped ions; Zhang and colleagues with neutral atoms; Liu and colleagues with photons).

<div class="takeaways">
<h6>Key takeaways</h6>

1. A Bell violation proves the outputs were not predetermined, without modelling the devices.
2. Min-entropy $H_\infty=-\log_2\max p$; the optimal CHSH table gives about 1.23 bits per round.
3. Eve's guessing probability obeys $G\le\frac12(1+\sqrt{2-S^2/4})$: 1 at $S=2$, ½ at $S=2\sqrt2$.
4. Maximal CHSH violation self-tests $|\Phi^+\rangle$ with $Z,X$ and the diagonal measurements, up to local isometries.
5. DIQKD security needs only quantum theory, no-signalling and a loophole-free Bell test; first demonstrated in 2022.

</div>
