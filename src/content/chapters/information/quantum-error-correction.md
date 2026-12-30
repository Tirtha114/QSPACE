---
title: "Quantum Error Correction"
key: "Quantum Error Correction"
part: "information"
order: 15
summary: "Why correction is possible despite no-cloning, the bit-flip and phase-flip codes, Shor's nine-qubit code, the Knill–Laflamme conditions, stabiliser codes and Steane's code, the threshold theorem and the surface code."
plain: "Quantum information is fragile, and you cannot simply make backup copies. Error correction gets around this by spreading one qubit's information over several in an entangled pattern, then asking only group questions such as 'do qubits 1 and 2 agree?'. Those questions reveal which error happened without revealing, and so without destroying, the stored information. If hardware errors are rare enough, stacking such codes makes computations arbitrarily reliable."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 10", "D. Gottesman, 'Stabilizer codes and quantum error correction', PhD thesis, Caltech (1997)", "B. M. Terhal, 'Quantum error correction for quantum memories', Rev. Mod. Phys. 87, 307 (2015)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["qec_lab", "surface_code_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-error-correction"
---
## Three obstacles, and how they fall

Classical error correction is easy: keep three copies of each bit and take a majority vote. Quantum mechanically there seem to be three problems:

1. **No-cloning** forbids copies ([*Distinguishability and No-Cloning*](/information/distinguishability-and-no-cloning/)).
2. **Errors are continuous**: a qubit can be rotated by any small angle, not just flipped.
3. **Measuring collapses**: looking for errors seems to destroy the state.

**The answers.**
1. Encode into an **entangled** state rather than copies.
2. Measure only **syndromes**: questions like "do these two qubits agree?" whose answers say nothing about the stored information.
3. Correcting a few discrete errors (the Paulis $X$, $Y$, $Z$) automatically corrects **every** combination of them, because the syndrome measurement forces a continuous error to "decide" which discrete error it was. The measurement **digitises** the error.

## The three-qubit bit-flip code

**Encode** a qubit into three:

$$
\alpha|0\rangle + \beta|1\rangle\ \mapsto\ \alpha|000\rangle + \beta|111\rangle,
$$

using two CNOTs onto fresh $|0\rangle$ qubits. This is **not** cloning: three copies would be $(\alpha|0\rangle + \beta|1\rangle)^{\otimes3}$, a different state.

**Detect** by measuring two parities (with helper qubits), $Z_1Z_2$ and $Z_2Z_3$. Each is $+1$ if that pair agrees and $-1$ if not. The syndromes:

| $Z_1Z_2$ | $Z_2Z_3$ | diagnosis |
|---|---|---|
| $+1$ | $+1$ | no error |
| $-1$ | $+1$ | qubit 1 flipped |
| $-1$ | $-1$ | qubit 2 flipped |
| $+1$ | $-1$ | qubit 3 flipped |

**Correct** by applying $X$ to the culprit. Because $|000\rangle$ and $|111\rangle$ give the **same** syndrome, the measurement reveals nothing about $\alpha$ and $\beta$, which survive untouched.

**Does it help?** If each qubit flips independently with probability $p$, the code fails only when two or more flip:

$$
p_L = 3p^2(1-p) + p^3 = 3p^2 - 2p^3,
$$

smaller than $p$ whenever $p < \frac12$. At $p = 1\%$, $p_L\approx0.03\%$. The [*Repetition code*](/information/fault-tolerant-quantum-computation/#lab-qec_lab) lab simulates it.

**The phase-flip code.** A $Z$ error swaps $|+\rangle\leftrightarrow|-\rangle$, so in the $\pm$ basis it looks like a bit flip. Encode $|0\rangle\mapsto|{+}{+}{+}\rangle$, $|1\rangle\mapsto|{-}{-}{-}\rangle$ and measure $X_1X_2$ and $X_2X_3$ instead.

## Shor's nine-qubit code

**Combine the two** (Shor, 1995): use the phase-flip code on the outside and protect each of its three qubits with a bit-flip code:

$$
|0_L\rangle = \frac{(|000\rangle + |111\rangle)^{\otimes3}}{2\sqrt2},\qquad |1_L\rangle = \frac{(|000\rangle - |111\rangle)^{\otimes3}}{2\sqrt2} .
$$

- **Bit flips** are caught inside each block of three by $Z_iZ_j$ checks.
- **Phase flips** change the sign inside one block; they are caught by comparing signs of neighbouring blocks with six-qubit $X$ checks.
- $Y = iXZ$ is both at once, and is caught by both.

Any single-qubit error can be written $E = e_0\mathbb 1 + e_1X + e_2Y + e_3Z$, and the syndrome measurement projects it onto one of these terms. So **Shor's code corrects any error at all on any one qubit**: the first proof that quantum error correction is possible.

## When can errors be corrected?

**Knill–Laflamme conditions.** A code (with projector $P$ onto its codewords) can correct a set of errors $\{E_a\}$ if and only if

$$
P\,E_a^\dagger E_b\,P = c_{ab}\,P
$$

for some fixed numbers $c_{ab}$ (forming a Hermitian matrix). **Meaning:** each error either moves the code into a distinguishable, orthogonal space, or acts the same way on every codeword. Either way the environment learns nothing about **which** logical state was stored, so the information can be recovered.

**Code parameters.** A code using $n$ physical qubits to protect $k$ logical qubits, with **distance** $d$ (the fewest qubits an undetectable error must touch), is written $[[n,k,d]]$. It corrects any $\lfloor(d-1)/2\rfloor$ errors. The **quantum Singleton bound** $n - k\ge2(d-1)$ and the quantum Hamming bound show that $[[5,1,3]]$ is the smallest code that corrects any single error.

## Stabiliser codes

**The idea.** Describe a code not by its states but by the operators that leave them unchanged. Choose a set of commuting Pauli products (tensor products of $\mathbb 1, X, Y, Z$), the **stabilisers** $g_1, \dots, g_{n-k}$; the code space is every state with $g_i|\psi\rangle = +|\psi\rangle$ for all $i$.

- **Detecting errors:** a Pauli error $E$ that **anticommutes** with some $g_i$ flips that stabiliser's value to $-1$. The pattern of flipped values is the syndrome.
- **Logical operators** commute with every stabiliser but aren't themselves stabilisers: they act on the encoded information.

**Examples.**
- Bit-flip code: stabilisers $Z_1Z_2$ and $Z_2Z_3$; logical $\bar X = X_1X_2X_3$, $\bar Z = Z_1$.
- **Five-qubit code** $[[5,1,3]]$: the four cyclic shifts of $XZZXI$.
- **Steane code** $[[7,1,3]]$: built from the classical $[7,4,3]$ Hamming code, with stabilisers $IIIXXXX$, $IXXIIXX$, $XIXIXIX$ and the same three with $Z$'s. Its logical $H$, $S$ and CNOT are **transversal**: applied qubit by qubit, so they don't spread errors within a block ([*Fault-Tolerant Quantum Computation*](/information/fault-tolerant-quantum-computation/)).

Stabiliser codes, Clifford circuits and Pauli measurements can all be simulated efficiently on a classical computer (the Gottesman–Knill theorem), which makes them easy to design and analyse.

## The threshold and the surface code

**Correction uses noisy gates too.** Circuits must be arranged so that one faulty component causes at most one error per code block: transversal gates, carefully verified helper qubits, and repeated syndrome measurements.

**Threshold theorem** (Aharonov and Ben-Or; Knill, Laflamme and Zurek; Kitaev, 1996–97). If the physical error rate $p$ is below a **threshold** $p_{\rm th}$, nesting the code inside itself $\ell$ times gives a logical error rate

$$
p_L\sim p_{\rm th}\Big(\frac{p}{p_{\rm th}}\Big)^{2^\ell},
$$

which falls **doubly exponentially** with $\ell$, at only polylogarithmic cost. Arbitrarily long quantum computations are possible in principle.

**The surface code** (Kitaev; Dennis, Kitaev, Landahl and Preskill) puts qubits on a flat grid where every check involves only four nearest neighbours: $X$-type and $Z$-type "plaquettes". Distance $d$ needs about $2d^2$ qubits; the threshold is about 1% for realistic noise; and the logical error rate behaves like

$$
p_L\approx0.1\Big(\frac{p}{p_{\rm th}}\Big)^{(d+1)/2} .
$$

**Below threshold in practice.** In 2023–24 Google showed logical error rates **falling** as the surface-code distance grew from 3 to 5 to 7: the first clear demonstration of operation below threshold. Trapped-ion and neutral-atom groups have demonstrated logical qubits built from dozens of physical qubits with transversal gates. The one gate the surface code can't do cheaply, $T$, is supplied by **magic-state distillation** ([*Fault-Tolerant Quantum Computation*](/information/fault-tolerant-quantum-computation/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Encode in entanglement, measure parities, digitise errors: no-cloning is circumvented, not violated.
2. Bit-flip code: syndromes $Z_1Z_2, Z_2Z_3$; logical error $3p^2-2p^3<p$ for $p<\frac12$.
3. Shor's 9-qubit code corrects any single-qubit error; [[5,1,3]] is the smallest such code.
4. Knill–Laflamme: $PE_a^\dagger E_bP=c_{ab}P$; stabilisers describe codes by the Paulis that fix them.
5. Below threshold, logical errors fall exponentially with distance; the surface code's threshold is about 1%.

</div>
