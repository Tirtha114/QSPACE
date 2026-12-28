---
title: "Defects, Disorder and Localization"
key: "Defects, Disorder and Localization"
part: "solid"
order: 17
summary: "Point defects and why they exist at every temperature, colour centres and the NV centre, diffusion, dislocations and why metals bend, alloys and order–disorder, glasses, and Anderson localisation."
plain: "No real crystal is perfect. Missing atoms, extra atoms and impurities are present at every temperature, and they make salt crystals coloured, let atoms diffuse, and make semiconductors useful. Lines of misfit called dislocations explain why metals bend instead of shattering. Enough disorder can even trap electrons in place, turning a would-be metal into an insulator."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 30", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 19–22", "P. W. Anderson, 'Absence of diffusion in certain random lattices', Phys. Rev. 109, 1492 (1958)"]
labs: ["disorder_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=defects-disorder-and-localization"
---
## Point defects

**Why defects always exist.** Removing an atom to make a **vacancy** costs energy $E_v$, but there are $N$ places it could be, which raises the entropy. Minimising the free energy $F = E - TS$ balances the two and gives an equilibrium vacancy fraction

$$
\frac nN = e^{-E_v/k_BT} .
$$

For copper ($E_v\approx1.3$ eV) that is about $10^{-4}$ near melting: one site in ten thousand is empty.

Other point defects: **interstitials** (extra atoms squeezed between sites) and **substitutional impurities**. Ionic crystals must stay neutral, so defects come in pairs: **Schottky** defects (a missing cation plus a missing anion, as in NaCl) and **Frenkel** defects (an ion moved from its site into an interstitial, as in AgCl).

**Colour centres.** An electron trapped at a missing negative ion (an **F centre**, from the German *Farbe*, colour) in an alkali halide has bound levels that absorb visible light: KCl turns purple. The **nitrogen–vacancy (NV) centre** in diamond, a vacancy next to a nitrogen atom, has a spin-1 ground state that can be read with a laser and stays coherent for milliseconds at room temperature: a leading quantum sensor and qubit.

**Diffusion.** Atoms move by hopping into neighbouring vacancies or between interstitial sites. The diffusion constant follows

$$
D = D_0\,e^{-Q/k_BT},
$$

with activation energy $Q$ (the energy to form plus move a defect). It governs dopant diffusion in chip-making and ion transport in battery electrolytes.

## Dislocations: why metals bend

**The puzzle.** Sliding one perfect plane of atoms over another all at once needs a shear stress of about $G/2\pi$ ($G$ is the shear modulus): thousands of times more than the measured strength of soft metals.

**The answer** (Taylor, Orowan and Polanyi, 1934): slip happens by moving **dislocations**, line defects where the crystal is mismatched by one atomic step. Moving a dislocation breaks just one row of bonds at a time, like moving a ruck along a carpet instead of dragging the whole carpet. Each dislocation is labelled by its **Burgers vector** $\mathbf b$, the closure failure of a loop around it: perpendicular to the line for an **edge** dislocation, parallel for a **screw**. Its elastic energy per length is about $Gb^2$.

**Hardening.** Plastic deformation multiplies dislocations (Frank–Read sources), and their tangles make further slip harder (**work hardening**). Every way of strengthening a metal hinders dislocations: alloying, fine precipitates, and smaller grains (the **Hall–Petch** relation, yield stress $\sigma_y = \sigma_0 + k/\sqrt d$ for grain size $d$). Dislocation-free whiskers approach the theoretical strength. Screw dislocations also make crystals grow in spirals.

## Alloys, glasses and two-level systems

**Order–disorder.** β-brass (CuZn) is a random bcc alloy at high temperature but orders into the CsCl structure (Cu at corners, Zn at centres) below about 740 K, smoothly. A mean-field model of this (Bragg–Williams) is the same mathematics as the Ising magnet ([*Ferromagnetism*](/magnetism/ferromagnetism/)). The **Hume-Rothery rules** link stable phases of noble-metal alloys to electron-per-atom ratios (1.36, 1.48, 1.62, 1.75), where the Fermi sphere touches zone faces. Electronic structure of random alloys is computed with the **coherent potential approximation**.

**Glasses** have order between neighbours but no repetition. At low temperature all glasses share anomalies: heat capacity $\propto T$ and thermal conductivity $\propto T^2$, explained by atoms or groups that can **tunnel** between two nearly equal positions: **two-level systems** (Anderson, Halperin and Varma; Phillips). Today these are a major source of noise in superconducting qubits. Amorphous silicon still has a band gap, because local bonding, not repetition, makes the gap; but its band edges develop tails of localised states (Urbach tails).

## Anderson localisation

**The surprise (Anderson, 1958).** A strong enough random potential traps electrons, even without any interactions: their wavefunctions decay exponentially away from some point,

$$
|\psi|\sim e^{-r/\xi},
$$

with **localisation length** $\xi$. The cause is interference: waves scattered many times by the random potential cancel at long distances.

**The Anderson model** puts electrons on a lattice with random site energies $\varepsilon_i$ (spread uniformly over a width $W$) and hopping $t$ between neighbours:

$$
H = \sum_i\varepsilon_i\,c_i^\dagger c_i - t\sum_{\langle ij\rangle}c_i^\dagger c_j .
$$

**What happens depends on dimension** (the scaling theory of Abrahams, Anderson, Licciardello and Ramakrishnan, 1979):
- In **1D and 2D**, **every** state is localised for any amount of disorder (in 2D, without spin–orbit coupling or a magnetic field). A long enough wire always insulates.
- In **3D**, a **mobility edge** separates localised states from extended ones. When the Fermi level crosses it, the material switches between insulator and metal (for the cubic model, all states localise at $W/t\approx16.5$).

**Where it shows up.** In metals its precursors are weak localisation and universal conductance fluctuations. It's a wave effect, also seen with light, sound and ultracold atoms. With interactions, **many-body localisation** can stop a system from ever reaching thermal equilibrium. And it explains quantum Hall plateaus: localised states fill the gaps between the extended states at the centre of each Landau level.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Equilibrium vacancy fraction $e^{-E_v/k_BT}$; Schottky and Frenkel defects; diffusion $D_0e^{-Q/k_BT}$.
2. Colour centres absorb light; the NV centre in diamond is a room-temperature spin qubit.
3. Dislocations (Burgers vector b) make metals soft; hindering them makes metals strong.
4. Alloy order–disorder maps to the Ising model; glasses host tunnelling two-level systems.
5. Anderson localisation: all states localised in 1D and 2D; a mobility edge in 3D.

</div>
