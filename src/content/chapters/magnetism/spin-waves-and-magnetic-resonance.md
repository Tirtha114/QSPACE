---
title: "Spin Waves and Magnetic Resonance"
key: "Spin Waves and Magnetic Resonance"
part: "magnetism"
order: 6
summary: "Magnons in ferro- and antiferromagnets, Bloch's T^{3/2} law, the Bloch equations, NMR and MRI, EPR, ferromagnetic resonance with the Kittel formula and Gilbert damping, and local probes."
plain: "In an ordered magnet the cheapest way to disturb the spins is a gentle twist that travels through the crystal as a wave, a magnon. Heat creates magnons, which steadily erode the magnetisation. Spins in a field also wobble at a definite frequency, and tuning a radio or microwave signal to that frequency makes them absorb energy. This resonance, applied to protons in the body, is MRI."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 5 and 9", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 12–13"]
labs: ["magnon_lab", "bloch_sphere", "mri_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=spin-waves-and-magnetic-resonance"
---
## Magnons in a ferromagnet

**The ground state.** In the Heisenberg ferromagnet $H = -J\sum_{\langle ij\rangle}\mathbf S_i\cdot\mathbf S_j$ ($J > 0$), the state with every spin aligned is an exact ground state.

**The cheapest excitation.** Flipping one spin costs a lot of exchange energy, and a single flipped spin isn't even an energy eigenstate: the flip hops to neighbours. But a **plane-wave superposition** of one flip spread over all sites, $\sum_je^{i\mathbf k\cdot\mathbf r_j}|\text{flip at }j\rangle$, is an eigenstate, with energy

$$
\hbar\omega(\mathbf k) = 2JS\sum_{\boldsymbol\delta}\big(1 - \cos\mathbf k\cdot\boldsymbol\delta\big)\ \approx\ \mathcal Dk^2,\qquad \mathcal D = 2JSa^2\ \ (\text{cubic lattice}),
$$

where $\boldsymbol\delta$ runs over vectors to the nearest neighbours. This quantum is a **magnon**: a boson carrying one unit of spin, with energy rising like $k^2$ at long wavelength. Semiclassically, every spin precesses a little, with the precession phase advancing steadily along the crystal. (The Holstein–Primakoff transformation turns spin deviations into bosons and makes this systematic.)

**Bloch's $T^{3/2}$ law.** Heat creates magnons, each reducing the total spin by one. Counting thermally excited bosons with $\omega\propto k^2$ in 3D gives

$$
\frac{M_s(0) - M_s(T)}{M_s(0)}\propto T^{3/2},
$$

and a magnon heat capacity $\propto T^{3/2}$. **In 2D the same count diverges** (logarithmically): any temperature creates infinitely many magnons and destroys the order. That's the Mermin–Wagner theorem in action.

**Antiferromagnetic magnons** have energy rising **linearly**, $\omega\propto|k|$, and zero-point fluctuations reduce the ordered moment (to about 60% of its classical value for spin ½ on the square lattice). Magnon dispersions are measured across the whole Brillouin zone by inelastic neutron scattering. **Magnonics** uses spin waves, especially in YIG, to carry information without moving charge.

## The Bloch equations and NMR

**Precession plus relaxation.** A magnetisation in a field $B_0\hat z$ precesses at $\omega_0 = \gamma B_0$. Bloch added two kinds of relaxation:

$$
\frac{d\mathbf M}{dt} = \gamma\,\mathbf M\times\mathbf B - \frac{M_x\hat x + M_y\hat y}{T_2} - \frac{M_z - M_0}{T_1}\hat z .
$$

- $T_1$, **longitudinal** relaxation: the magnetisation's length along the field recovers to equilibrium $M_0$ (energy exchanged with the surroundings).
- $T_2$, **transverse** relaxation: precessing spins drift out of step (dephasing). Always $T_2\le2T_1$.

**Controlling spins with pulses.** A radio-frequency field oscillating at $\omega_0$ looks static in a frame rotating with the spins, so it tips $\mathbf M$ by an angle set by its duration: π/2 and π pulses, free-induction decay, and **spin echoes** (Hahn, 1950), where a π pulse reverses the dephasing. It's exactly the toolkit of qubit control ([*Time-Dependent Perturbation Theory*](/mechanics/time-dependent-perturbation-theory/), the [*Rabi oscillations*](/mechanics/time-dependent-perturbation-theory/#lab-rabi_lab) lab).

**Nuclear magnetic resonance.** Protons resonate at 42.58 MHz per tesla, slightly shifted by their surroundings:
- the **chemical shift**, parts per million from electron shielding, identifies chemical groups (the basis of NMR chemistry);
- the **Knight shift** in metals comes from conduction-electron polarisation;
- dipolar broadening is averaged away by fast motion (**motional narrowing**).

**MRI** encodes position using field gradients (the resonance frequency then depends on where a proton is) and distinguishes tissues by their $T_1$ and $T_2$. NMR quantum computers ran the first small quantum algorithms, including factoring 15 in 2001.

## Electron paramagnetic resonance

**EPR** does the same for unpaired electrons, at microwave frequencies (9.5 GHz near 0.34 T, "X band"). The spectrum reveals:
- the **g-tensor**: orbital contributions shift $g$ away from 2.0023 and make it direction-dependent;
- **hyperfine** splittings from nearby nuclear spins $I$: $2I + 1$ lines;
- **zero-field splitting** for spins $S\ge1$.

It identifies defects (phosphorus donors in silicon, F centres, the NV centre), radicals and metal sites in proteins.

## Ferromagnetic resonance and damping

In a ferromagnet the entire magnetisation precesses together. Its own demagnetising fields ([*Magnetostatics and Magnetic Units*](/magnetism/magnetostatics-and-magnetic-units/)) change the restoring torque. For an ellipsoid magnetised along $z$, **Kittel's formula** gives

$$
\omega_0 = \gamma\sqrt{\big[B_0 + \mu_0(\mathcal N_x - \mathcal N_z)M\big]\big[B_0 + \mu_0(\mathcal N_y - \mathcal N_z)M\big]} .
$$

Cases:
- sphere (all $\mathcal N = \frac13$): $\omega_0 = \gamma B_0$, as for a free spin;
- thin film magnetised in its plane: $\omega_0 = \gamma\sqrt{B_0(B_0 + \mu_0M)}$;
- film magnetised perpendicular: $\omega_0 = \gamma(B_0 - \mu_0M)$.

**Damping.** The motion, with damping, obeys the **Landau–Lifshitz–Gilbert** equation:

$$
\frac{d\mathbf M}{dt} = -\gamma\,\mathbf M\times\mu_0\mathbf H_{\rm eff} + \frac{\alpha}{M_s}\,\mathbf M\times\frac{d\mathbf M}{dt} .
$$

The first term is precession about the effective field (applied + anisotropy + demagnetising + exchange); the second, with the dimensionless **Gilbert damping** $\alpha$, makes $\mathbf M$ spiral in towards the field. $\alpha$ is $3\times10^{-5}$ in YIG and $10^{-3}$–$10^{-2}$ in metals. Spin-transfer torques add more terms ([*Spintronics and Magnetic Recording*](/magnetism/spintronics-and-magnetic-recording/)).

**Antiferromagnets** resonate at **terahertz** frequencies, set by $\sqrt{2H_EH_A}$ (the geometric mean of exchange and anisotropy fields): a reason for interest in ultrafast antiferromagnetic devices.

## Local probes

- **Mössbauer spectroscopy** (recoil-free nuclear γ-ray resonance, mostly in ⁵⁷Fe) measures internal magnetic fields, valence and site symmetry with extraordinary energy resolution (nano-eV).
- **Muon spin rotation**: spin-polarised muons implanted in the sample precess in the local field, revealing magnetic order, magnetic volume fractions and superconducting penetration depths.
- **Neutron scattering**: elastic for magnetic structures, inelastic for magnons.
- **X-ray magnetic circular dichroism**: element-by-element spin and orbital moments.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Ferromagnetic magnons: $\hbar\omega\approx\mathcal Dk^2$; Bloch $\Delta M\propto T^{3/2}$; they destroy order in 2D.
2. Antiferromagnetic magnons are linear in k; zero-point fluctuations reduce the ordered moment.
3. Bloch equations with $T_1$, $T_2$; NMR chemical and Knight shifts; MRI uses field gradients.
4. Kittel's FMR formula includes demagnetising factors; Gilbert damping $\alpha$ from $10^{-5}$ (YIG) to $10^{-2}$.
5. EPR, Mössbauer, μSR, neutrons and XMCD probe local and collective magnetism.

</div>
