---
title: "Quantum Magnetism"
key: "Quantum Magnetism"
part: "magnetism"
order: 10
summary: "Spins as quantum objects: the two-spin dimer and magnon condensation, the Heisenberg chain and spinons, the Haldane gap and AKLT state, quantum phase transitions in the transverse-field Ising chain, the square-lattice antiferromagnet, and quantum spin liquids including Kitaev's model."
plain: "Small spins, especially spin one-half, cannot be treated as little arrows. Their quantum fluctuations can melt magnetic order even at absolute zero. A chain of spin-half moments has excitations that carry spin but no charge, and that come in halves of a normal spin flip. Chains of spin-one moments develop an energy gap. In some two-dimensional magnets the spins never order at all and form a highly entangled liquid with exotic emergent particles."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 6", "A. Auerbach, *Interacting Electrons and Quantum Magnetism* (Springer, 1994)", "L. Savary and L. Balents, 'Quantum spin liquids: a review', Rep. Prog. Phys. 80, 016502 (2017)", "S. Sachdev, *Quantum Phase Transitions*, 2nd ed. (Cambridge, 2011)"]
labs: ["magnetism_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-magnetism"
---
## Two spins: singlet and triplet

Two spin-½ moments coupled antiferromagnetically: $H = J\,\mathbf S_1\cdot\mathbf S_2$ with $J > 0$. Using

$$
\mathbf S_1\cdot\mathbf S_2 = \tfrac12\big[S(S+1) - \tfrac32\big],
$$

the total-spin-0 **singlet** sits at $-\frac34J$ and the three total-spin-1 **triplet** states at $+\frac14J$. The singlet, $\frac1{\sqrt2}(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle)$, is **maximally entangled**: the ground states of quantum magnets are full of entanglement.

**In a field** the triplet splits by Zeeman energy, and one triplet state crosses below the singlet at $g\mu_BB = J$, where the magnetisation jumps from 0 to 1. The [*Two coupled spins*](/magnetism/exchange-interactions/#lab-magnetism_lab) lab shows this level crossing.

**Magnon condensation.** Crystals made of weakly coupled spin pairs (TlCuCl$_3$, BaCuSi$_2$O$_6$) have a **spin gap**. At the critical field the triplets, which behave as bosons, condense: a **Bose–Einstein condensation of magnons**, with the critical exponents of a dilute Bose gas.

## The spin-½ Heisenberg chain

$H = J\sum_i\mathbf S_i\cdot\mathbf S_{i+1}$ with $J > 0$ (antiferromagnetic), spin ½.

**Bethe's exact solution (1931).** The ground-state energy is

$$
\frac{E_0}N = J\Big(\frac14 - \ln2\Big)\approx-0.443J,
$$

well below the classical alternating ("Néel") value $-0.25J$: quantum fluctuations help. There is **no long-range order**: spin correlations decay slowly, as $(-1)^r/r$.

**Spinons.** The elementary excitations aren't magnons (spin-1 waves) but **spinons**: spin-½ objects, like domain walls in the alternating pattern, always created in pairs, with energy

$$
\epsilon(k) = \frac{\pi J}2|\sin k|
$$

(des Cloizeaux and Pearson). A neutron flipping one spin creates **two** spinons, so it sees a continuum rather than a sharp line: beautifully observed in KCuF$_3$. This is **fractionalisation** in its simplest form: an electron's spin flip splits into two halves. In electron systems it becomes spin–charge separation (a Luttinger liquid).

**Lieb–Schultz–Mattis theorem:** a half-integer-spin chain with translation and spin-rotation symmetry cannot have a unique ground state with an energy gap.

## Haldane's gap and the AKLT state

**Haldane's conjecture (1983).** Integer-spin chains are different: the spin-1 Heisenberg chain has an energy **gap**, $\Delta\approx0.41J$, and spin correlations that decay exponentially. Confirmed in nickel compounds (NENP, CsNiCl$_3$); Nobel 2016.

**The AKLT state** makes it vivid. The model

$$
H = \sum_i\Big[\mathbf S_i\cdot\mathbf S_{i+1} + \tfrac13(\mathbf S_i\cdot\mathbf S_{i+1})^2\Big]
$$

has an exactly known ground state:
1. split each spin 1 into two spin ½'s;
2. pair neighbouring halves into singlets (bonds between sites);
3. recombine each site's two halves back into spin 1.

On an open chain the two end sites each keep one unpaired spin ½: **edge states**. They are the hallmark of a **symmetry-protected topological phase**, the magnetic cousin of a topological insulator ([*Topological Materials*](/materials/topological-materials/)). The AKLT state is also a simple "matrix-product state" and a resource for measurement-based quantum computing.

## Quantum phase transitions: the transverse-field Ising chain


$$
H = -J\sum_i\sigma^z_i\sigma^z_{i+1} - h\sum_i\sigma^x_i .
$$

($\sigma$'s are Pauli matrices.) The first term wants neighbouring spins aligned along $z$; the second, a sideways field, wants every spin along $x$.

- $h\ll J$: ferromagnetic along $z$ (two degenerate ground states).
- $h\gg J$: every spin points along $x$.

**Exact solution.** The Jordan–Wigner transformation ([*Quantum Simulation*](/information/quantum-simulation/)) maps the chain to free fermions with energies

$$
\epsilon_k = 2\sqrt{J^2 + h^2 - 2Jh\cos k} .
$$

The smallest one, at $k = 0$, is the gap $2|J - h|$. It **closes at $h = J$**: a **quantum critical point**, a phase transition at absolute zero driven by quantum fluctuations rather than heat. It belongs to the same universality class as the 2D classical Ising model, and above it a fan of "quantum critical" behaviour extends to finite temperature.

**In the lab:** CoNb$_2$O$_6$, where the hidden $E_8$ symmetry predicted by Zamolodchikov was observed (2010), and Rydberg-atom and trapped-ion simulators. The [*Trotter simulation*](/information/quantum-simulation/#lab-trotter_lab) lab evolves a ring of exactly these spins.

## Two dimensions and quantum spin liquids

**The square lattice.** The spin-½ Heisenberg antiferromagnet on a square lattice (the parent cuprates) **does** order at zero temperature, but quantum fluctuations shrink the moment to about 0.307 (about 60% of the classical ½). By Mermin–Wagner it can't order at any temperature above zero in strictly 2D; weak coupling between layers gives La$_2$CuO$_4$ a Néel temperature near 300 K. On frustrated lattices, fluctuations may win entirely.

**Quantum spin liquids.** Anderson (1973, 1987) proposed the **resonating valence bond** state: a quantum superposition of very many ways of pairing spins into singlets. It has no magnetic order, long-range entanglement and spinon excitations; doped with holes, it might superconduct. Candidate materials include the kagome compound herbertsmithite ZnCu$_3$(OH)$_6$Cl$_2$ and triangular organic salts.

**Kitaev's honeycomb model (2006)** is exactly solvable:

$$
H = -\sum_\gamma K_\gamma\sum_{\langle ij\rangle_\gamma}S_i^\gamma S_j^\gamma,
$$

where each of the three bond directions $\gamma$ of the honeycomb couples a different spin component ($x$, $y$ or $z$). The spins **fractionalise** into Majorana fermions hopping in a frozen $\mathbb Z_2$ gauge field. In a magnetic field it becomes a non-abelian topological phase with Majorana edge modes and a half-quantised thermal Hall conductance. α-RuCl$_3$ is the leading (and debated) candidate. Spin liquids, with topological order, fractional excitations and emergent gauge fields, connect magnetism to topological quantum computation.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Dimer: singlet at −3J/4, triplet at +J/4; magnon Bose–Einstein condensation at the critical field.
2. Spin-½ chain: Bethe ansatz, $E_0/N=J(\frac14-\ln2)$, no order, spinon continuum $\frac{\pi J}2|\sin k|$.
3. Spin-1 chain: Haldane gap ≈ 0.41J; AKLT state with spin-½ edge states (a symmetry-protected topological phase).
4. Transverse-field Ising chain: gap $2|J-h|$ closes at the quantum critical point $h=J$.
5. The square-lattice antiferromagnet orders with a reduced moment; RVB and Kitaev spin liquids host fractional, Majorana excitations.

</div>
