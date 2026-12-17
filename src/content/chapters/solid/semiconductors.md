---
title: "Semiconductors"
key: "Semiconductors"
part: "solid"
order: 13
summary: "Band gaps, direct and indirect; how many carriers there are and the law of mass action; doping with hydrogen-like donors and acceptors; freeze-out, saturation and intrinsic regimes; mobility and the Hall effect."
plain: "A semiconductor is an insulator with a small enough gap that heat or a few impurity atoms can supply carriers. Add a phosphorus atom to silicon and its extra electron is so loosely held that it wanders free at room temperature; add boron and it steals an electron, leaving a mobile hole. Controlling these impurities, part per million, is what makes every chip and solar cell work."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 28", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 8", "S. M. Sze and K. K. Ng, *Physics of Semiconductor Devices*, 3rd ed. (Wiley, 2007), ch. 1"]
labs: ["semiconductor_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=semiconductors"
---
## Band gaps

In a semiconductor at absolute zero the **valence band** is full and the **conduction band** empty, separated by a gap $E_g$ larger than $k_BT$ (0.025 eV at room temperature) but not enormous: silicon 1.12 eV, germanium 0.66 eV, gallium arsenide 1.42 eV, gallium nitride 3.4 eV, indium antimonide 0.17 eV.

**Direct versus indirect.**
- **Direct gap** (GaAs, GaN, InP): the bottom of the conduction band and the top of the valence band sit at the **same** $\mathbf k$. A photon carries almost no momentum, so it can create or destroy an electron–hole pair directly: these materials make **LEDs and lasers**.
- **Indirect gap** (Si, Ge): the conduction-band bottom sits elsewhere in the zone. Absorbing or emitting light also needs a **phonon** to supply the missing momentum, so silicon glows very poorly.

**Near the band edges** the bands look like free-particle parabolas with effective masses ([*Semiclassical Electron Dynamics*](/solid/semiclassical-electron-dynamics/)):

$$
E_c(\mathbf k)\approx E_c + \frac{\hbar^2k^2}{2m_e^*},\qquad E_v(\mathbf k)\approx E_v - \frac{\hbar^2k^2}{2m_h^*} .
$$

(Cubic semiconductors actually have three valence bands: heavy holes, light holes and a "split-off" band.)

## How many carriers?

When the chemical potential $\mu$ lies in the gap, several $k_BT$ from either edge, the Fermi–Dirac function reduces to the simpler Boltzmann exponential ("non-degenerate" case). Counting states near each band edge then gives

$$
n = N_c\,e^{-(E_c - \mu)/k_BT},\qquad p = N_v\,e^{-(\mu - E_v)/k_BT},\qquad N_{c,v} = 2\Big(\frac{m_{e,h}^*k_BT}{2\pi\hbar^2}\Big)^{3/2} .
$$

$n$ is the density of conduction electrons, $p$ of holes, and $N_c, N_v$ are "effective densities of states" ($N_c\approx2.8\times10^{19}$ cm⁻³ for silicon at 300 K).

**The law of mass action.** Multiply: $\mu$ cancels,

$$
np = n_i^2 = N_cN_v\,e^{-E_g/k_BT} .
$$

The product doesn't depend on doping. Add electrons and holes become rarer, like a chemical equilibrium.

**Pure (intrinsic) silicon** at 300 K has $n = p = n_i\approx10^{10}$ cm⁻³: one carrier per $10^{12}$ atoms. Its chemical potential sits near the middle of the gap, $\mu_i = \frac12(E_c + E_v) + \frac34k_BT\ln(m_h^*/m_e^*)$.

## Doping: hydrogen atoms inside a crystal

**Donors.** A phosphorus or arsenic atom (group V) in silicon brings one electron more than its four bonds need. That electron is attracted to the leftover positive charge, like the electron in hydrogen, but with two differences: the attraction is weakened by the dielectric constant $\epsilon_r\approx11.7$, and the electron moves with mass $m^*$. Scaling the hydrogen results ([*Three Dimensional problems and Angular Momentum*](/mechanics/three-dimensional-problems-and-angular-momentum/)):

$$
E_d = \frac{m^*/m}{\epsilon_r^2}\times13.6\ \text{eV},\qquad a_d = \frac{\epsilon_r}{m^*/m}\,a_0 .
$$

The binding energy is tens of meV (measured 45 meV for P in Si, 6 meV in GaAs), comparable to $k_BT$, so at room temperature almost every donor is ionised. The orbit spreads over 20–100 Å, many lattice spacings, which justifies treating the crystal as a smooth medium.

Donors make levels just below the conduction band: **n-type**. **Acceptors** (boron, aluminium, group III) are one electron short and make levels just above the valence band: they grab an electron and leave a mobile **hole**: **p-type** (boron in Si: 45 meV).

**Three regimes** in an n-type sample, set by charge neutrality $n + N_a^- = p + N_d^+$, as the temperature rises:
1. **Freeze-out** (cold): electrons stay on their donors, $n\propto\sqrt{N_cN_d}\,e^{-E_d/2k_BT}$.
2. **Saturation** (around room temperature): every donor is ionised and $n\approx N_d$, nearly constant. This is where devices work.
3. **Intrinsic** (hot): pairs created across the gap outnumber the donors, and $n\approx n_i$ rises like $e^{-E_g/2k_BT}$.

The [*Doped semiconductors*](/solid/semiconductors/#lab-semiconductor_lab) lab plots all three and the chemical potential. Very heavy doping (above about $4\times10^{18}$ cm⁻³ for P in Si, the Mott density) merges the donor levels into the conduction band: the semiconductor turns metallic.

## Mobility, conductivity and the Hall effect

**Conductivity** with both carriers:

$$
\sigma = ne\mu_e + pe\mu_h,\qquad \mu = \frac{e\tau}{m^*},
$$

where the **mobility** $\mu$ is the drift speed per unit field. Room-temperature values (cm² V⁻¹ s⁻¹): silicon electrons 1400, holes 450; gallium arsenide electrons 8500; indium antimonide electrons about 77 000.

Mobility is limited by phonons at high temperature ($\mu\propto T^{-3/2}$) and by ionised impurities at low temperature ($\mu\propto T^{3/2}$). **Modulation doping**, placing the donors in a separate layer from the electrons, removes impurity scattering: GaAs/AlGaAs two-dimensional electron gases exceed $10^7$ cm² V⁻¹ s⁻¹, the stage for the fractional quantum Hall effect.

**The Hall effect with two kinds of carrier:**

$$
R_H = \frac{p\mu_h^2 - n\mu_e^2}{e(p\mu_h + n\mu_e)^2} .
$$

Its **sign** tells n-type from p-type, and combined with $\sigma$ it gives both the density and the mobility: the standard first measurement on any new semiconductor. Semiconductors also have large thermopowers (hundreds of μV/K), which makes them the materials of choice for thermoelectric coolers.

## Beyond the simplest picture

- **Excitons**: an electron and a hole bind into a hydrogen-like pair just below the gap ([*Dielectrics, Optics and Ferroelectrics*](/solid/dielectrics-optics-and-ferroelectrics/)).
- **Quantum wells and superlattices**, grown layer by layer, make artificial band structures with minibands and Bloch oscillations (Esaki and Tsu).
- **Wide-gap semiconductors** (GaN, SiC, Ga$_2$O$_3$, diamond) handle high voltages and emit blue and ultraviolet light; GaN blue LEDs won the 2014 Nobel Prize.
- **Strong spin–orbit coupling** in narrow-gap semiconductors (InSb, HgTe) can invert the bands, giving topological insulators ([*Topological Materials*](/materials/topological-materials/)).
- **Organic and halide-perovskite semiconductors** carry the ideas into soft materials, where carriers drag lattice distortions with them (polarons).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Direct gaps emit light efficiently; indirect gaps (Si, Ge) need phonons.
2. Mass action: $np=n_i^2=N_cN_ve^{-E_g/k_BT}$; $n_i\approx10^{10}$ cm⁻³ in Si at 300 K.
3. Hydrogen-like donors: $E_d=13.6\,\text{eV}\times(m^*/m)/\epsilon_r^2$, tens of meV; orbits tens of Å wide.
4. An n-type sample passes through freeze-out, saturation (n ≈ N_d) and intrinsic regimes as T rises.
5. $\sigma=ne\mu_e+pe\mu_h$; the Hall sign tells n-type from p-type.

</div>
