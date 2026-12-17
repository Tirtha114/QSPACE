---
title: "Atoms and Solids"
key: "Atoms and Solids"
part: "mechanics"
order: 11
summary: "Helium and the exchange energy, the shell model of the periodic table and Hund's rules, and how a periodic lattice splits energies into bands that decide between metals and insulators."
plain: "With more than one electron the Schrödinger equation can no longer be solved exactly, but the Pauli principle does much of the organising. It builds the periodic table shell by shell. Combined with the repeating pattern of a crystal, it splits the allowed energies into bands with gaps between them, and whether the highest band is full or half full decides whether a solid conducts electricity."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 5", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), §10.3, §13.4", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics*, ch. 2, 8–9"]
labs: ["periodic_table_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=atoms-and-solids"
---
## Helium: the first many-electron atom

With the nucleus (charge $Z = 2$) held fixed:

$$
\hat H = \sum_{i=1,2}\Big(-\frac{\hbar^2}{2m}\nabla_i^2 - \frac{2e^2}{4\pi\epsilon_0r_i}\Big) + \frac{e^2}{4\pi\epsilon_0|\mathbf r_1 - \mathbf r_2|} .
$$

The last term, the repulsion between the two electrons, is what makes it unsolvable exactly.

**Step 1: ignore the repulsion.** Each electron is then in a hydrogen-like $1s$ state with $Z = 2$, energy $-Z^2\times13.6 = -54.4$ eV, so the total is $-108.8$ eV. Experiment says $-79.0$ eV: the repulsion is not a small correction.

**Step 2: add the repulsion on average** (first-order perturbation theory, chapter [*Time-Independent Perturbation Theory*](/mechanics/time-independent-perturbation-theory/)): it contributes $\frac54Z\times13.6\ \text{eV} = +34$ eV, giving $-74.8$ eV.

**Step 3: let the electrons screen each other** (the variational method, chapter [*The Variational Principle*](/mechanics/the-variational-principle/)): each electron sees an effective charge $Z_{\rm eff} = \frac{27}{16}$, giving $-2Z_{\rm eff}^2\times13.6\ \text{eV} = -77.5$ eV, within 2% of experiment.

**Para- and orthohelium.** The total wavefunction must be antisymmetric (previous chapter). In excited states, a spatially symmetric wavefunction goes with the spin singlet (**parahelium**) and an antisymmetric one with the triplet (**orthohelium**). The antisymmetric spatial state keeps the electrons apart, so they repel less and **orthohelium lies lower**, by the *exchange energy*. Light emission doesn't flip spin, so the two families barely talk to each other and were once thought to be two different elements.

## The periodic table

**The shell model.** Treat each electron as moving in an average, **screened** potential: the nucleus's charge partly hidden by the other electrons. Single-electron levels are labelled $n$, $l$ as in hydrogen, but screening breaks hydrogen's $l$ degeneracy: for the same $n$, a larger $l$ keeps the electron further from the nucleus (centrifugal barrier), so it sees less charge and lies **higher**.

Fill the levels with two electrons each (spin up and down) in the order

$$
1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\ \dots
$$

(roughly increasing $n + l$; note $4s$ before $3d$). The shells close after 2, 10, 18, 36, 54, 86 electrons: the noble gases. Closed shells (He, Ne, Ar) are inert; one electron outside a closed shell (the alkali metals) is given away easily; one electron short of a closed shell (the halogens) is eagerly taken. Chemistry is largely this bookkeeping. The [*Periodic table*](/mechanics/atoms-and-solids/#lab-periodic_table_lab) lab fills the shells and shows ionisation energies following the pattern.

**Hund's rules** pick the ground state of a partly filled shell, written as a **term symbol** ${}^{2S+1}L_J$:

1. Maximise the total spin $S$ (parallel spins keep electrons apart, lowering repulsion).
2. Then maximise the total orbital angular momentum $L$.
3. Then $J = |L - S|$ if the shell is less than half full, $J = L + S$ if more than half full.

Examples: carbon, $2p^2$: $S = 1$, $L = 1$, $J = 0$, so ${}^3P_0$. Oxygen, $2p^4$: ${}^3P_2$.

## From one atom to a crystal: bands

**Two atoms.** Bring two identical atoms together. Each had a level at energy $E_0$; the electron can now hop between them, and the two levels mix into a lower **bonding** and a higher **antibonding** combination, split by an amount set by the hopping (the [*H₂⁺ bonding*](/chemistry/molecular-orbitals/#lab-lcao_lab) lab).

**$N$ atoms in a row.** Each atomic level splits into $N$ closely spaced levels: a **band**. Different atomic levels make different bands, separated by **gaps** where no states exist.

**The same thing from the other side: Bloch's theorem.** A crystal's potential repeats, $V(x + a) = V(x)$, so (chapter [*Symmetries and Conservation Laws*](/mechanics/symmetries-and-conservation-laws/)) the eigenstates are **Bloch waves**,

$$
\psi_q(x) = e^{iqx}\,u_q(x),\qquad u_q(x + a) = u_q(x),
$$

a plane wave times something with the period of the lattice. The **crystal momentum** $q$ only matters modulo $2\pi/a$, so it can be restricted to $-\pi/a < q\le\pi/a$ (the first Brillouin zone).

**A solvable example: a comb of delta functions**, $V = \alpha\sum_j\delta(x - ja)$. Matching across one delta (the jump condition from [*One-Dimensional Problems*](/mechanics/one-dimensional-problems/)) and applying Bloch's theorem gives

$$
\cos(qa) = \cos(ka) + \frac{m\alpha}{\hbar^2k}\sin(ka),\qquad E = \frac{\hbar^2k^2}{2m} .
$$

The left side is always between $-1$ and $1$. The right side wanders outside that range for some values of $k$, and those energies have **no solution**: they are the gaps. Each band holds exactly $2N$ states for $N$ cells (two spins per cell).

## Metals, insulators and semiconductors

Now count electrons into the bands.

- **Partly filled band → metal.** Empty states sit just above the highest filled ones, so a tiny electric field can shift electrons into them and a current flows. Sodium, with one valence electron per atom, half-fills its band.
- **Completely filled band with a big gap → insulator.** A full band can't carry current (every state is taken, so the total momentum can't shift), and the next band is out of reach. Diamond's gap is 5.5 eV.
- **Completely filled band with a small gap (about 1 eV) → semiconductor.** Heat or light can lift a few electrons across the gap, and adding impurities ("doping") tunes the conductivity over many orders of magnitude. Silicon's gap is 1.1 eV. This is the physics of every transistor (Part V).

The free electron gas of the previous chapter is the limit of a very weak lattice potential: the bands are then almost free-electron parabolas with small gaps opened at $q = \pm\pi/a$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Electron repulsion in helium is large: −108.8 eV without it, −74.8 eV on average, −77.5 eV with screening (experiment −79.0 eV).
2. Spin symmetry splits helium into para (singlet) and ortho (triplet, lower) families.
3. Screening orders the subshells (1s 2s 2p 3s 3p 4s 3d …) and the Pauli principle builds the periodic table; Hund's rules give ground terms.
4. A periodic lattice gives Bloch waves $e^{iqx}u_q(x)$ and splits energies into bands and gaps.
5. Partly filled band: metal; full band with a big gap: insulator; small gap: semiconductor.

</div>
