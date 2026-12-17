---
title: "Quantum Algorithms"
key: "Quantum Algorithms"
part: "information"
order: 8
summary: "Oracles and phase kickback, Deutsch and Deutsch–Jozsa worked fully, Bernstein–Vazirani, Simon's exponential separation, and Grover's search with its geometry and optimality."
plain: "A quantum algorithm does not try all answers and read them off; it arranges for the wrong answers to cancel and the right one to reinforce, like waves. The first examples answer yes/no questions about a hidden function with a single query where a classical computer needs many. Grover's search finds a marked item among N in about the square root of N steps, and no quantum algorithm can do better."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §1.4 and ch. 6", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 7", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["grover_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-algorithms"
---
## Oracles and phase kickback

**The setting.** A function $f$ from $n$-bit strings to one bit is hidden in a black box (an **oracle**). Classically each query returns $f(x)$ for one chosen $x$. Quantum mechanically the box must be reversible, so it is the unitary

$$
U_f|x\rangle|y\rangle = |x\rangle|y\oplus f(x)\rangle,
$$

which XORs the answer into a second register $y$. We count **queries**: how many times the box is used.

*Example.* For one-bit $f$ with $f(0) = 1$, $f(1) = 0$: $U_f$ swaps $|00\rangle\leftrightarrow|01\rangle$ and leaves $|10\rangle$, $|11\rangle$ alone.

**Phase kickback: the key trick.** Put the second register in $|-\rangle = \frac1{\sqrt2}(|0\rangle - |1\rangle)$:

$$
U_f|x\rangle|-\rangle = \tfrac1{\sqrt2}\big(|x\rangle|f(x)\rangle - |x\rangle|1\oplus f(x)\rangle\big) = (-1)^{f(x)}|x\rangle|-\rangle .
$$

(If $f(x) = 0$ nothing changes; if $f(x) = 1$ the two terms swap, giving a minus sign.) The answer has turned into a **phase** on the input register, where later gates can make it interfere.

## Deutsch's problem: one query instead of two

There are four functions from one bit to one bit: two **constant** ($f(0) = f(1)$) and two **balanced** ($f(0)\neq f(1)$). Which kind is ours? It's like asking whether a coin is fair (different faces) or a trick coin (same face twice): classically you must look at **both** sides, 2 queries.

**The circuit.** Start in $|0\rangle|1\rangle$; apply $H$ to both, giving $|+\rangle|-\rangle$; query once; apply $H$ to the first qubit; measure it.

**Why it works.** After the query, by phase kickback,

$$
U_f|+\rangle|-\rangle = \tfrac1{\sqrt2}\big((-1)^{f(0)}|0\rangle + (-1)^{f(1)}|1\rangle\big)|-\rangle = \begin{cases}\pm|+\rangle|-\rangle & f\ \text{constant}\\ \pm|-\rangle|-\rangle & f\ \text{balanced}\end{cases}
$$

The final $H$ turns $|+\rangle\to|0\rangle$ and $|-\rangle\to|1\rangle$. So **measuring 0 means constant, 1 means balanced**, after a single query. The algorithm learns the global property $f(0)\oplus f(1)$ without learning either value.

## Deutsch–Jozsa

Now $f$ takes $n$ bits and is **promised** to be either constant or balanced (0 on exactly half of the $2^n$ inputs). A deterministic classical algorithm may need $2^{n-1} + 1$ queries in the worst case (you might see the same answer for half the inputs and still not know).

**Quantum: one query.** Prepare $|0\rangle^{\otimes n}|1\rangle$, apply $H$ to every qubit, query once, apply $H$ to the first $n$ qubits, measure them.

**The calculation.** We need one fact about Hadamards on $n$ qubits:

$$
H^{\otimes n}|x\rangle = 2^{-n/2}\sum_z(-1)^{x\cdot z}|z\rangle,
$$

where $x\cdot z = x_1z_1 + \cdots + x_nz_n$ mod 2. Following the circuit, the input register ends up in

$$
\frac1{2^n}\sum_z\Big[\sum_x(-1)^{f(x) + x\cdot z}\Big]|z\rangle .
$$

The amplitude of $|00\cdots0\rangle$ (that is, $z = 0$) is $2^{-n}\sum_x(-1)^{f(x)}$:
- if $f$ is constant, every term is the same sign: amplitude $\pm1$;
- if $f$ is balanced, half are $+1$ and half $-1$: amplitude $0$.

So **all zeros ⇒ constant, anything else ⇒ balanced**, with certainty and one query. (A randomised classical algorithm that checks a few random inputs is right with high probability, so this separation is only against deterministic algorithms; the next ones are stronger.)

## Bernstein–Vazirani and Simon

**Bernstein–Vazirani.** The hidden function is $f(x) = s\cdot x$ mod 2 for a secret string $s$. The same circuit gives amplitude $2^{-n}\sum_x(-1)^{(s + z)\cdot x}$ on $|z\rangle$, which is 1 when $z = s$ and 0 otherwise. **One query reveals all of $s$**, against $n$ classical queries (one per bit).

**Simon's problem: an exponential separation.** Now $f$ maps $n$ bits to $n$ bits with the promise $f(x) = f(y)$ exactly when $y = x\oplus s$, for a secret $s$. Find $s$.

1. Query on the uniform superposition: $2^{-n/2}\sum_x|x\rangle|f(x)\rangle$.
2. Measure the output register, getting some value $f(x_0)$. The input collapses to the two $x$'s with that value: $\frac1{\sqrt2}(|x_0\rangle + |x_0\oplus s\rangle)$.
3. Apply $H^{\otimes n}$ and measure: you get a random $z$ with $z\cdot s = 0$ (the other $z$'s cancel).
4. After about $n$ rounds you have $n$ independent equations $z\cdot s = 0$; solve them (Gaussian elimination mod 2) for $s$.

Quantum: about $n$ queries. Any classical algorithm, even randomised, needs about $2^{n/2}$ (it must stumble on a collision $f(x) = f(y)$). This exponential gap inspired Shor, who replaced "period under XOR" by "period mod $N$".

## Grover's search

**The task.** Among $N = 2^n$ items, $M$ are marked ($f(x) = 1$). Find one. Classically you check about $N/(2M)$ items on average.

**Grover's algorithm (1996):**
1. Start in the uniform superposition $|s\rangle = N^{-1/2}\sum_x|x\rangle$.
2. Repeat $k$ times the **Grover iterate** $G = D\,O$:
   - the **oracle** $O = \mathbb 1 - 2\sum_{\text{marked}}|w\rangle\langle w|$ flips the sign of the marked items (by phase kickback);
   - the **diffusion** $D = 2|s\rangle\langle s| - \mathbb 1$ reflects every amplitude about the average ("inversion about the mean").
3. Measure.

**The geometry: everything happens in a plane.** Let $|w\rangle$ be the uniform superposition of marked items and $|s'\rangle$ that of unmarked ones. The start state is

$$
|s\rangle = \sin\theta\,|w\rangle + \cos\theta\,|s'\rangle,\qquad \sin\theta = \sqrt{M/N} .
$$

$O$ is a reflection about $|s'\rangle$ and $D$ a reflection about $|s\rangle$. **Two reflections make a rotation**, by twice the angle between the mirrors: $2\theta$. So after $k$ iterations

$$
G^k|s\rangle = \sin\big((2k+1)\theta\big)|w\rangle + \cos\big((2k+1)\theta\big)|s'\rangle .
$$

Success is near-certain when $(2k+1)\theta\approx\pi/2$. For small $\theta\approx\sqrt{M/N}$ that means

$$
k\approx\frac\pi4\sqrt{\frac NM}\ \text{iterations} .
$$

**Don't overshoot:** keep going and the vector rotates past $|w\rangle$ and the probability falls again (the [*Grover's search*](/information/hidden-subgroups-and-quantum-search/#lab-grover_lab) lab shows this). *Example:* $N = 4$, $M = 1$: $\sin\theta = \frac12$, $\theta = 30°$, and one iteration rotates to $90°$: success with probability exactly 1.

**Optimality.** Bennett, Bernstein, Brassard and Vazirani (1997) proved that any quantum algorithm needs at least about $\sqrt N$ queries. So the quadratic speed-up is the best possible for unstructured search: quantum computers won't solve NP-complete problems by brute force in polynomial time ([*Hidden Subgroups and Quantum Search*](/information/hidden-subgroups-and-quantum-search/)). Grover's idea generalises to **amplitude amplification**: any procedure that succeeds with probability $p$ can be boosted to near-certainty with about $1/\sqrt p$ repetitions instead of $1/p$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Phase kickback: $U_f|x\rangle|-\rangle=(-1)^{f(x)}|x\rangle|-\rangle$ turns answers into interfering phases.
2. Deutsch–Jozsa decides constant vs balanced in one query (deterministic classical: $2^{n-1}+1$).
3. Bernstein–Vazirani reads a hidden string in one query; Simon gives an exponential separation.
4. Grover: two reflections rotate by $2\theta$; about $\frac\pi4\sqrt{N/M}$ steps, and that is optimal.
5. Quantum speed-ups come from interference that exposes global structure.

</div>
