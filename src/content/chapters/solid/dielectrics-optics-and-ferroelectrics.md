---
title: "Dielectrics, Optics and Ferroelectrics"
key: "Dielectrics, Optics and Ferroelectrics"
part: "solid"
order: 15
summary: "Local fields and Clausius–Mossotti, electronic, ionic and orientational polarisability, the Lyddane–Sachs–Teller relation and polaritons, Kramers–Kronig, excitons, Raman scattering, and Landau theory of ferroelectrics."
plain: "An electric field pulls the electron clouds and ions of an insulator slightly apart, so the material becomes polarised and weakens the field inside. How strongly, and at which frequencies, decides its colour, transparency and refractive index. Light and lattice vibrations can merge into mixed waves. In some crystals the ions shift spontaneously, giving a built-in polarisation that can be flipped: ferroelectrics, used in memories, sensors and actuators."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 27", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 14–16", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 21"]
labs: ["dielectric_lab", "raman_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=dielectrics-optics-and-ferroelectrics"
---
## Polarisation and the local field

**Polarisation** $\mathbf P$ is the dipole moment per volume. In a field each atom becomes a small dipole $\alpha\mathbf E_{\rm loc}$, where $\alpha$ is its **polarisability**.

**The local field isn't the average field.** Each atom also feels the fields of all the other dipoles around it. For atoms at sites of cubic symmetry, Lorentz showed the result is

$$
\mathbf E_{\rm loc} = \mathbf E + \frac{\mathbf P}{3\epsilon_0} .
$$

Combining with $\mathbf P = n\alpha\mathbf E_{\rm loc}$ ($n$ atoms per volume) and $\epsilon_r = 1 + P/\epsilon_0E$ gives the **Clausius–Mossotti** relation:

$$
\frac{\epsilon_r - 1}{\epsilon_r + 2} = \frac{n\alpha}{3\epsilon_0} .
$$

It links the measured dielectric constant $\epsilon_r$ to the microscopic polarisability.

**Three kinds of polarisability**, each responding up to a different frequency:
- **Electronic**: electron clouds shift relative to nuclei. Fast, up to ultraviolet frequencies. For a classical electron on a spring of frequency $\omega_0$: $\alpha = e^2/m(\omega_0^2 - \omega^2)$.
- **Ionic**: positive and negative ions move apart. Infrared.
- **Orientational**: permanent dipoles (like water molecules) turn to align. Microwave.

At optical frequencies only the electronic part keeps up, so the "high-frequency" dielectric constant is the square of the refractive index: $\epsilon_\infty = n_{\rm refr}^2$.

## Polar crystals: LO, TO and polaritons

In an ionic crystal, the **transverse optical phonon** (frequency $\omega_T$, [*Lattice Vibrations and Phonons*](/solid/lattice-vibrations-and-phonons/)) is a resonance of the ionic polarisability. The dielectric function becomes

$$
\epsilon(\omega) = \epsilon_\infty + \frac{(\epsilon(0) - \epsilon_\infty)\,\omega_T^2}{\omega_T^2 - \omega^2},
$$

where $\epsilon(0)$ is the static dielectric constant.

**The LST relation.** A longitudinal wave can only exist where $\epsilon(\omega) = 0$ (no field-free way to support it otherwise). Setting $\epsilon(\omega_L) = 0$ and solving:

$$
\frac{\omega_L^2}{\omega_T^2} = \frac{\epsilon(0)}{\epsilon_\infty} :
$$

the **Lyddane–Sachs–Teller** relation. Longitudinal modes are pushed up because they carry an extra electric field.

**Reststrahlen.** Between $\omega_T$ and $\omega_L$, $\epsilon < 0$ and the crystal reflects **all** incoming light, like a metal below its plasma frequency.

**Phonon polaritons.** Where the light line and the optical phonon cross, they mix into combined light–vibration waves obeying $c^2k^2 = \omega^2\epsilon(\omega)$.

**A warning sign.** If $\omega_T\to0$, LST says $\epsilon(0)$ diverges: the crystal is about to polarise spontaneously, a **ferroelectric** instability (below).

## Optical constants and causality

**Kramers–Kronig.** A material can't respond before the field arrives. This **causality** forces $\epsilon(\omega)$ to be analytic in the upper half of the complex frequency plane, which ties its real part (refraction) to its imaginary part (absorption):

$$
\mathrm{Re}\,\epsilon(\omega) - 1 = \frac2\pi\,\mathcal P\int_0^\infty\frac{\omega'\,\mathrm{Im}\,\epsilon(\omega')}{\omega'^2 - \omega^2}\,d\omega' .
$$

($\mathcal P$ means principal value: skip over the point where the denominator vanishes symmetrically.) So measuring reflectivity over a wide range of frequencies gives the full complex $\epsilon$.

**The f-sum rule** $\int_0^\infty\omega\,\mathrm{Im}\,\epsilon(\omega)\,d\omega = \frac\pi2\omega_p^2$ counts the electrons: total absorption is fixed.

**What absorption looks like.** In insulators it starts at the band gap, with structure from van Hove points of the "joint" density of states of valence and conduction bands. Metals add a Drude peak at zero frequency ([*Free Electrons in Metals*](/solid/free-electrons-in-metals/)).

## Excitons

An electron kicked across the gap still feels the attraction of the hole it left. In semiconductors with large $\epsilon_r$ and small masses they bind into **Wannier–Mott excitons**: hydrogen atoms made of an electron and a hole, with levels just below the gap,

$$
E_n = E_g - \frac{\mu^*/m}{\epsilon_r^2}\,\frac{13.6\ \text{eV}}{n^2},\qquad \frac1{\mu^*} = \frac1{m_e^*} + \frac1{m_h^*} .
$$

($\mu^*$ is the reduced mass, as for hydrogen.) Binding energies are a few meV (GaAs: 4 meV). In cuprous oxide the series has been followed up to $n = 25$ ("Rydberg excitons").

In molecular crystals the electron and hole stay on one molecule: tightly bound **Frenkel excitons**. In atomically thin 2D materials screening is weak, binding reaches hundreds of meV, and excitons dominate the optics of monolayer MoS$_2$ even at room temperature.

## Raman scattering

Light scattered by a crystal sometimes comes out with a slightly different frequency, shifted by a phonon (or magnon) frequency:
- **Stokes** lines: a phonon was created, the light loses energy;
- **anti-Stokes** lines: a phonon was absorbed, the light gains energy.

Their intensity ratio is $e^{-\hbar\omega/k_BT}$, a built-in thermometer. Symmetry decides which modes appear; in crystals with an inversion centre, a mode is either Raman-active or infrared-active, never both. Raman spectroscopy is the workhorse for identifying phases, measuring strain and counting the layers of 2D materials.

## Ferroelectrics and Landau theory

A **ferroelectric** has a spontaneous electric polarisation below a critical (Curie) temperature $T_c$, and it can be **flipped** by an applied field. Examples: BaTiO$_3$ ($T_c\approx400$ K), PbTiO$_3$, KH$_2$PO$_4$ (protons ordering), and HfO$_2$ thin films used in modern chips.

In **displacive** ferroelectrics a transverse optical phonon goes soft as the transition approaches, $\omega_T^2\propto T - T_c$; by LST the static dielectric constant then diverges as $C/(T - T_c)$ (the **Curie–Weiss** law).

**Landau theory.** Write the free energy as a power series in the polarisation $P$, keeping only what symmetry allows ($P\to-P$ symmetry means even powers only):

$$
F = \tfrac12a(T - T_0)P^2 + \tfrac14bP^4 + \tfrac16cP^6 - EP .
$$

The first coefficient changes sign at $T_0$; the field $E$ couples linearly. Minimising $F$:

- **$b > 0$: a smooth (second-order) transition** at $T_c = T_0$. Setting $\partial F/\partial P = 0$ with $E = 0$ gives $P_s = \sqrt{a(T_0 - T)/b}$ below $T_c$. The susceptibility $\partial P/\partial E$ diverges as $1/|T - T_c|$ on both sides, with slopes in the ratio 2 : 1.
- **$b < 0$, $c > 0$: a sudden (first-order) transition** above $T_0$, with a jump in $P_s$, latent heat and thermal hysteresis (BaTiO$_3$).

Below $T_c$, $P$ versus $E$ traces a **hysteresis loop**: regions (domains) of opposite polarisation and the switching used in ferroelectric memories. Every ferroelectric is also **piezoelectric** (strain and polarisation are coupled linearly; PZT in ultrasound and actuators) and **pyroelectric**. Antiferroelectrics order dipoles alternately; multiferroics combine ferroelectric and magnetic order.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Clausius–Mossotti: $(\epsilon_r-1)/(\epsilon_r+2)=n\alpha/3\epsilon_0$; electronic, ionic and orientational polarisability.
2. LST: $\omega_L^2/\omega_T^2=\epsilon(0)/\epsilon_\infty$; total reflection between them; phonon polaritons.
3. Kramers–Kronig links real and imaginary ε through causality; the f-sum rule counts electrons.
4. Wannier excitons: a hydrogen-like series below the gap with binding $\propto\mu^*/\epsilon_r^2$.
5. Landau: $F=\frac12a(T-T_0)P^2+\frac14bP^4+\dots$; soft modes and Curie–Weiss divergence of ε.

</div>
