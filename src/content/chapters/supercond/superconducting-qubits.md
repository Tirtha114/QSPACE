---
title: "Superconducting Qubits"
key: "Superconducting Qubits"
part: "supercond"
order: 6
summary: "Quantising a circuit: charging energy and Coulomb blockade, charge and phase as conjugate variables, Bloch bands of a junction, macroscopic quantum tunnelling and dissipation, parity effects, and the charge qubit, transmon, flux qubit and fluxonium with circuit QED readout."
plain: "An electrical circuit made of superconductors is a single quantum object, even though it is big enough to see. Its current and voltage can be in superposition, its energy comes in discrete levels, and its phase can tunnel through a barrier. Engineers use these facts to make artificial atoms, the qubits of today's leading quantum processors. The 2025 Nobel Prize in Physics recognised the experiments that first showed this."
refs: ["N. B. Kopnin, *Introduction to the Theory of Superconductivity* (lecture notes, Cryocourse, Helsinki, 2009), ch. 5–6", "J. Koch et al., 'Charge-insensitive qubit design derived from the Cooper pair box', Phys. Rev. A 76, 042319 (2007)", "A. Blais, A. L. Grimsmo, S. M. Girvin and A. Wallraff, 'Circuit quantum electrodynamics', Rev. Mod. Phys. 93, 025005 (2021)"]
labs: ["transmon_lab", "josephson_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=superconducting-qubits"
---
## Charging energy and Coulomb blockade

**Adding one electron costs energy.** A small metal island of capacitance $C$ costs

$$
E_C = \frac{e^2}{2C}
$$

to charge with one extra electron. For $C\sim1$ fF (a micron-sized island), $E_C/k_B\sim1$ K, much more than the thermal energy at millikelvin temperatures.

**Coulomb blockade.** In a **single-electron transistor** (an island between two tunnel junctions, with a gate electrode), electrons can only tunnel on when the island's charge states are degenerate, which happens at particular gate voltages. Elsewhere current is blocked. This needs $E_C\gg k_BT$ and tunnel resistances above $h/e^2\approx26$ kΩ (so the charge is well defined). At high temperature a small dip in conductance $\propto E_C/k_BT$ remains, which serves as a **primary thermometer**.

## Quantising a Josephson junction

**Conjugate variables.** For a junction with capacitance $C$, the number of Cooper pairs that have crossed, $\hat n$, and the phase difference $\varphi$ are conjugate, like position and momentum:

$$
[\varphi,\hat n] = i,\qquad H = 4E_C(\hat n - n_g)^2 - E_J\cos\varphi .
$$

- $4E_C\,\hat n^2$ is the charging energy for $\hat n$ pairs (charge $2e$, hence the 4).
- $n_g = C_gV_g/2e$ is an **offset charge** set by a gate voltage.
- $-E_J\cos\varphi$ is the Josephson energy.

In the phase representation $\hat n = -i\,\partial/\partial\varphi$, so this is a **quantum pendulum**, or a particle in a periodic potential ([*Bloch's Theorem and Energy Bands*](/solid/bloch-s-theorem-and-energy-bands/)).

**Two limits.**
- $E_J\ll E_C$: the charge is nearly definite; states $|n\rangle$ are good, mixed only near $n_g = \frac12$ by $E_J$.
- $E_J\gg E_C$: the phase stays near the bottom of the cosine well. Expanding $-E_J\cos\varphi\approx-E_J + \frac12E_J\varphi^2$ gives a harmonic oscillator with the **plasma frequency** $\hbar\omega_p = \sqrt{8E_JE_C}$, made slightly **anharmonic** by the next term of the cosine.

**Bloch bands.** Because $\varphi$ is periodic, Bloch's theorem applies, with the offset charge $n_g$ playing the role of crystal momentum: the energies form bands $E_m(n_g)$, whose width shrinks like $e^{-\sqrt{8E_J/E_C}}$ when $E_J\gg E_C$. A small junction driven by a current shows **Bloch oscillations** at $f = I/2e$, the mirror image of the AC Josephson effect.

## Macroscopic quantum tunnelling

**Can a circuit tunnel?** A junction biased just below $I_c$ keeps its phase in a shallow well of the tilted washboard ([*Josephson Effects*](/supercond/josephson-effects/)). At higher temperatures it escapes by thermal activation. But below a crossover $T^*\approx\hbar\omega_p/2\pi k_B$ the escape rate stops depending on temperature: the phase **tunnels** through the barrier.

Clarke, Devoret and Martinis (1985) saw exactly this, and also measured **discrete energy levels** of the phase in its well with microwaves. A single collective variable describing billions of electrons obeyed quantum mechanics (Nobel 2025).

**Dissipation fights quantumness.** Caldeira and Leggett showed that coupling to a resistance $R$ suppresses tunnelling exponentially. A junction connected to a resistor even undergoes a quantum phase transition (Schmid) between superconducting and insulating behaviour at $R = h/4e^2\approx6.45$ kΩ.

**Parity effects.** On a superconducting island, an odd electron has no partner and must sit in a quasiparticle state costing $\Delta$. If $\Delta > E_C$ the island prefers an even number, and charging happens in steps of $2e$. Stray quasiparticles that flip this parity ("poisoning") are a source of qubit errors.

## Qubits

A qubit needs two levels that can be addressed alone, so the circuit must be **anharmonic** (unequal level spacings): the Josephson junction provides that.

- **Cooper-pair box / charge qubit** (Nakamura, Pashkin and Tsai, 1999): $E_J < E_C$, operated at $n_g = \frac12$, where charge states $|0\rangle$ and $|1\rangle$ are split by $E_J$. The first coherent oscillations of a superconducting qubit, lasting nanoseconds; charge noise was the enemy.
- **Transmon** (Koch and colleagues, 2007): a big shunt capacitor makes $E_J/E_C\approx50$. The energy bands become exponentially flat in $n_g$, so charge noise hardly matters, while the anharmonicity stays useful at $\alpha\approx-E_C$ (200–300 MHz). Qubit frequencies 4–6 GHz. The workhorse of Google, IBM and others.
- **Flux qubit** and **fluxonium**: a junction in a superconducting loop or shunted by a large inductance (a chain of junctions); the states carry opposite circulating currents. Fluxonium reaches millisecond coherence at sub-GHz frequencies.
- **Phase qubit**: the lowest two levels of a current-biased junction (Martinis).

**Circuit QED.** Coupling a qubit to a microwave resonator realises cavity quantum electrodynamics in the strong-coupling regime (the Jaynes–Cummings model, [*Physical Realisations of Quantum Computers*](/information/physical-realisations-of-quantum-computers/)). Far off resonance, the resonator's frequency shifts by $\pm\chi$ depending on the qubit state, so probing the resonator reads the qubit **without disturbing it**. Josephson parametric amplifiers bring readout close to the quantum limit.

**Progress.** Coherence rose from nanoseconds (1999) to hundreds of microseconds and beyond. Bosonic codes store qubits in resonator states (cat and GKP codes), and transmon arrays in 2023–24 showed surface-code error correction **below threshold** ([*Quantum Error Correction*](/information/quantum-error-correction/)). The [*Rabi oscillations*](/mechanics/time-dependent-perturbation-theory/#lab-rabi_lab) and [*Bloch sphere*](/foundations/density-matrices-and-the-bloch-ball/#lab-bloch_sphere) labs show how such a qubit is driven.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Charging energy $E_C=e^2/2C$; Coulomb blockade needs $E_C\gg k_BT$ and $R\gg h/e^2$.
2. $H=4E_C(\hat n-n_g)^2-E_J\cos\varphi$ with $[\varphi,\hat n]=i$; Bloch bands in the offset charge.
3. Macroscopic quantum tunnelling and quantised levels of the phase (Clarke, Devoret, Martinis; Nobel 2025).
4. Transmon: $E_J/E_C\sim50$, anharmonicity ≈ −E_C, exponentially suppressed charge sensitivity.
5. Circuit QED gives non-destructive dispersive readout; transmon arrays run surface codes below threshold.

</div>
