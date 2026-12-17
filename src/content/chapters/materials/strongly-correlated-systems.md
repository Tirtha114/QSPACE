---
title: "Strongly Correlated Systems"
key: "Strongly Correlated Systems"
part: "materials"
order: 5
summary: "When band theory fails: Mott insulators and the Hubbard model solved on two sites, Mott–Hubbard versus charge-transfer insulators, the t–J model, dynamical mean-field theory, the Kondo effect, heavy fermions and quantum criticality, and quantum simulators."
plain: "Band theory treats each electron as moving in an average field. When electrons repel each other strongly, this fails: a material that should be a metal by counting becomes an insulator because electrons refuse to share an atom. Magnetic impurities trap conduction electrons into a cloud that screens their spin, and a lattice of such impurities makes electrons a thousand times heavier. These systems host high-temperature superconductivity, strange metals and quantum critical points."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 2 and 9", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 32", "A. Georges, G. Kotliar, W. Krauth and M. J. Rozenberg, 'Dynamical mean-field theory of strongly correlated fermion systems', Rev. Mod. Phys. 68, 13 (1996)", "A. C. Hewson, *The Kondo Problem to Heavy Fermions* (Cambridge, 1993)"]
labs: ["hubbard_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=strongly-correlated-systems"
---
## Mott insulators and the Hubbard model

**The puzzle.** Band theory says a crystal with an **odd** number of electrons per unit cell must be a metal: its top band is half full. Yet NiO, CoO and the parent compounds of the cuprates are insulators with gaps of several eV (de Boer and Verwey; Peierls, 1937; Mott, 1949).

**Hubbard's model (1963)** keeps just two ingredients:

$$
H = -t\sum_{\langle ij\rangle\sigma}\big(c^\dagger_{i\sigma}c_{j\sigma} + \text{h.c.}\big) + U\sum_in_{i\uparrow}n_{i\downarrow} .
$$

- The first term lets an electron hop between neighbouring sites with amplitude $t$; alone, it makes a band of width $W$ (proportional to $t$).
- The second charges an energy $U$ whenever two electrons (necessarily of opposite spin) sit on the same site.

**Two regimes at half filling** (one electron per site):
- $U\ll W$: hopping wins, and the system is a metal, slightly correlated.
- $U\gg W$: any hop would create a doubly occupied site costing $U$. Electrons stay put, **one per site**: a **Mott insulator**. Its spectrum splits into a lower and an upper **Hubbard band**, separated by roughly $U - W$.

The insulating gap isn't caused by band filling, nor by magnetic order: it survives above the Néel temperature.

## Two sites, exactly

The smallest Hubbard model, two sites and two electrons, can be solved by hand, and it shows everything.

**States.** With total spin zero there are three relevant states: the two electrons on different sites (combined into a singlet, energy 0) and two "ionic" states with both electrons on one site (energy $U$ each). Hopping $t$ connects them. Diagonalising, the singlet ground state has energy

$$
E_0 = \frac{U}{2} - \sqrt{\Big(\frac U2\Big)^2 + 4t^2}\ \xrightarrow{\ U\gg t\ }\ -\frac{4t^2}{U} .
$$

(For large $U$, expand $\sqrt{(U/2)^2 + 4t^2}\approx\frac U2 + \frac{4t^2}{U}$.) The triplet states can't hop at all (Pauli) and sit at 0.

**Reading it.** The singlet–triplet splitting is the **superexchange** $J = 4t^2/U$ ([*Exchange Interactions*](/magnetism/exchange-interactions/)): at large $U$ the charge freezes and only the spins remain, coupled antiferromagnetically. Meanwhile the weight of doubly occupied configurations falls as $U$ grows. The [*Hubbard dimer*](/materials/strongly-correlated-systems/#lab-hubbard_lab) lab shows the whole crossover.

## Real oxides: charge-transfer insulators

In late transition-metal oxides, the oxygen 2p band often lies **between** the two Hubbard bands. Zaanen, Sawatzky and Allen (1985) distinguished:
- **Mott–Hubbard insulators**, with gap $\sim U$ (early transition metals: V$_2$O$_3$, Ti$_2$O$_3$);
- **charge-transfer insulators**, with gap set by the energy $\Delta$ to move an electron from oxygen to the metal (NiO, the CuO$_2$ planes of cuprates).

**The t–J model.** Holes doped into cuprates go mainly onto oxygen and bind with copper spins into "Zhang–Rice singlets". This justifies a one-band model at large $U$:

$$
H_{tJ} = -t\sum P\big(c^\dagger_{i\sigma}c_{j\sigma} + \text{h.c.}\big)P + J\sum_{\langle ij\rangle}\Big(\mathbf S_i\cdot\mathbf S_j - \frac{n_in_j}{4}\Big),
$$

where $P$ forbids double occupancy and $J = 4t^2/U$ from the dimer. Whether the 2D Hubbard and t–J models superconduct with d-wave symmetry, or prefer "stripes", is decided only by delicate numerics (DMRG, quantum Monte Carlo, tensor networks) and is still debated.

## Dynamical mean-field theory

**The idea.** DMFT (Metzner and Vollhardt; Georges and Kotliar, 1989–92) replaces the whole lattice by **one** correlated site exchanging electrons with a surrounding bath, which is chosen self-consistently to mimic the rest of the lattice. It's exact in infinite dimensions. Unlike static mean-field theory, it keeps the **quantum fluctuations in time** on each site, while neglecting those in space.

**What it shows.** For the Hubbard model, the spectrum has a narrow metallic **quasiparticle peak** at the Fermi level, flanked by the two Hubbard bands. As $U$ grows, the peak's weight $Z$ shrinks to zero: the **Mott transition**. At finite temperature it's first order with a critical end point, matching V$_2$O$_3$'s phase diagram.

**Real materials.** Combined with density functional theory (**DFT+DMFT**, [*Density Functional Theory*](/chemistry/density-functional-theory/)), it describes Fe, NiO, plutonium and iron pnictides. **DFT+U** is a cheaper static version for localised d and f electrons.

## The Kondo effect

**A resistance minimum.** Gold with a trace of iron shows a resistance that, on cooling, falls and then **rises** again at low temperature. Kondo (1964) modelled each iron atom as a spin $\mathbf S$ coupled antiferromagnetically to the conduction electrons' spin density at its site: $H_K = J\,\mathbf S\cdot\mathbf s(0)$. Going to third order in $J$ gave

$$
\rho_{\rm imp}(T) = \rho_0\big[1 - 2J\rho_F\ln(k_BT/D) + \dots\big],
$$

($\rho_F$ is the density of states at the Fermi level, $D$ the bandwidth): a logarithm that **grows without bound** as $T\to0$, so perturbation theory must fail at some temperature.

**The Kondo temperature.** The breakdown happens at

$$
k_BT_K\approx D\,e^{-1/J\rho_F},
$$

which, like the BCS gap, can't be expanded in powers of $J$.

**What happens below $T_K$.** The conduction electrons bind to the impurity spin into a **singlet**: a "screening cloud" that hides the moment. The impurity then shows up as a sharp resonance at the Fermi level (the Abrikosov–Suhl or Kondo resonance), and the system becomes an ordinary Fermi liquid again (Nozières). Wilson solved the problem exactly with his **numerical renormalisation group** (1975), a founding application of RG ideas ([*Phase Transitions and Critical Phenomena*](/materials/phase-transitions-and-critical-phenomena/)). The Kondo effect reappears in quantum dots, where it lifts the conductance to $2e^2/h$ (1998), and around magnetic atoms imaged by STM.

## Heavy fermions and quantum criticality

**A lattice of Kondo impurities.** In compounds of Ce, Yb or U, **every** site carries an f-electron moment. Two effects compete (Doniach):
- the RKKY interaction between moments, $\sim J^2\rho_F$ ([*Exchange Interactions*](/magnetism/exchange-interactions/)), favours magnetic order;
- Kondo screening, $\sim e^{-1/J\rho_F}$, favours a non-magnetic state.

At small $J$ the power wins (magnetism); at large $J$ the exponential wins.

**Heavy fermions.** When Kondo wins, the f electrons join the Fermi sea, enlarging the Fermi surface, and the quasiparticles become hundreds of times heavier than free electrons: the heat-capacity coefficient $\gamma$ reaches 1.6 J mol⁻¹ K⁻² in CeCu$_6$, a thousand times copper's.

**Quantum critical points.** Tuning between the two regimes with pressure, field or doping drives a phase transition at $T = 0$: a **quantum critical point** (QCP). Around it, **non-Fermi-liquid** behaviour (resistivity $\propto T$, $C/T\propto\ln T$) and unconventional superconductivity often appear (CePd$_2$Si$_2$, YbRh$_2$Si$_2$). Whether only the magnetic order fluctuates (Hertz–Millis) or Kondo screening itself breaks down (with a jump in Fermi-surface size) is debated, connected to the strange metals of cuprates.

## Quantum simulators

Ultracold fermionic atoms in optical lattices **realise the Hubbard model directly**, with $t$ set by the lattice depth and $U$ tuned by Feshbach resonances. Quantum gas microscopes image single atoms, revealing antiferromagnetic correlations, the "wedding cake" of Mott-insulating shells in a trap, and spin–charge separation in 1D. Such analogue simulators reach regimes where the fermion sign problem stops quantum Monte Carlo ([*Quantum Simulation*](/information/quantum-simulation/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Hubbard model $-t\sum c^\dagger c+U\sum n_\uparrow n_\downarrow$; at half filling with $U\gg W$ ⇒ Mott insulator.
2. Dimer: $E_0=U/2-\sqrt{U^2/4+4t^2}\to-4t^2/U$; superexchange $J=4t^2/U$.
3. Mott–Hubbard versus charge-transfer insulators (ZSA); cuprates map to the t–J model.
4. DMFT: quasiparticle peak plus Hubbard bands; Kondo $T_K\sim De^{-1/J\rho_F}$, screening cloud and resonance.
5. Kondo lattices give heavy fermions; quantum critical points host strange metals and superconductivity.

</div>
