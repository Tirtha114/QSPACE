---
title: "Semiconductor Junctions and Devices"
key: "Semiconductor Junctions and Devices"
part: "solid"
order: 14
summary: "The p–n junction in equilibrium and under bias, the Shockley diode equation, solar cells, Schottky barriers, MOS structures and transistors, heterostructures, LEDs and lasers."
plain: "Join a p-type piece of silicon to an n-type piece and electrons and holes spill across, leaving a thin region stripped of carriers with a built-in electric field. That region lets current flow one way and not the other, turns light into electricity, and, with a third terminal, becomes a switch. Nearly all of electronics, from transistors to LEDs and lasers, is built from such junctions."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 29", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 17", "S. M. Sze and K. K. Ng, *Physics of Semiconductor Devices*, 3rd ed. (Wiley, 2007), ch. 2–6"]
labs: ["semiconductor_lab", "junction_lab", "transistor_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=semiconductor-junctions-and-devices"
---
## The p–n junction in equilibrium

**What happens at contact.** The n side has many electrons, the p side many holes. Electrons diffuse into the p side and holes into the n side, where they meet and annihilate. Left behind is a **depletion layer** containing only fixed, ionised donors (positive, on the n side) and acceptors (negative, on the p side). Their charge creates an electric field that pushes back, until diffusion and drift balance.

**The built-in potential.** In equilibrium the chemical potential (Fermi level) must be the same everywhere, so the bands bend across the junction by

$$
e\phi_0 = k_BT\ln\frac{N_aN_d}{n_i^2},
$$

about 0.7 V in silicon. (It follows from the carrier formulas: on each side $\mu$ sits where the doping puts it, and the difference is this.)

**How wide?** Solve Poisson's equation with uniform charge $+eN_d$ on one side and $-eN_a$ on the other: the potential is made of two parabolas, and the total width is

$$
w = w_n + w_p = \sqrt{\frac{2\epsilon\,(\phi_0 - V)}{e}\Big(\frac1{N_a} + \frac1{N_d}\Big)},\qquad N_dw_n = N_aw_p,
$$

($\epsilon$ is the permittivity, $V$ any applied bias; the second equation says the two charge layers balance). Typically 0.1–1 μm, with fields of $10^4$–$10^5$ V/cm. In equilibrium drift and diffusion currents cancel exactly for each carrier, which is the content of the **Einstein relation** $D = \mu k_BT/e$.

## The diode equation

**Forward bias** (positive voltage $V$ on the p side) lowers the barrier by $eV$. The number of minority carriers that can climb it grows by the Boltzmann factor $e^{eV/k_BT}$. These injected carriers diffuse away and recombine within a **diffusion length** $L = \sqrt{D\tau_r}$ ($\tau_r$ is the recombination time). Adding up the diffusion currents gives the **Shockley diode equation**:

$$
I = I_s\big(e^{eV/k_BT} - 1\big),\qquad I_s = eA\,n_i^2\Big(\frac{D_e}{L_eN_a} + \frac{D_h}{L_hN_d}\Big) .
$$

**Reading it.**
- Forward current grows **exponentially**: ten times more for every 60 mV at room temperature ($k_BT\ln10/e$).
- Reverse current saturates at the tiny $I_s$, set by pairs generated thermally near the junction.

That is **rectification**: current flows one way only. A large enough reverse voltage causes breakdown, by tunnelling (Zener, in heavily doped junctions) or by avalanche multiplication.

## Solar cells

**How they work.** Light with photon energy above the gap creates electron–hole pairs. Pairs born within a diffusion length of the junction are pulled apart by its built-in field and give a **photocurrent** $I_L$ flowing backwards:

$$
I = I_s\big(e^{eV/k_BT} - 1\big) - I_L .
$$

With no load connected, the current is zero and the voltage settles at the **open-circuit voltage**

$$
V_{oc} = \frac{k_BT}{e}\ln\Big(1 + \frac{I_L}{I_s}\Big),
$$

which approaches, but never reaches, $E_g/e$.

**The efficiency limit.** A single junction under sunlight can convert at most about 33% (**Shockley–Queisser** limit, best at a gap near 1.3 eV): photons below the gap are wasted, and the extra energy of photons above it is lost as heat. Silicon cells reach about 27%; multi-junction cells stacking several gaps exceed 47% under concentrated light; perovskite-on-silicon tandems exceed 33%.

## Metal contacts and transistors

**Schottky barrier.** Where a metal meets a semiconductor, the bands bend by roughly the difference between the metal's work function $W_M$ and the semiconductor's electron affinity $\chi$: $e\phi_B\approx W_M - \chi$ (surface states often pin it elsewhere). Current flows by electrons hopping thermally over the barrier: a rectifier that is fast because only majority carriers are involved. Heavy doping thins the barrier until electrons tunnel straight through: an **ohmic contact**.

**MOS capacitor.** A metal gate, a thin oxide insulator, and p-type silicon. A positive gate voltage first pushes holes away (depletion), then pulls electrons to the surface, forming a thin **inversion layer**: a two-dimensional electron gas whose density the gate controls.

**The MOSFET** switches current between two contacts (source and drain) by creating or removing that channel. In the simplest model its saturation current is

$$
I_D = \frac{\mu C_{ox}W}{2L}(V_G - V_T)^2,
$$

($C_{ox}$ the oxide capacitance per area, $W/L$ the channel's width-to-length ratio, $V_T$ the threshold voltage). Shrinking channels from 10 μm in the 1970s to a few nanometres today (FinFET and gate-all-around shapes) puts $10^{10}$–$10^{11}$ transistors on a chip. The bipolar junction transistor (1947–48), two back-to-back junctions, came first.

## Heterostructures, LEDs and lasers

**Heterostructures.** Junctions between **different** semiconductors grown atom-layer by atom-layer (GaAs/AlGaAs, InGaN/GaN) have band offsets that trap carriers. A thin layer of a smaller-gap material forms a **quantum well**, where motion across the layer is quantised into subbands, like a particle in a box ([*One Dimensional Problems*](/mechanics/one-dimensional-problems/)):

$$
E_n = \frac{\hbar^2\pi^2n^2}{2m^*L^2} .
$$

Modulation doping gives ultra-clean 2D electron gases, used in high-electron-mobility transistors. Kroemer and Alferov shared the 2000 Nobel Prize for heterostructures.

**LEDs.** In a forward-biased direct-gap junction, injected electrons and holes recombine and emit photons with $\hbar\omega\approx E_g$. InGaN quantum wells finally gave efficient **blue** light (Akasaki, Amano and Nakamura); blue plus a yellow phosphor makes white LED lighting.

**Lasers.** At high current the junction reaches **population inversion**: the electron and hole quasi-Fermi levels are separated by more than the gap (the Bernard–Duraffourg condition), so stimulated emission beats absorption. Cleaved crystal faces act as mirrors. Double heterostructures trap both carriers and light, allowing continuous operation at room temperature; quantum-well and quantum-cascade lasers (using transitions between subbands, in the mid-infrared) extend the idea. They carry the internet through optical fibres.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Built-in potential $e\phi_0=k_BT\ln(N_aN_d/n_i^2)$; depletion width $\propto\sqrt{\phi_0-V}$.
2. Shockley diode $I=I_s(e^{eV/k_BT}-1)$: 60 mV per decade forward, tiny reverse current.
3. Solar cells separate light-made pairs in the junction field; one junction is capped near 33%.
4. Schottky barriers rectify with majority carriers; the MOSFET gate controls a 2D inversion channel.
5. Heterostructures trap carriers: quantum wells, HEMTs, blue LEDs, diode and cascade lasers.

</div>
