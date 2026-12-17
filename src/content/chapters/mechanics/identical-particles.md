---
title: "Identical Particles"
key: "Identical Particles"
part: "mechanics"
order: 10
summary: "Exchange symmetry, bosons and fermions, the Pauli principle and Slater determinants, the exchange 'force', the free electron gas and degeneracy pressure, and Bose–Einstein condensation."
plain: "Two electrons are not just similar, they are perfectly identical: swapping them cannot change anything you could ever measure. Quantum mechanics turns this into a strict rule. Particles of one kind (bosons) like to share states, which gives lasers and superfluids; particles of the other kind (fermions) refuse to, which gives the periodic table, the stability of matter and the pressure that holds up white dwarf stars."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 5", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 10"]
labs: ["identical_particles_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=identical-particles"
---
## Swapping identical particles

Two particles are described by $\psi(\mathbf r_1,\mathbf r_2)$. The **exchange operator** swaps them: $\hat P\psi(\mathbf r_1,\mathbf r_2) = \psi(\mathbf r_2,\mathbf r_1)$. Swapping twice changes nothing, $\hat P^2 = \mathbb 1$, so its eigenvalues are $\pm1$. For identical particles the Hamiltonian doesn't care which is which, $[\hat P,\hat H] = 0$.

**The symmetrisation postulate.** States of identical particles are always symmetric or antisymmetric:

$$
\psi(\mathbf r_1,\mathbf r_2) = \pm\,\psi(\mathbf r_2,\mathbf r_1),
$$

with $+$ for **bosons** and $-$ for **fermions**. The **spin–statistics theorem** of relativistic quantum field theory (Pauli, 1940) decides which is which:

- **integer spin ⇒ boson**: photons, gluons, the Higgs, ⁴He atoms, pions;
- **half-integer spin ⇒ fermion**: electrons, quarks, protons, neutrons, ³He atoms.

(In two dimensions other exchange phases, "anyons", are possible; they appear in the fractional quantum Hall effect.)

**Building such states.** With two single-particle states $\psi_a$ and $\psi_b$:

$$
\psi_\pm = \frac{1}{\sqrt2}\Big[\psi_a(\mathbf r_1)\psi_b(\mathbf r_2)\pm\psi_b(\mathbf r_1)\psi_a(\mathbf r_2)\Big] .
$$

**Pauli exclusion.** For fermions with $a = b$, the two terms cancel: $\psi_- = 0$. **Two identical fermions can never occupy the same state.** For $N$ fermions the antisymmetric state is a **Slater determinant**, $\frac{1}{\sqrt{N!}}\det\big[\psi_{a_i}(\mathbf r_j)\big]$, which vanishes whenever two rows (states) coincide.

## The exchange 'force'

How far apart are two particles on average? Compare $\langle(x_1 - x_2)^2\rangle$ for the symmetric and antisymmetric combinations. Expanding the square and doing the integrals:

$$
\big\langle(x_1 - x_2)^2\big\rangle_\pm = \langle x^2\rangle_a + \langle x^2\rangle_b - 2\langle x\rangle_a\langle x\rangle_b\ \mp\ 2\,\big|\langle x\rangle_{ab}\big|^2,\qquad \langle x\rangle_{ab} = \int x\,\psi_a^*\psi_b\,dx .
$$

The first three terms are what distinguishable particles would give. The last term is new: **bosons huddle closer together, fermions keep further apart**, although no force acts at all. It is a purely statistical effect, important only when the two wavefunctions overlap. The [*Bosons and fermions*](/mechanics/identical-particles/#lab-identical_particles_lab) lab shows bosonic bunching and the fermionic "Pauli hole".

**With spin.** For electrons the *total* state (space times spin) must be antisymmetric. So a symmetric spatial part goes with the antisymmetric spin **singlet**, and an antisymmetric spatial part with the symmetric **triplet**. This is why the H₂ bond forms (both electrons between the nuclei, spins opposite), and why parallel spins in a partly filled shell lower the repulsion between electrons (Hund's first rule, and ferromagnetism).

## The free electron gas

Put $N$ non-interacting electrons in a box of volume $V$. The allowed wavevectors $\mathbf k$ form a grid with one point per $(2\pi)^3/V$ of "$k$-space", and each holds two electrons (spin up and down).

**Filling up.** At zero temperature the electrons fill the lowest states: a sphere in $k$-space up to the **Fermi wavevector** $k_F$. Count the states:

$$
2\times\frac{V}{(2\pi)^3}\times\frac{4\pi}{3}k_F^3 = N\quad\Rightarrow\quad k_F = (3\pi^2n)^{1/3},\qquad E_F = \frac{\hbar^2k_F^2}{2m} = \frac{\hbar^2}{2m}(3\pi^2n)^{2/3},
$$

with $n = N/V$ the density. For copper, $E_F\approx7$ eV, about 300 times the thermal energy $k_BT\approx0.025$ eV at room temperature. The gas is **degenerate**: only electrons within about $k_BT$ of $E_F$ can be excited, which is why metals have a tiny electronic heat capacity, proportional to $T$.

**Degeneracy pressure.** The total energy is $\frac35NE_F$ (average over the sphere), and since $E_F\propto(N/V)^{2/3}$ it rises when the gas is squeezed. That gives a pressure even at absolute zero:

$$
P = \frac25nE_F = \frac{(3\pi^2)^{2/3}\hbar^2}{5m}\,n^{5/3} .
$$

In metals it balances the electrostatic attraction that would otherwise collapse the crystal. In **white dwarf** stars it holds up a whole star against gravity, up to the **Chandrasekhar mass** of about $1.4$ solar masses. Above that the electrons become relativistic, the pressure softens to $n^{4/3}$, and the star collapses into a neutron star, held up by neutron degeneracy pressure.

## Bosons pile into one state

At temperature $T$ the average number of particles in a single-particle state of energy $\epsilon$ is

$$
\bar n(\epsilon) = \frac{1}{e^{(\epsilon - \mu)/k_BT}\pm1}\qquad(+\ \text{Fermi–Dirac},\ -\ \text{Bose–Einstein}),
$$

where $\mu$ is the chemical potential. Both reduce to the classical Maxwell–Boltzmann form when $\bar n\ll1$. The minus sign for bosons makes occupation blow up as $\epsilon$ approaches $\mu$.

**Bose–Einstein condensation.** For bosons, $\mu$ rises towards the lowest energy as the gas cools. Below a critical temperature a **macroscopic fraction** of all the particles crowds into the single lowest state:

$$
k_BT_c = \frac{2\pi\hbar^2}{m}\Big(\frac{n}{\zeta(3/2)}\Big)^{2/3},\qquad \zeta(3/2)\approx2.612 .
$$

In words: condensation happens when the **thermal de Broglie wavelength** $\lambda_T = h/\sqrt{2\pi mk_BT}$ grows to about the spacing between particles, so their waves overlap. It was achieved in dilute rubidium and sodium gases at about 100 nK (Cornell, Wieman and Ketterle, 1995).

**Photons** in thermal equilibrium are bosons with $\mu = 0$, which gives Planck's law of blackbody radiation. **Stimulated emission**, the principle of the laser, is the bosonic enhancement factor $1 + \bar n$: a photon is more likely to be emitted into a mode that already holds photons (chapter [*Why Quantum Fields*](/qft/why-quantum-fields/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Identical particles: $\psi(1,2)=\pm\psi(2,1)$; integer spin ⇒ boson, half-integer ⇒ fermion.
2. Pauli exclusion follows from antisymmetry; N fermions form a Slater determinant.
3. Exchange 'force': bosons bunch, fermions avoid each other, with no force acting; it drives bonding, Hund's rule and magnetism.
4. Fermi gas: $E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}$ and a degeneracy pressure $\propto n^{5/3}$ at T = 0 (Chandrasekhar limit 1.4 solar masses).
5. Bose–Einstein condensation when the thermal wavelength reaches the spacing between particles.

</div>
