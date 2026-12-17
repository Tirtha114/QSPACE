---
title: "Quantum Key Distribution"
key: "Quantum Key Distribution"
part: "information"
order: 6
summary: "The one-time pad, RSA and why Shor's algorithm threatens it, BB84 step by step, eavesdropping and the 25% error, why gaining information always causes disturbance, entanglement-based QKD, and real systems."
plain: "Two people can communicate with perfect secrecy if they share a random key as long as the message. The hard part is sharing that key. Quantum key distribution sends it on single photons: any spy who tries to look at them unavoidably disturbs some, and the two users find out by comparing a sample. The security rests on the laws of physics rather than on how hard a maths problem is."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §12.6 and Appendix 5", "C. H. Bennett and G. Brassard, Proc. IEEE Int. Conf. Computers, Systems and Signal Processing (1984)", "V. Scarani et al., 'The security of practical quantum key distribution', Rev. Mod. Phys. 81, 1301 (2009)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["bb84_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-key-distribution"
---
## The one-time pad

Alice adds a secret key to her message bit by bit with XOR ($\oplus$, addition mod 2):

$$
\underbrace{0100110101}_{\text{message}}\ \oplus\ \underbrace{1110100010}_{\text{key}}\ =\ \underbrace{1010010111}_{\text{ciphertext}} .
$$

Bob XORs the same key again and gets the message back (because $k\oplus k = 0$). If the key is **truly random, as long as the message, and never reused**, the ciphertext is statistically independent of the message: Eve learns nothing, even with unlimited computing power (Shannon, 1949).

**The catch is key distribution.** Alice and Bob must already share a long random secret. No classical method can deliver one with unconditional security over a public channel.

## Public-key cryptography and its weak spot

**RSA** (1977) avoids sharing secrets:
1. Bob picks two large primes $p, q$ and publishes $n = pq$.
2. He picks $e$ with no common factor with $(p-1)(q-1)$ and computes $d$ with $de\equiv1 \pmod{(p-1)(q-1)}$.
3. Public key: $(e, n)$. Secret key: $(d, n)$.
4. Anyone encrypts $M$ as $E(M) = M^e \bmod n$; Bob decrypts with $E(M)^d \bmod n = M$ (by Euler's theorem).

Anyone who can **factor** $n$ finds $p$, $q$ and then $d$. Classically, factoring large numbers seems hopeless; but **Shor's algorithm factors in polynomial time** on a quantum computer ([*Quantum Fourier Transform and Shor's Algorithm*](/information/quantum-fourier-transform-and-shor-s-algorithm/)). Encrypted traffic recorded today could be decrypted later ("harvest now, decrypt later").

Two responses: **post-quantum** classical cryptography (lattice-based schemes, standardised by NIST in 2024), and **quantum key distribution**, whose security rests on physics.

## BB84, step by step

Bennett and Brassard (1984). To build a key of about $N$ bits:

1. **Alice sends** one of four states at random: $|0\rangle, |1\rangle$ (the $Z$ basis) or $|+\rangle, |-\rangle$ (the $X$ basis).
2. **Bob measures** each in $Z$ or $X$, chosen at random, and records the result.
3. Repeat about $4N$ times.
4. **Bob announces his bases**, not his results.
5. **Alice says which rounds matched** her basis. The others are thrown away ("sifting"), leaving about $2N$.
6. **Check for spying:** on a random half of the kept rounds, Alice reveals what she sent and Bob checks his results.
7. If the error rate is low, the remaining $\approx N$ rounds are the key ($+1\to0$, $-1\to1$).

In practice two classical steps follow: **error correction** (fix the few disagreements, at the cost of revealing some parity bits) and **privacy amplification** (hash the string down to a shorter one about which Eve knows essentially nothing).

