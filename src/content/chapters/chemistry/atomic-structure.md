---
title: "Atomic Structure"
key: "Atomic Structure"
part: "chemistry"
order: 1
summary: "Many-electron atoms in the central-field approximation: atomic units, screening and orbital ordering, the periodic table and its trends, term symbols and LS versus jj coupling, the Zeeman effect, X-ray spectra and Moseley's law, relativistic chemistry, and the Thomas–Fermi atom."
plain: "Hydrogen can be solved exactly; every other atom cannot, because its electrons repel each other. The workable picture is that each electron moves in the average field of the nucleus and the other electrons, which screen part of the nuclear charge. That simple picture explains the shape of the periodic table, why atoms get smaller across a row, and why gold is yellow and mercury is a liquid: near heavy nuclei electrons move fast enough for relativity to matter."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 10", "P. Atkins and R. Friedman, *Molecular Quantum Mechanics*, 5th ed. (Oxford, 2011), ch. 7", "G. W. F. Drake (ed.), *Springer Handbook of Atomic, Molecular, and Optical Physics* (2006)"]
labs: ["hydrogen_lab", "kohn_sham_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=atomic-structure"
---
## Atomic units

Chemistry uses units in which the constants that appear everywhere are set to 1: $\hbar = m_e = e = 4\pi\epsilon_0 = 1$. Then:
- energies are measured in **hartrees**: 1 hartree = 27.211 eV, twice hydrogen's ionisation energy;
- lengths in **bohrs**: 1 bohr = 0.529 Å, the radius of hydrogen's ground state.

Hydrogen's levels become simply $E_n = -\frac{1}{2n^2}$ hartree, and for a single electron around charge $Z$, $E_n = -\frac{Z^2}{2n^2}$.

## The central-field approximation

**The Hamiltonian** of an atom with $Z$ electrons, in atomic units:

$$
H = \sum_i\Big(-\frac12\nabla_i^2 - \frac{Z}{r_i}\Big) + \sum_{i<j}\frac{1}{r_{ij}} .
$$

Each electron has kinetic energy and attraction to the nucleus (first sum); every pair repels (second sum, $r_{ij}$ the distance between electrons $i$ and $j$). That last term couples all the electrons together, which is why no atom beyond hydrogen is exactly solvable.

**The approximation.** Replace the repulsion by a **spherically averaged** potential $V(r)$ that each electron feels from all the others. Each electron then moves independently in a central field, so its orbitals separate just as in hydrogen ([*Three Dimensional problems and Angular Momentum*](/mechanics/three-dimensional-problems-and-angular-momentum/)): $R_{nl}(r)Y_{lm}$, labelled by $n, l, m_l, m_s$.

**What changes from hydrogen.** In hydrogen, energy depends only on $n$. Here it also depends on $l$: an $s$ electron has a wavefunction that reaches in close to the nucleus ("penetrates" the inner shells), where it sees more of the nuclear charge, so it's more tightly bound than a $p$ or $d$ electron with the same $n$. **Energies rise with $l$.**

The **Hartree** (1928) and **Hartree–Fock** (1930) methods compute $V$ self-consistently from the orbitals themselves ([*Hartree–Fock Theory*](/chemistry/hartree-fock-theory/)).

## Screening

An outer electron sees the nuclear charge partly cancelled by the electrons inside it: an **effective charge** $Z_{\rm eff} = Z - \sigma$.

**Slater's rules** estimate the screening $\sigma$ for an $s$ or $p$ electron: 0.35 for each other electron in the same shell, 0.85 for each electron one shell below, 1.00 for each electron deeper.

*Example: sodium's 3s electron.* Below it are 8 electrons in shell 2 and 2 in shell 1: $\sigma = 8\times0.85 + 2\times1.00 = 8.8$, so $Z_{\rm eff} = 11 - 8.8 = 2.2$.

**Quantum defects.** Far outside, the valence electron sees a net charge of 1 (nucleus minus 10 core electrons), but it spends some time inside the core where it's held more tightly. Spectroscopists capture this with an effective quantum number $n^* = n - \delta_l$: $E = -\frac{1}{2n^{*2}}$ hartree. For sodium 3s, $\delta_s = 1.37$, so $n^* = 1.63$ and $E = -13.6\ \text{eV}/1.63^2 = -5.1$ eV, matching the measured ionisation energy of 5.14 eV.

## Shells and the periodic table

**Building up (Aufbau).** Fill orbitals in order of energy, two electrons each (Pauli): roughly by $n + l$, then by $n$:

1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, …

(4s before 3d, because $n + l = 4$ for 4s and 5 for 3d.) Rows have 2, 8, 8, 18, 18, 32, 32 elements. Exceptions (chromium 3d$^5$4s$^1$, copper 3d$^{10}$4s$^1$) reflect the stability of half-filled and filled d shells; in ions the 3d drops below 4s. The [*Periodic table*](/mechanics/atoms-and-solids/#lab-periodic_table_lab) lab builds every configuration and its Hund ground term.

**Trends.**
- **Across a row** $Z_{\rm eff}$ rises: atoms shrink, and first ionisation energies rise (Li 5.4 eV to Ne 21.6 eV), with small dips at B (a p electron, less penetrating) and O (the first paired p electron).
- **Down a group** atoms grow and ionisation energies fall.
- The **lanthanide contraction**: 4f electrons screen poorly, so the 5d metals are almost the same size as the 4d metals (Hf ≈ Zr).
- Electron affinities peak for the halogens.

These trends underlie electronegativity, main-group chemistry and the magnetism of the d and f series.

## Terms, coupling and fine structure

**One configuration, several energies.** A configuration such as $p^2$ contains several states with different arrangements of spins and orbits, split by electron repulsion.

**LS (Russell–Saunders) coupling**, good for light atoms: add the orbital angular momenta to a total $L$ and the spins to a total $S$, giving **terms** written $^{2S+1}L_J$ (with $L = 0, 1, 2, \dots$ written S, P, D, …). For $p^2$ the allowed terms are $^3P$, $^1D$ and $^1S$. **Hund's rules** order them: highest $S$ lowest, then highest $L$ ([*Diamagnetism and Paramagnetism*](/magnetism/diamagnetism-and-paramagnetism/)).

**Spin–orbit coupling** $\zeta(r)\,\mathbf l\cdot\mathbf s$ then splits each term into levels of different $J$, with spacings obeying the **Landé interval rule** $E_J - E_{J-1}\propto J$. It grows steeply with nuclear charge ($\zeta\propto Z^4/n^3$ for hydrogen-like ions). In **heavy** atoms it beats the electrostatic splittings and **jj coupling** takes over: each electron's $j = l\pm\frac12$ forms first.

**Zeeman effect.** In a weak field each level splits by $g_J\mu_BBm_J$, with a different $g_J$ for each term (the "anomalous" Zeeman effect); in a field stronger than the fine structure, $L$ and $S$ uncouple (the **Paschen–Back** regime). The [*Zeeman and Aharonov–Bohm*](/mechanics/charged-particles-and-spin-in-fields/#lab-zeeman_ab_lab) lab shows both.

**Selection rules** for electric-dipole transitions: $\Delta l = \pm1$, $\Delta S = 0$, $\Delta J = 0, \pm1$ (but not $0\to0$).

## Inner shells and X-rays

**Moseley's law.** Knock out a 1s electron; a 2p electron drops into the hole and emits a $K_\alpha$ X-ray. The 2p electron sees the nucleus screened by the one remaining 1s electron, so treat it as hydrogen-like with charge $Z - 1$:

$$
h\nu = (Z - 1)^2\times13.6\ \text{eV}\times\Big(1 - \frac14\Big) .
$$

*Check with copper* ($Z = 29$): $28^2\times13.6\times0.75 = 8.0$ keV; measured 8.05 keV. ✓ Moseley (1913) used $\sqrt\nu\propto Z - 1$ to order the periodic table by atomic number, finding the gaps where undiscovered elements belonged.

**Other inner-shell processes.** Holes can also decay by ejecting a second electron (**Auger** emission). Core-level energies shift by a few eV with chemical environment, the basis of X-ray photoelectron spectroscopy (XPS). Near-edge absorption and X-ray magnetic circular dichroism probe valence and magnetism element by element.

## Relativistic chemistry

**Fast inner electrons.** A 1s electron around charge $Z$ moves at about $Z/137$ of light speed (in atomic units the speed is $Z$ and $c = 137$). For gold, $79/137 = 0.58$: relativistic. Its mass grows by $\gamma = 1/\sqrt{1 - 0.58^2}\approx1.22$, and since the orbital radius $\propto1/m$, the 1s orbital shrinks by about 18%.

**Knock-on effects.** $s$ and $p_{1/2}$ orbitals (which reach the nucleus) contract and are stabilised; the outer $d$ and $f$ orbitals, better screened, expand and rise in energy. Consequences:
- **Gold is yellow**: its 5d–6s gap shrinks enough to absorb blue light (silver, with smaller effects, is white).
- **Mercury is liquid**: its tightly held 6s² pair barely bonds.
- The **inert-pair effect** of Tl, Pb, Bi.
- Most of a **lead–acid battery's** voltage is relativistic.

Computations use the Dirac equation ([*The Dirac Equation*](/mechanics/the-dirac-equation/)), scalar-relativistic approximations or relativistic effective core potentials.

## The Thomas–Fermi atom

**A crude but powerful idea.** Treat the electrons at each point as a uniform free-electron gas of the local density $n(\mathbf r)$ ([*Free Electrons in Metals*](/solid/free-electrons-in-metals/)). Its kinetic energy per volume is $\frac{3}{10}(3\pi^2)^{2/3}n^{5/3}$; add the electrostatic energies and minimise. The result, the **Thomas–Fermi** atom, is self-similar: every atom is the same shape scaled by $Z^{-1/3}$, with total energy

$$
E_{TF} = -0.7687\,Z^{7/3}\ \text{hartree},
$$

exact as $Z\to\infty$ (Lieb and Simon), with corrections $+\frac12Z^2$ (Scott) and $\propto Z^{5/3}$ (Dirac, Schwinger).

It has no shells and can't bind molecules (Teller's theorem), but it is the ancestor of **density functional theory** ([*Density Functional Theory*](/chemistry/density-functional-theory/)). The [*Hydrogen orbitals*](/mechanics/three-dimensional-problems-and-angular-momentum/#lab-hydrogen_lab) lab shows the one-electron functions on which the central-field picture is built.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Central-field approximation: orbitals nlm, with energies rising with l because of penetration and screening.
2. $Z_{\rm eff}=Z-\sigma$ (Slater's rules); Aufbau and Pauli build the periodic table and its trends.
3. LS coupling terms $^{2S+1}L_J$ with Hund's rules for light atoms; jj coupling for heavy ones; $\zeta\propto Z^4$.
4. Moseley: $h\nu=\frac34(Z-1)^2\times13.6$ eV (8.0 keV for Cu); core-level spectroscopies probe chemistry element by element.
5. Relativity colours gold and liquefies mercury; Thomas–Fermi $E\approx-0.77Z^{7/3}$ is the ancestor of DFT.

</div>
