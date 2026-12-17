---
title: "Lattice Vibrations and Phonons"
key: "Lattice Vibrations and Phonons"
part: "solid"
order: 11
summary: "The harmonic crystal: monatomic and diatomic chains worked through, acoustic and optical branches, the dynamical matrix, quantisation into phonons, and measuring dispersion with neutrons and light."
plain: "The atoms in a crystal are tied to each other like masses on springs, so they vibrate together in waves. Long waves are sound. With two kinds of atom in each cell there is a second, higher kind of vibration where neighbours move against each other, which light can shake. Quantum mechanics turns each wave into a stream of particles called phonons, which carry heat and scatter electrons. Neutrons bounced off a crystal reveal the full map of these vibrations."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 21–24", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 4", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 20"]
labs: ["phonon_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=lattice-vibrations-and-phonons"
---
## The harmonic approximation

Let $\mathbf u(\mathbf R)$ be how far the atom at lattice site $\mathbf R$ has moved from its resting place. Expand the crystal's energy in these small displacements:

$$
U = U_0 + \frac12\sum_{\mathbf R\mathbf R'}\mathbf u(\mathbf R)\cdot\mathbf D(\mathbf R - \mathbf R')\cdot\mathbf u(\mathbf R') + O(u^3) .
$$

There is no linear term because the atoms sit at a minimum. The **force constants** $\mathbf D$ depend only on the separation $\mathbf R - \mathbf R'$ (translation symmetry), and $\sum_{\mathbf R}\mathbf D(\mathbf R) = 0$ because moving the whole crystal costs nothing. Keeping only this quadratic ("harmonic") term means **masses on springs**.

**Normal modes.** Translation symmetry makes plane waves the natural motions, $\mathbf u = \boldsymbol\epsilon\,e^{i(\mathbf k\cdot\mathbf R - \omega t)}$, with $\mathbf k$ in the first Brillouin zone and the polarisation $\boldsymbol\epsilon$ and frequency fixed by

$$
M\omega^2\boldsymbol\epsilon = \mathbf D(\mathbf k)\boldsymbol\epsilon,\qquad \mathbf D(\mathbf k) = \sum_{\mathbf R}\mathbf D(\mathbf R)\,e^{-i\mathbf k\cdot\mathbf R},
$$

an eigenvalue problem for the **dynamical matrix** $\mathbf D(\mathbf k)$.

## The monatomic chain

**Setup.** Masses $M$ spaced $a$ apart, joined by springs of stiffness $K$. Atom $n$ feels its two springs:

$$
M\ddot u_n = K(u_{n+1} - u_n) - K(u_n - u_{n-1}) = K(u_{n+1} + u_{n-1} - 2u_n) .
$$

**Try a wave** $u_n = e^{i(kna - \omega t)}$. Then $u_{n\pm1} = e^{\pm ika}u_n$, and the equation becomes

$$
-M\omega^2 = K(e^{ika} + e^{-ika} - 2) = 2K(\cos ka - 1) = -4K\sin^2\frac{ka}2 .
$$

So

$$
\omega(k) = 2\sqrt{\frac KM}\,\Big|\sin\frac{ka}2\Big| .
$$

**Reading it.**
- For long waves ($ka\ll1$), $\sin x\approx x$ gives $\omega = a\sqrt{K/M}\,|k|$: **sound**, with speed $c = a\sqrt{K/M}$.
- At the zone edge $k = \pi/a$, neighbours move in opposite directions, the group velocity $d\omega/dk$ is zero, and the wave stands still.
- Wavevectors outside the zone describe the **same** motion: a sine wave sampled only at the atoms can't be told from one shifted by $2\pi/a$. This "aliasing" is the vibrational version of crystal momentum.

The [*Chain to field*](/qft/classical-fields/#lab-chain_to_field_lab) lab animates such a chain and its dispersion.

## The diatomic chain: acoustic and optical waves

Now alternate two masses $M_1$ and $M_2$, with springs $K$, repeating every $a$ (two atoms per cell). The same method gives a $2\times2$ problem with two solutions:

$$
\omega^2_\pm = K\Big(\frac1{M_1} + \frac1{M_2}\Big)\pm K\sqrt{\Big(\frac1{M_1} + \frac1{M_2}\Big)^2 - \frac{4\sin^2(ka/2)}{M_1M_2}} .
$$

- The **acoustic branch** (minus sign) starts at $\omega = 0$: both atoms move together. This is sound.
- The **optical branch** (plus sign) starts at $\omega = \sqrt{2K(1/M_1 + 1/M_2)}$: the two atoms move **against** each other. In an ionic crystal they carry opposite charges, so this motion is an oscillating dipole that infrared light can shake: hence "optical".
- At the zone edge a gap separates $\sqrt{2K/M_{\rm heavy}}$ and $\sqrt{2K/M_{\rm light}}$.

**In 3D** with $p$ atoms per cell there are $3p$ branches: 3 acoustic (one longitudinal, two transverse) and $3p - 3$ optical. Silicon (2 atoms per cell) has 6; perovskites (5 atoms) have 15. The [*Phonons and heat*](/solid/lattice-vibrations-and-phonons/#lab-phonon_lab) lab plots both chains.

## Phonons

**Each normal mode is an independent harmonic oscillator.** Quantising them ([*The Harmonic Oscillator*](/mechanics/the-harmonic-oscillator/)):

$$
H = \sum_{\mathbf k,s}\hbar\omega_s(\mathbf k)\Big(a^\dagger_{\mathbf ks}a_{\mathbf ks} + \frac12\Big),
$$

where $s$ labels the branch and $a^\dagger$, $a$ add and remove a quantum. The quanta are **phonons**: bosons with energy $\hbar\omega_s(\mathbf k)$ and **crystal momentum** $\hbar\mathbf k$. A phonon carries no real momentum, but crystal momentum is conserved (up to $\hbar\mathbf K$) when phonons interact with neutrons, light, electrons or each other.

**Zero-point motion.** Even at absolute zero each mode keeps $\frac12\hbar\omega$, so atoms jiggle by a few per cent of their spacing. It matters for light atoms (hydrogen, helium) and for the strength of diffraction spots.

**Two refinements.**
- In polar crystals, long optical waves carry electric fields that split longitudinal (LO) and transverse (TO) frequencies ([*Dielectrics, Optics and Ferroelectrics*](/solid/dielectrics-optics-and-ferroelectrics/)).
- In metals, conduction electrons screen the ions. Phonon dispersions then show **Kohn anomalies** at $2k_F$, and the electron–phonon coupling they reveal drives conventional superconductivity ([*BCS Theory*](/supercond/bcs-theory/)).

## Measuring phonons

**Inelastic neutron scattering.** Thermal neutrons have energies (~25 meV) and wavelengths (~1.8 Å) matched to phonons. When a neutron creates or absorbs one phonon,

$$
E' - E = \pm\hbar\omega_s(\mathbf q),\qquad \mathbf k' - \mathbf k = \pm\mathbf q + \mathbf K .
$$

Measuring the neutron's energy and direction change reads off $\omega_s(\mathbf q)$ point by point across the zone (Brockhouse's triple-axis spectrometer, Nobel 1994); time-of-flight instruments map it all at once. **Inelastic X-ray scattering** does the same at synchrotrons.

**Light scattering** carries almost no momentum, so it sees only $\mathbf q\approx0$: **Raman** scattering (optical phonons; used to count the layers of graphene), **Brillouin** scattering (acoustic phonons, giving sound speeds) and **infrared absorption** (polar optical modes).

**From first principles,** density functional perturbation theory computes full dispersions that match neutron data to a few per cent ([*Forces, Dynamics and Response*](/chemistry/forces-dynamics-and-response/)). A mode whose frequency falls towards zero (a **soft mode**) signals a structural phase transition (ferroelectrics).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Harmonic crystal: dynamical matrix $\mathbf D(\mathbf k)$ with $M\omega^2\boldsymbol\epsilon=\mathbf D(\mathbf k)\boldsymbol\epsilon$.
2. Monatomic chain: $\omega=2\sqrt{K/M}|\sin(ka/2)|$; sound speed $a\sqrt{K/M}$.
3. p atoms per cell ⇒ 3 acoustic and 3p − 3 optical branches; a gap at the zone edge for unequal masses.
4. Phonons are bosons with crystal momentum ħk, conserved up to ħK.
5. Neutrons and inelastic X-rays map ω(q) everywhere; Raman, Brillouin and infrared see q ≈ 0.

</div>