The [*BB84 key distribution*](/information/quantum-key-distribution/#lab-bb84_lab) lab lets you add an eavesdropper and find her in the error rate.

## Eve

**Intercept and resend.** Eve measures each photon in a random basis and sends on what she found. She guesses the wrong basis half the time; then her resent state is in the wrong basis, and Bob's result (in the right basis) is random, wrong half the time. So in the kept rounds Bob sees an error rate

$$
Q = \tfrac12\times\tfrac12 = \tfrac14 .
$$

Checking $m$ bits catches her with probability $1 - (3/4)^m$: after 20 checks, 99.7%.

**Can a cleverer Eve learn without disturbing?** Let her attach a probe in state $|e\rangle$, interact with a unitary $U$, and keep the probe. To leave $|0\rangle$ and $|+\rangle$ undisturbed she needs

$$
U|0\rangle|e\rangle = |0\rangle|e_0\rangle,\qquad U|+\rangle|e\rangle = |+\rangle|e_+\rangle .
$$

Take inner products of the two equations: $\langle+|0\rangle\langle e|e\rangle = \langle+|0\rangle\langle e_+|e_0\rangle$. Since $\langle+|0\rangle = \frac1{\sqrt2}\neq0$, we get $\langle e_+|e_0\rangle = 1$: **the probe states are identical**, so she learned nothing. The same holds for every non-orthogonal pair. **Gaining information implies disturbance**, the quantitative cousin of no-cloning.

*A worked attack.* If Eve "copies" each bit with a CNOT onto her own qubit, $Z$-basis rounds pass untouched, but in the $X$ basis the pair becomes $\frac1{\sqrt2}(|00\rangle\pm|11\rangle)$, Bob's qubit becomes maximally mixed, and he errs half the time. Averaged over bases: error rate $\frac14$, and Eve knows the $Z$-basis bits.

**How much key survives?** With error rate $Q$ in both bases, the secure fraction against any attack (Shor and Preskill, 2000) is

$$
r = 1 - 2h(Q),\qquad h(Q) = -Q\log_2Q - (1-Q)\log_2(1-Q),
$$

which stays positive for $Q < 11\%$. One $h(Q)$ pays for error correction, the other for privacy amplification.

## Entanglement-based QKD

Ekert (1991) and Bennett, Brassard and Mermin (1992): a source sends out $|\Phi^+\rangle$ pairs; Alice and Bob each measure $Z$ or $X$ at random, announce bases, and keep the matching rounds. Because

$$
p(+,+|ZZ) = p(-,-|ZZ) = p(+,+|XX) = p(-,-|XX) = \tfrac12,
$$

their kept results are random and identical: a shared key.

**Why perfect correlations prove security.** If a two-qubit state gives $\langle Z\otimes Z\rangle = \langle X\otimes X\rangle = 1$, it is an eigenvector with eigenvalue $+1$ of both commuting operators $Z\otimes Z$ and $X\otimes X$. The only such state is $|\Phi^+\rangle$. A pure state can't be entangled with anything else, so Eve is **decoupled**: she holds nothing correlated with the key. In Ekert's version the check is a Bell-inequality violation, which leads all the way to security without trusting the devices ([*Device-Independent Quantum Information*](/information/device-independent-quantum-information/)).

## Real systems

**Practical attacks and fixes.**
- Lasers sometimes emit two photons per pulse; Eve could split one off (the *photon-number-splitting* attack). **Decoy states**, pulses of random intensity, expose it (Hwang; Lo, Ma and Chen, 2005).
- Detectors can be "blinded" by bright light and controlled from outside (Lydersen et al., 2010). **Measurement-device-independent QKD** (Lo, Curty and Qi, 2012) lets an untrusted relay do the measurements.

**Distance.** Photons are lost in fibre exponentially with length, so key rates fall fast. Twin-field QKD reaches beyond 500 km of fibre, and the Micius satellite distributed keys over 1200 km (2017). Truly long distances need trusted relay nodes or, eventually, quantum repeaters.

<div class="takeaways">
<h6>Key takeaways</h6>

1. The one-time pad is perfectly secure; the problem is distributing the key.
2. RSA's security rests on factoring, which Shor's algorithm breaks.
3. BB84: random states and bases, sift, check a sample, correct errors, amplify privacy.
4. Intercept–resend causes 25% errors; any information gain on non-orthogonal states causes disturbance.
5. Secure key rate $1-2h(Q)$, positive below about 11% error; perfect ZZ and XX correlations certify $|\Phi^+\rangle$.

</div>
