---
title: "Steering and Multipartite Nonlocality"
key: "Steering and Multipartite Nonlocality"
part: "foundations"
order: 19
summary: "EPR steering as a test where only one side is trusted, the GHZ paradox worked out with Pauli matrices, Mermin's inequality and its exponential growth, and genuine multipartite nonlocality."
plain: "Between entanglement and full Bell nonlocality sits steering: Alice convinces Bob, who trusts only his own equipment, that her choice of measurement remotely shapes the state of his particle. With three particles, quantum mechanics can even beat every local model without any statistics at all: a single set of perfect predictions that no list of preassigned answers can satisfy."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 5 (multipartite Bell nonlocality)", "H. M. Wiseman, S. J. Jones and A. C. Doherty, Phys. Rev. Lett. 98, 140402 (2007)", "N. D. Mermin, 'Quantum mysteries revisited', Am. J. Phys. 58, 731 (1990)", "R. Uola et al., 'Quantum steering', Rev. Mod. Phys. 92, 015001 (2020)"]
labs: ["ghz_game"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=steering-and-multipartite-nonlocality"
---
## Steering

**What Alice can do to Bob's state.** Alice and Bob share $|\Phi^+\rangle$. Alice measures in some orthonormal basis $\{|\xi_i\rangle\}$ and gets outcome $i$. What state is Bob left with? Take the bracket of Alice's half with $\langle\xi_i|$:

$$
\big(\langle\xi_i|\otimes\mathbb 1\big)|\Phi^+\rangle = \frac1{\sqrt2}\sum_k\langle\xi_i|k\rangle\,|k\rangle = \frac1{\sqrt2}\,|\xi_i^*\rangle,
$$

where $|\xi_i^*\rangle$ has the complex-conjugated components of $|\xi_i\rangle$. So Bob's qubit is now in $|\xi_i^*\rangle$. By choosing her basis, Alice decides **which family** of states Bob's qubit ends up in (though not which member, which is random). Schrödinger (1935) called this **steering**, and found it deeply troubling.

**Steering as a test** (Wiseman, Jones and Doherty, 2007). Suppose Bob trusts his own lab but not Alice's. Alice claims she can steer his qubit. For each of her settings $x$ and announced outcomes $a$, Bob collects his qubits and measures their (unnormalised) state, the **assemblage**

$$
\sigma_{a|x} = \mathrm{tr}_A\big[(M_{a|x}\otimes\mathbb 1)\,\rho_{AB}\big] .
$$

Could a cheating Alice fake this without entanglement, by sending Bob qubits in states $\sigma_\lambda$ chosen from a hidden list and announcing outcomes according to that list? Then the assemblage would have a **local-hidden-state model**:

$$
\sigma_{a|x} = \int p(\lambda)\,p(a\,|\,x,\lambda)\,\sigma_\lambda\,d\lambda .
$$

If no such model exists, the assemblage is **steerable** and Alice has proved entanglement to a sceptical Bob. Checking this is a semidefinite program.

**Where steering sits.** For states: Bell nonlocal $\subsetneq$ steerable $\subsetneq$ entangled. For the isotropic state $p|\Phi^+\rangle\langle\Phi^+| + (1-p)\frac14\mathbb 1$ with projective measurements:

| Property | Holds when |
|---|---|
| entangled | $p > \frac13$ |
| steerable | $p > \frac12$ |
| violates CHSH | $p > \frac1{\sqrt2}\approx0.71$ |

Steering is "one-sided device-independent", the basis of key-distribution schemes where only one party's devices are trusted, and (as mentioned in [*Measurement Incompatibility*](/foundations/measurement-incompatibility/)) it is equivalent to the incompatibility of Alice's measurements.

## The GHZ paradox

Three qubits, one each for Alice, Bob and Charlie, in the **GHZ state** (Greenberger, Horne and Zeilinger):

$$
|\mathrm{GHZ}\rangle = \frac{|000\rangle + |111\rangle}{\sqrt2} .
$$

**Four perfect predictions.** Use $X|0\rangle = |1\rangle$, $X|1\rangle = |0\rangle$, $Y|0\rangle = i|1\rangle$, $Y|1\rangle = -i|0\rangle$.

- $X\otimes X\otimes X$ flips all three bits: $|000\rangle\leftrightarrow|111\rangle$, so the GHZ state is unchanged. Eigenvalue $+1$.
- $X\otimes Y\otimes Y$: on $|000\rangle$ gives $(1)(i)(i)|111\rangle = -|111\rangle$; on $|111\rangle$ gives $(1)(-i)(-i)|000\rangle = -|000\rangle$. Eigenvalue $-1$.
- By the same steps, $Y\otimes X\otimes Y$ and $Y\otimes Y\otimes X$ also have eigenvalue $-1$.

So whenever all three measure $X$, the product of their $\pm1$ results is always $+1$; whenever one measures $X$ and the other two $Y$, the product is always $-1$.

**Answer sheets fail.** Suppose each particle carries predetermined values $x_i,y_i = \pm1$ for its $X$ and $Y$ results. The last three predictions demand

$$
x_1y_2y_3 = -1,\qquad y_1x_2y_3 = -1,\qquad y_1y_2x_3 = -1 .
$$

Multiply these three equations together. Each $y_i$ appears exactly twice, and $y_i^2 = 1$, so the left side becomes $x_1x_2x_3$, while the right side is $(-1)^3 = -1$. So the answer sheets must have $x_1x_2x_3 = -1$. But quantum mechanics predicts, with certainty, $+1$. **A contradiction from perfect correlations alone**, with no inequality and no statistics (Greenberger, Horne and Zeilinger 1989; Mermin 1990).

The **GHZ game** based on this is won by quantum players every time, and by classical players at most $\frac34$ of the time.

## Mermin's inequality and exponential growth

Real experiments are never perfect, so the GHZ argument is turned into an inequality. Combine the four correlations:

$$
M_3 = \langle XXX\rangle - \langle XYY\rangle - \langle YXY\rangle - \langle YYX\rangle .
$$

**Local bound 2.** For answer sheets, $M_3 = x_1x_2x_3 - x_1y_2y_3 - y_1x_2y_3 - y_1y_2x_3$. The GHZ argument shows these four products can't all have the "quantum" signs; checking the possibilities, the sum is at most 2 in size.

**Quantum value 4.** On the GHZ state the four terms are $+1, -(-1), -(-1), -(-1)$, so $M_3 = 4$, twice the local bound.

For $n$ parties, Mermin's inequality generalises, and the ratio of quantum to local values grows like $2^{(n-1)/2}$: **exponentially** in the number of particles. Nonlocality does not fade in large systems prepared in GHZ states; it grows.

## Genuine multipartite nonlocality

A three-party table can be nonlocal for a cheap reason: Alice and Bob share a nonlocal pair while Charlie is completely independent. Is the nonlocality **genuinely** three-way?

**Svetlichny's inequality** (1987) rules out all such hybrid models, in which any two parties may share arbitrary (even signalling) correlations but the third is local. GHZ states violate it, proving genuinely tripartite nonlocality.

The **W state** $\frac1{\sqrt3}\big(|001\rangle + |010\rangle + |100\rangle\big)$ is entangled in a different way from GHZ: if one qubit is lost, GHZ leaves an unentangled pair, while W leaves an entangled one. W states also show genuine multipartite nonlocality, of a kind that is more robust to losing particles.

<div class="takeaways">
<h6>Key takeaways</h6>

1. On $|\Phi^+\rangle$, Alice's outcome $|\xi_i\rangle$ steers Bob to $|\xi_i^*\rangle$.
2. Steering test: Bob trusts only his side; the assemblage must not have a local-hidden-state model.
3. Nonlocal ⊂ steerable ⊂ entangled; for the isotropic state the thresholds are 1/√2, 1/2 and 1/3.
4. GHZ: three perfect correlations force x₁x₂x₃ = −1 for answer sheets; quantum mechanics says +1 with certainty.
5. Mermin: local 2, quantum 4 for three qubits; the ratio grows as $2^{(n-1)/2}$.
6. Svetlichny's inequality tests genuinely multipartite nonlocality; GHZ and W states pass it.

</div>
