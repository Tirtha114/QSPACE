---
title: "Quantum Simulation"
key: "Quantum Simulation"
part: "information"
order: 11
summary: "Feynman's idea and Lloyd's theorem, Trotter–Suzuki product formulas and their errors, circuits for Pauli exponentials, fermions on qubits, energies by phase estimation, variational and analog simulators."
plain: "Simulating a quantum system on an ordinary computer costs exponentially more as the system grows. Feynman's answer was to use quantum hardware that obeys the same laws. A quantum computer can imitate the time evolution of molecules, materials or field theories by chopping time into small steps, each made of simple gates. This is widely expected to be the first truly useful application of quantum computers, from catalysts to high-temperature superconductors."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §4.7", "S. Lloyd, 'Universal quantum simulators', Science 273, 1073 (1996)", "B. Bauer, S. Bravyi, M. Motta and G. K.-L. Chan, Chem. Rev. 120, 12685 (2020)"]
labs: ["trotter_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-simulation"
---
## Why, and whether it works

**The problem.** $n$ qubits (or spins) need $2^n$ complex amplitudes. At $n\approx50$ that is $10^{15}$ numbers, beyond any classical memory; each extra particle doubles the cost.

**Feynman's idea (1982):** simulate quantum systems with quantum hardware.

**Lloyd's theorem (1996):** it works efficiently for **local** Hamiltonians,

$$
H = \sum_{k=1}^LH_k,
$$

where each piece $H_k$ acts on only a few particles. Evolving for time $t$ to accuracy $\epsilon$ needs a number of gates growing only polynomially with $n$, $t$ and $1/\epsilon$. Nearly every physical Hamiltonian is of this form: lattice models, molecules in a finite basis, lattice gauge theories.

## Product formulas: chopping time into steps

**The difficulty.** If the pieces of $H$ don't commute, $e^{-i(A + B)t}\neq e^{-iAt}e^{-iBt}$. But for **short** times the difference is small.

**Lie–Trotter formula.** Alternate short steps of each piece:

$$
e^{-i(A+B)t} = \Big(e^{-iAt/r}e^{-iBt/r}\Big)^r + O\Big(\frac{t^2}{r}\,\|[A,B]\|\Big) .
$$

The error comes from the commutator $[A, B] = AB - BA$, which measures how much the pieces fail to commute; it shrinks like $1/r$ as the number of steps $r$ grows.

**Symmetric (second-order) formula.** $e^{-iA\Delta/2}e^{-iB\Delta}e^{-iA\Delta/2}$ per step has total error $O(t^3/r^2)$: much better for the same work. Suzuki's recursion builds formulas of any even order $2k$, with error $O(t^{2k+1}/r^{2k})$. In practice errors are often far smaller than these worst-case bounds (Childs and colleagues, 2021).

The [*Trotter simulation*](/information/quantum-simulation/#lab-trotter_lab) lab Trotterises a ring of spins and shows the errors falling like $1/r^2$ and $1/r^4$.

**Gates for each factor.** A typical factor is the exponential of a **Pauli string**, e.g. $e^{-i\theta Z_1Z_2\cdots Z_m}$. Its circuit: a ladder of CNOTs that computes the parity of the qubits onto one of them, a single rotation $R_z(2\theta)$ there, then the ladder in reverse. Strings with $X$ or $Y$ are first rotated into $Z$'s with single-qubit gates ($H$ for $X$, $S^\dagger H$ for $Y$).

## Fermions and chemistry

**Fermions on qubits.** Electron operators **anticommute** (swapping two electrons gives a minus sign); qubit operators on different qubits commute. The **Jordan–Wigner** transformation fixes this with a string of $Z$'s:

$$
a_j = \Big(\prod_{k<j}Z_k\Big)\tfrac12(X_j + iY_j) .
$$

The string records the sign picked up by moving past earlier electrons. It makes operators non-local; the Bravyi–Kitaev encoding shortens the strings to about $\log n$.

**Molecules.** In a basis of $N$ spin-orbitals, the electronic Hamiltonian

$$
H = \sum_{pq}h_{pq}\,a_p^\dagger a_q + \tfrac12\sum_{pqrs}h_{pqrs}\,a_p^\dagger a_q^\dagger a_ra_s
$$

(one-electron terms: kinetic energy and attraction to nuclei; two-electron terms: repulsion; see [*The Many-Electron Problem*](/chemistry/the-many-electron-problem/)) becomes about $N^4$ Pauli strings, which factorisation tricks reduce.

**Energies by phase estimation.** Prepare a state that overlaps well with the ground state (Hartree–Fock, or by slow adiabatic evolution), run phase estimation on $e^{-iHt}$, and read off the energy. The ground state is found with probability equal to the overlap squared. Modern methods (linear combinations of unitaries, **qubitisation**, quantum signal processing) achieve nearly optimal cost. Estimates for simulating the iron–molybdenum cofactor of nitrogenase, nature's nitrogen-fixing catalyst, fell from about $10^{15}$ $T$ gates (2017) to about $10^{10}$ (2021), with a few million physical qubits.

## Near-term and analog approaches

**Variational quantum eigensolver (VQE).** A short circuit with adjustable angles $\boldsymbol\theta$ prepares $|\psi(\boldsymbol\theta)\rangle$; the quantum device estimates the energy $\langle H\rangle$ by measuring Pauli terms many times; a classical optimiser adjusts $\boldsymbol\theta$ to lower it (the variational principle, [*The Variational Principle*](/mechanics/the-variational-principle/)). It tolerates noisy shallow circuits, but needs very many measurements, and large circuits suffer **barren plateaus** where gradients vanish. The **quantum approximate optimisation algorithm** (QAOA) applies the same idea to combinatorial problems.

**Analog simulators** build the target Hamiltonian directly instead of using gates:
- ultracold atoms in optical lattices (Hubbard models, many-body localisation);
- trapped ions (long-range spin models, confinement);
- Rydberg atom arrays (quantum spin liquids, many-body scars);
- superconducting circuits.

They have explored dynamics beyond classical simulation in specific regimes, though checking their answers is itself a challenge.

**Targets:** catalysts and enzymes, battery and solar-cell materials, high-temperature superconductivity in the Hubbard model, real-time dynamics of gauge theories (string breaking in the Schwinger model), nuclear physics and quantum chaos.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Local Hamiltonians can be simulated efficiently on a quantum computer (Lloyd 1996).
2. Trotter error $O(t^2/r)$ at first order, $O(t^3/r^2)$ symmetric; Suzuki formulas go higher.
3. A Pauli exponential is a CNOT ladder around one Rz; Jordan–Wigner maps fermions to qubits.
4. Phase estimation finds energies; qubitisation is near-optimal; FeMoco needs about $10^{10}$ T gates.
5. VQE and QAOA for noisy devices; analog simulators with atoms and ions.

</div>
