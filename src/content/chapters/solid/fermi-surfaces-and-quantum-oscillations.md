---
title: "Fermi Surfaces and Quantum Oscillations"
key: "Fermi Surfaces and Quantum Oscillations"
part: "solid"
order: 8
summary: "Landau levels and Onsager's rule, the de Haas–van Alphen and Shubnikov–de Haas effects, the Lifshitz–Kosevich formula, the Fermi surfaces of real metals, and photoemission."
plain: "Electrons circling in a magnetic field can only take orbits of certain sizes. As the field is turned up, these allowed orbits sweep through the Fermi surface one by one, and the magnetisation and resistance of a pure metal wobble periodically. The rhythm of the wobbles measures cross-sections of the Fermi surface with astonishing precision. Today photoemission experiments also photograph the bands directly."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 14–15", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 9"]
labs: ["fermi_surface_lab", "qhall_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=fermi-surfaces-and-quantum-oscillations"
---
## Landau levels

A free electron in a field $B$ along $z$ circles at the **cyclotron frequency** $\omega_c = eB/m$. The circular motion is a harmonic oscillator ([*The Harmonic Oscillator*](/mechanics/the-harmonic-oscillator/)), so its energy is quantised:

$$
E_{n,k_z} = \hbar\omega_c\Big(n + \frac12\Big) + \frac{\hbar^2k_z^2}{2m}\quad\Big(\pm\tfrac12g\mu_BB\text{ for spin}\Big) .
$$

The motion along the field ($k_z$) stays free.

**Landau levels are hugely degenerate:** $eB/h$ states per unit area, one for every flux quantum $h/e$ passing through the sample. At 10 T that is $2.4\times10^{11}$ states per cm². In $k$-space the allowed states collapse from a uniform grid onto concentric **tubes** parallel to $\mathbf B$.

**Onsager's rule** generalises this to any band: the area enclosed by an allowed orbit in $k$-space is quantised,

$$
A(E_n, k_z) = (n + \gamma)\,\frac{2\pi eB}{\hbar},
$$

with $\gamma = \frac12$ for ordinary bands. (A Berry phase $\phi_B$ shifts it to $\frac12 - \phi_B/2\pi$. In graphene $\phi_B = \pi$, so $\gamma = 0$ and there is a Landau level at exactly zero energy.)

## Quantum oscillations

**What happens as $B$ grows.** The tubes swell, and one by one they pass out through the Fermi surface. Each time a tube crosses an **extremal** (largest or smallest) cross-section $A_{\rm ext}$ of the Fermi surface perpendicular to $\mathbf B$, the density of states at the Fermi level peaks. So properties of the metal **oscillate periodically in $1/B$**, with period

$$
\Delta\Big(\frac1B\Big) = \frac{2\pi e}{\hbar A_{\rm ext}} .
$$

- Oscillations of the magnetisation: the **de Haas–van Alphen effect** (1930).
- Oscillations of the resistance: the **Shubnikov–de Haas effect**.

Measuring the period while rotating the field maps the extremal areas in every direction, from which the whole Fermi surface is reconstructed. The oscillation "frequencies" $F = \hbar A_{\rm ext}/2\pi e$ range from a few tesla (semimetals) to tens of thousands of tesla (copper's "belly").

**How big are the wiggles? The Lifshitz–Kosevich formula:**

$$
\tilde M\propto\frac{X}{\sinh X}\,e^{-\pi/\omega_c\tau_D},\qquad X = \frac{2\pi^2k_BT\,m^*}{\hbar eB} .
$$

The first factor (thermal smearing) shrinks the amplitude as temperature rises; fitting it gives the **cyclotron mass** $m^*$, including interaction effects. The second, the **Dingle factor**, shows the effect of scattering and gives the quantum lifetime $\tau_D$. Seeing oscillations needs $\hbar\omega_c\gtrsim k_BT$ and $\omega_c\tau\gtrsim1$: pure crystals, low temperatures, strong fields.

## Fermi surfaces of real metals

- **Alkali metals** (bcc, one electron): an almost perfect sphere well inside the zone; deviations under 1% in Na and K.
- **Noble metals** Cu, Ag, Au (fcc, one s electron outside a full d shell): a sphere that bulges out to touch the hexagonal zone faces, forming **necks**. de Haas–van Alphen in copper shows "belly" and "neck" orbits whose areas differ by a factor of about 27, plus "dog's bone" orbits.
  *Why copper is coloured:* the filled d bands lie 2–5 eV below the Fermi level; transitions from them start near 2 eV and absorb blue light, leaving the reflected light reddish.
- **Divalent and trivalent metals** (Mg, Zn, Al, Pb): fragmented free-electron surfaces with electron and hole pieces in several zones (Harrison's construction, [*Nearly Free Electrons and Tight Binding*](/solid/nearly-free-electrons-and-tight-binding/)).
- **Transition metals**: complicated surfaces from narrow d bands with large densities of states, favouring magnetism (Fe, Co, Ni) or superconductivity (Nb).
- **Semimetals** Bi, Sb: tiny electron and hole pockets with very light masses. Both oscillation effects were discovered in bismuth.

In 2007 quantum oscillations in underdoped cuprate superconductors revealed small pockets: evidence that the Fermi surface reorganises there.

## Other probes, and photographing bands

- **Cyclotron resonance** measures $m^*$ directly by absorbing microwaves at $\omega_c$.
- **Anomalous skin effect** (Pippard, 1947): gave the first Fermi surface ever determined, copper's.
- **Magnetoresistance** studies, **positron annihilation** and **Compton scattering** (momentum density).

**Angle-resolved photoemission (ARPES).** A photon of energy $\hbar\omega$ knocks an electron out of the crystal. Measuring its kinetic energy and angle, and using conservation of energy and of the momentum parallel to the surface,

$$
E_{\rm kin} = \hbar\omega - \phi - |E_B|,\qquad \hbar k_\parallel = \sqrt{2mE_{\rm kin}}\,\sin\theta,
$$

($\phi$ is the work function, $E_B$ the electron's binding energy, $\theta$ the emission angle) gives the occupied bands $E(\mathbf k_\parallel)$ and the Fermi surface directly. ARPES also sees many-body effects: kinks from electron–phonon coupling, superconducting gaps, and the Dirac surface states of topological insulators. Spin-resolved and time-resolved versions add spin texture and dynamics.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Landau levels $\hbar\omega_c(n+\frac12)$, degeneracy $eB/h$ per area; Onsager: $A=(n+\gamma)2\pi eB/\hbar$.
2. de Haas–van Alphen and Shubnikov–de Haas oscillate in $1/B$ with period $2\pi e/\hbar A_{\rm ext}$.
3. Lifshitz–Kosevich: the $X/\sinh X$ temperature factor gives $m^*$; the Dingle factor gives the lifetime.
4. Copper's Fermi surface touches the zone faces in necks; noble-metal colours come from d-band transitions.
5. ARPES maps occupied bands directly through energy and parallel-momentum conservation.

</div>
