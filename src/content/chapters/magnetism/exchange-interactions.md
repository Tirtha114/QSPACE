---
title: "Exchange Interactions"
key: "Exchange Interactions"
part: "magnetism"
order: 3
summary: "How Coulomb repulsion and the Pauli principle couple spins: the singlet–triplet splitting, the Heisenberg model, direct exchange, superexchange and the Goodenough–Kanamori rules, double exchange, RKKY, and the Dzyaloshinskii–Moriya interaction."
plain: "The force that lines up the spins in a magnet is not magnetic at all. It comes from electric repulsion between electrons combined with the rule that two electrons with parallel spins must avoid each other. Depending on how atoms share their electrons, this effective coupling can favour parallel or antiparallel spins, can pass through intervening oxygen atoms, or can ripple through a sea of conduction electrons. Its strength, up to a thousand kelvin, explains why magnets survive heating."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 5", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 32", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 12"]
labs: ["magnetism_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=exchange-interactions"
---
## Exchange from two electrons

**Two electrons, one on each of two atoms.** Their total wavefunction must be antisymmetric ([*Identical Particles*](/mechanics/identical-particles/)), so:
- a **symmetric** spatial wavefunction goes with the antisymmetric spin **singlet** (total spin 0);
- an **antisymmetric** spatial wavefunction goes with the symmetric spin **triplet** (total spin 1).

The two spatial wavefunctions keep the electrons at different average distances, so their Coulomb repulsion differs. That energy difference, which depends on spin even though the Coulomb force doesn't, is **exchange**.

**Heitler–London for H₂.** The singlet–triplet splitting is

$$
E_S - E_T = 2\,\frac{J_{\rm ex} - K\ell^2}{1 - \ell^4},
$$

with $\ell$ the overlap of the two atomic orbitals, $K$ the ordinary Coulomb integral and $J_{\rm ex}$ the **exchange integral**. For H₂ the singlet wins, which is the chemical bond ([*Chemical Bonding*](/chemistry/chemical-bonding/)).

**An effective spin Hamiltonian.** Since $\mathbf S_1\cdot\mathbf S_2 = \frac12S_{\rm tot}^2 - \frac34$ equals $-\frac34$ for the singlet and $+\frac14$ for the triplet, all the low-energy physics is captured by

$$
H = -J\,\mathbf S_1\cdot\mathbf S_2,\qquad J = E_S - E_T .
$$

$J > 0$ favours **parallel** spins (ferromagnetic), $J < 0$ **antiparallel** (antiferromagnetic). (Books differ by factors of 2; Coey writes $-2J\mathbf S_1\cdot\mathbf S_2$.) The [*Two coupled spins*](/magnetism/exchange-interactions/#lab-magnetism_lab) lab diagonalises exactly this problem in a field.

## The Heisenberg model

For a lattice of fixed spins, add up the pairs:

$$
H = -\sum_{i<j}J_{ij}\,\mathbf S_i\cdot\mathbf S_j - g\mu_B\mathbf B\cdot\sum_i\mathbf S_i,
$$

the workhorse of magnetism. Variants keep only some spin components: the **Ising** model ($S_i^zS_j^z$ only), the **XY** model, the **XXZ** chain.

Because the Heisenberg interaction doesn't care which way the spins point overall (only their relative angles), an ordered state breaks a **continuous** symmetry. Consequences: gapless spin waves ([*Spin Waves and Magnetic Resonance*](/magnetism/spin-waves-and-magnetic-resonance/)), and, by the **Mermin–Wagner theorem**, no order at any non-zero temperature in one or two dimensions.

**Direct exchange** between overlapping orbitals on neighbouring atoms is often antiferromagnetic when the overlap is large. The Bethe–Slater curve organises the 3d metals: Cr and Mn (small spacing compared with the d-shell size) are antiferromagnetic, Fe, Co and Ni ferromagnetic. In metals, though, band effects matter more ([*Ferromagnetism*](/magnetism/ferromagnetism/)).

## Superexchange: coupling through oxygen

**The puzzle.** In insulating oxides like MnO and NiO the magnetic ions are separated by oxygen, too far apart to overlap, yet NiO orders antiferromagnetically up to 525 K.

**The answer (Kramers 1934, Anderson 1950):** a **virtual hop**. Take one orbital per site, one electron each (half filling), hopping $t$ between neighbours, and a large cost $U\gg t$ to put two electrons on one site (the Hubbard model, [*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)). An electron can't actually move, but it can hop over and back. That lowers the energy by about $t^2/U$ per hop, by second-order perturbation theory, but **only** if the neighbour's spin is antiparallel: the Pauli principle forbids hopping onto a site already holding the same spin. The result:

$$
H_{\rm eff} = J\sum_{\langle ij\rangle}\Big(\mathbf S_i\cdot\mathbf S_j - \frac14\Big),\qquad J = \frac{4t^2}{U} > 0,
$$

antiferromagnetic (in this sign convention, positive $J$ means antiparallel). Through oxygen, $t$ becomes an effective metal–oxygen–metal hopping.

**Goodenough–Kanamori rules** summarise the geometry:
- a **180°** metal–oxygen–metal bond between half-filled orbitals: **strongly antiferromagnetic**;
- a **90°** bond, or overlap between a half-filled and an empty orbital: **weakly ferromagnetic**.

The undoped cuprates are the most famous superexchange antiferromagnets, with $J\approx130$ meV (about 1500 K). The [*Hubbard dimer*](/materials/strongly-correlated-systems/#lab-hubbard_lab) lab shows $J = 4t^2/U$ emerging from two sites.

## Double exchange

In mixed-valence manganites like La$_{1-x}$Sr$_x$MnO$_3$, an extra electron hops between Mn³⁺ and Mn⁴⁺ ions. Hund's rule couples it strongly to each ion's core spin, so it can only hop easily if the two core spins point the same way. If they are at angle $\theta$, the effective hopping is

$$
t_{\rm eff} = t\cos\frac\theta2 .
$$

Kinetic energy is lowest when $\theta = 0$, so **moving electrons favour ferromagnetism**, and conduction and magnetism appear together (Zener 1951; Anderson and Hasegawa).

**Colossal magnetoresistance.** Near the Curie temperature the spins are disordered and electrons move poorly; a magnetic field aligns the spins and the resistance can drop by orders of magnitude, enhanced by coupling to lattice distortions (Jahn–Teller polarons). Magnetite Fe$_3$O$_4$ conducts by a similar mechanism.

## RKKY: coupling through conduction electrons

A magnetic moment sitting in a metal polarises the conduction electrons around it. That polarisation ripples outward, like the Friedel oscillations of charge around an impurity ([*Electron Interactions and Screening*](/solid/electron-interactions-and-screening/)), and a second moment feels it. For a free electron gas the **Ruderman–Kittel–Kasuya–Yosida** coupling is

$$
J(r)\propto\frac{\sin(2k_Fr) - 2k_Fr\cos(2k_Fr)}{(2k_Fr)^4}\ \sim\ \frac{\cos(2k_Fr)}{r^3} :
$$

**long-ranged** and **alternating in sign** with distance, with wavelength set by the Fermi wavevector $k_F$.

It couples the 4f moments of rare-earth metals (producing spirals and other complex orders), magnetic impurities in noble metals (producing spin glasses), and ferromagnetic layers across a non-magnetic spacer: their coupling oscillates between parallel and antiparallel as the spacer thickens (Parkin, 1990), the basis of the "synthetic antiferromagnets" in read heads.

## Twisting interactions: Dzyaloshinskii–Moriya

With spin–orbit coupling, and **no** inversion centre between two ions, Moriya showed an extra term:

$$
H_{DM} = \mathbf D_{ij}\cdot(\mathbf S_i\times\mathbf S_j) .
$$

The cross product is largest when the spins are **perpendicular**, and its sign picks a handedness. So the **Dzyaloshinskii–Moriya** interaction twists spins:
- it cants antiferromagnets slightly, giving **weak ferromagnets** (α-Fe$_2$O$_3$);
- it winds magnetisation into long helices in crystals without inversion symmetry (MnSi);
- it stabilises **magnetic skyrmions**, topological whirls of magnetisation seen in 2009 ([*Spintronics and Magnetic Recording*](/magnetism/spintronics-and-magnetic-recording/)).

**Kitaev interactions**, $K\,S_i^\gamma S_j^\gamma$ where the spin component $\gamma$ depends on the bond's direction, arise in heavy-element magnets like α-RuCl$_3$ ([*Quantum Magnetism*](/magnetism/quantum-magnetism/)).

**Typical energy scales:** exchange 1–1000 K; crystal-field anisotropy 0.1–100 K per ion; dipolar 0.1–1 K; DM a few per cent of exchange.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Exchange = Coulomb repulsion + Pauli principle; the singlet–triplet splitting maps onto $-J\mathbf S_1\cdot\mathbf S_2$.
2. Heisenberg model with Ising and XY limits; Mermin–Wagner forbids continuous order at T > 0 in 1D and 2D.
3. Superexchange $J=4t^2/U$ (antiferromagnetic); Goodenough–Kanamori: 180° bonds AFM, 90° weakly FM.
4. Double exchange $t\cos(\theta/2)$ links conduction and ferromagnetism (colossal magnetoresistance).
5. RKKY oscillates as $\cos(2k_Fr)/r^3$; DM $\mathbf D\cdot(\mathbf S_i\times\mathbf S_j)$ gives canting and skyrmions.

</div>
