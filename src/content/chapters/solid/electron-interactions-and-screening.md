---
title: "Electron Interactions and Screening"
key: "Electron Interactions and Screening"
part: "solid"
order: 9
summary: "Hartree and Hartree–Fock for the electron gas, exchange and correlation energies, Thomas–Fermi and Lindhard screening, Friedel oscillations, plasmons, the Wigner crystal, and Landau's Fermi liquid."
plain: "Electrons repel each other strongly, so why does treating them as independent work so well? Two reasons. Each electron is surrounded by a hole where other electrons avoid it, which screens its charge over a short distance. And Landau showed that the low-energy excitations of an interacting metal still behave like electrons, only with altered mass and magnetism. Where these ideas break down, in one dimension, in very dilute gases and in strange metals, new physics appears."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 17", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 14", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 5"]
labs: ["screening_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=electron-interactions-and-screening"
---
## Hartree and Hartree–Fock

**Hartree:** replace all the other electrons by their average charge cloud, and let each electron move in it.

**Hartree–Fock:** also require the many-electron wavefunction to be **antisymmetric** (a Slater determinant, [*Identical Particles*](/mechanics/identical-particles/)). This adds an **exchange** term, which acts only between electrons of the same spin $\sigma$:

$$
\Big[-\frac{\hbar^2\nabla^2}{2m} + U_{\rm ion} + U_H\Big]\psi_i(\mathbf r) - \sum_j\int\frac{e^2}{4\pi\epsilon_0|\mathbf r - \mathbf r'|}\psi_j^*(\mathbf r')\psi_i(\mathbf r')\psi_j(\mathbf r)\,d^3r'\ \delta_{\sigma_i\sigma_j} = \varepsilon_i\psi_i(\mathbf r) .
$$

($U_H$ is the Hartree potential of the average charge; see [*Hartree–Fock Theory*](/chemistry/hartree-fock-theory/) for the derivation.)

**The uniform electron gas** (electrons in a smeared-out positive background). Plane waves remain exact solutions, with energies

$$
\varepsilon(k) = \frac{\hbar^2k^2}{2m} - \frac{2e^2k_F}{4\pi\epsilon_0\,\pi}\,F\Big(\frac{k}{k_F}\Big),\qquad F(x) = \frac12 + \frac{1 - x^2}{4x}\ln\Big|\frac{1 + x}{1 - x}\Big| .
$$

The total energy per electron, in rydbergs (1 Ry = 13.6 eV), with $r_s$ the electron spacing in Bohr radii:

$$
\frac EN = \frac{2.21}{r_s^2} - \frac{0.916}{r_s} + E_c .
$$

The first term is kinetic, the second **exchange** (negative: same-spin electrons avoid each other, lowering their repulsion), and $E_c$, the **correlation energy**, is everything Hartree–Fock misses.

**A flaw.** $d\varepsilon/dk$ diverges at $k_F$ (the logarithm), so Hartree–Fock predicts a vanishing density of states at the Fermi level and a wrong heat capacity. The cure is **screening**, which Hartree–Fock leaves out.

## Screening

**Put a test charge $Q$ into the electron gas.** Electrons rearrange to partly cancel it.

**Thomas–Fermi approximation** (slowly varying potential): the dielectric function and the screened potential are

$$
\epsilon(q) = 1 + \frac{k_{TF}^2}{q^2},\qquad k_{TF}^2 = \frac{e^2g(E_F)}{\epsilon_0},\qquad \phi(r) = \frac{Q}{4\pi\epsilon_0r}\,e^{-k_{TF}r} .
$$

The bare $1/r$ Coulomb potential becomes a **Yukawa** potential that dies off exponentially beyond the screening length $1/k_{TF}$, about 0.5 Å in metals. The long-range Coulomb force is effectively short-ranged: a big reason the independent-electron picture works.

**The full answer: Lindhard.** The exact linear response of free electrons is the **Lindhard function** $\chi_0(\mathbf q,\omega)$, and in the random-phase approximation $\epsilon(\mathbf q,\omega) = 1 - v(q)\chi_0(\mathbf q,\omega)$ with $v(q)$ the Fourier-transformed Coulomb interaction. Statically, $\chi_0(q)$ has a kink at $q = 2k_F$, the diameter of the Fermi sphere. Consequences:

- **Friedel oscillations**: the screening cloud around an impurity ripples as $\cos(2k_Fr)/r^3$ (seen in scanning-tunnelling images of surfaces).
- **Kohn anomalies**: kinks in phonon dispersions at $q = 2k_F$.
- The **RKKY** interaction between magnetic moments oscillates with the same wavevector ([*Exchange Interactions*](/magnetism/exchange-interactions/)).
- In one dimension the kink becomes a divergence, driving the **Peierls instability** ([*Electron–Phonon Coupling, Polarons and Charge Density Waves*](/materials/electron-phonon-coupling-polarons-and-charge-density-waves/)).

## Plasmons

**Collective oscillations** occur where the dielectric function vanishes, $\epsilon(\mathbf q,\omega) = 0$ (the gas then oscillates with no driving field). In the random-phase approximation:

$$
\omega(q)^2 = \omega_p^2\Big[1 + \frac35\Big(\frac{qv_F}{\omega_p}\Big)^2 + \cdots\Big] :
$$

the bulk **plasmon**, at 5–15 eV in metals, measured by electron energy-loss spectroscopy. At large $q$ it merges with single electron–hole excitations and decays (**Landau damping**).

- **Surface plasmons** oscillate at $\omega_p/\sqrt2$.
- **Plasmons in nanoparticles** give the colours of stained glass (gold nanoparticles look red) and are the basis of plasmonics.
- In 2D, $\omega\propto\sqrt q$, and graphene plasmons can be tuned with a gate voltage.

## Correlation and the Wigner crystal

**Dense gas** ($r_s\to0$): kinetic energy dominates, the gas is nearly free, and the random-phase approximation becomes exact, giving $E_c\approx0.0622\ln r_s - 0.096$ Ry (Gell-Mann and Brueckner).

**Dilute gas:** repulsion wins and electrons **crystallise** into a **Wigner crystal**, keeping as far apart as possible. Quantum Monte Carlo (Ceperley and Alder, 1980) placed the transition near $r_s\approx100$ in 3D and $r_s\approx31$–35 in 2D. Their correlation energies are the foundation of the local density approximation in DFT ([*Density Functional Theory*](/chemistry/density-functional-theory/)). Wigner crystals have been seen in 2D electron systems in strong magnetic fields and imaged directly in moiré materials.

**Mott criterion.** In a doped semiconductor, electrons bound to donors start to roam freely once $n^{1/3}a_B^*\approx0.26$ ($a_B^*$ is the donor's Bohr radius): a density-driven metal–insulator transition.

## Landau's Fermi liquid

**Landau's idea (1956).** Switch interactions on slowly. Each state of the free gas turns smoothly into a state of the interacting system. The low-energy excitations are **quasiparticles**: fermions with the same charge and spin as electrons, a sharp Fermi surface enclosing the same volume (**Luttinger's theorem**), but altered mass and magnetism.

**Why they're long-lived.** A quasiparticle just above the Fermi surface can only decay into states the exclusion principle allows, and there are very few. Its decay rate is

$$
\frac1\tau\propto(E - E_F)^2 + (\pi k_BT)^2,
$$

which vanishes at the Fermi surface: the picture is self-consistent.

**Landau parameters** $F_l^{s,a}$ encode how quasiparticles affect each other and set the measurable changes:

$$
\frac{m^*}m = 1 + \frac{F_1^s}3,\qquad \frac{\chi}{\chi_{\rm Pauli}} = \frac{m^*/m}{1 + F_0^a},\qquad \frac{\kappa}{\kappa_0} = \frac{m^*/m}{1 + F_0^s} .
$$

(Mass, spin susceptibility and compressibility.) Liquid ³He is the textbook Fermi liquid with $m^*/m\approx3$–6; heavy-fermion metals reach $m^*/m\sim1000$ yet obey the theory at low temperature. The $T^2$ resistivity of clean metals is its signature. New collective modes appear too, such as **zero sound** in ³He.

**Where it fails:** in one dimension, where excitations are waves of charge and spin moving at different speeds (a **Luttinger liquid**, with spin–charge separation); near quantum critical points; and in strange metals. These failures are frontiers of quantum materials ([*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Hartree–Fock electron gas: $E/N=2.21/r_s^2-0.916/r_s$ Ry plus correlation; HF alone misbehaves at $k_F$.
2. Thomas–Fermi screening length about 0.5 Å; Lindhard's kink at $2k_F$ gives Friedel oscillations.
3. Plasmons where $\epsilon(\mathbf q,\omega)=0$: $\omega\approx\omega_p$ in 3D, $\propto\sqrt q$ in 2D.
4. Wigner crystal at $r_s\approx100$ (3D); Monte Carlo correlation energies feed DFT.
5. Fermi liquid: quasiparticles with $1/\tau\propto(E-E_F)^2+(\pi k_BT)^2$; fails in 1D and strange metals.

</div>
