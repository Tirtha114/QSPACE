---
title: "Surfaces, Nanostructures and Quantum Transport"
key: "Surfaces, Nanostructures and Quantum Transport"
part: "solid"
order: 16
summary: "Surfaces, work functions and surface states; two-dimensional electron gases and the quantum Hall effect; conductance as transmission (Landauer) and its quantisation; resonant tunnelling; quantum dots and Coulomb blockade."
plain: "When a solid gets small or thin, quantum mechanics shows up in its wiring. Electrons confined to a sheet, a wire or a dot have discrete energy levels. A narrow constriction conducts in exact steps of a universal value, and a tiny island lets electrons through one at a time. In a strong magnetic field a two-dimensional sheet develops a Hall resistance fixed by fundamental constants alone."
refs: ["C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 17–18", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 18", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 22", "S. Datta, *Electronic Transport in Mesoscopic Systems* (Cambridge, 1995)"]
labs: ["qhall_lab", "qdot_lab", "qpc_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=surfaces-nanostructures-and-quantum-transport"
---
## Surfaces

At a surface the crystal's repetition stops. Surface atoms **relax** (their spacings change) and often **reconstruct** into a larger repeating pattern: silicon's (111) face forms the famous 7×7 reconstruction, which the scanning tunnelling microscope first imaged in 1983.

The **work function** $W$ is the energy to pull an electron from the Fermi level out to vacuum. It includes the effect of a dipole layer at the surface, so it depends on which crystal face is exposed (tungsten: 4.3–5.3 eV across faces). Hot metals emit electrons at the **Richardson–Dushman** rate

$$
j = AT^2e^{-W/k_BT} .
$$

**Surface states.** Ending the periodic potential allows electron states that live only at the surface, with energies inside the bulk band gaps. On gold's (111) face such a state forms a 2D electron gas whose ripples scanning tunnelling microscopes can photograph; on topological insulators surface states are **guaranteed** by the bulk's topology ([*Topological Materials*](/materials/topological-materials/)).

## Two-dimensional electrons and the quantum Hall effect

**Electrons in a sheet.** In a quantum well, a transistor's inversion layer or a heterojunction, motion perpendicular to the sheet is quantised. At low density only the lowest level is filled, and the electrons form a **2D electron gas** with a **constant** density of states,

$$
g_{2D} = \frac{m^*}{\pi\hbar^2} .
$$

**In a magnetic field** the energies collapse into Landau levels ([*Fermi Surfaces and Quantum Oscillations*](/solid/fermi-surfaces-and-quantum-oscillations/)), each holding $eB/h$ states per area. The **filling factor** $\nu = nh/eB$ counts how many are full.

**The integer quantum Hall effect** (von Klitzing, 1980). When the Fermi level sits between Landau levels, held there over a range of fields by localised states from disorder, the ordinary resistance drops to **zero** and the Hall resistance locks onto

$$
R_{xy} = \frac{h}{\nu e^2},\qquad \frac{h}{e^2} = 25\,812.807\ \Omega,
$$

with $\nu$ a whole number, reproducible to parts in $10^{10}$ in any sample: it now defines the SI ohm. Fractional plateaus (Tsui, Störmer and Gossard, 1982) come from electron interactions. The topological explanation and edge states are in [*Quantum Hall Effects*](/materials/quantum-hall-effects/); the [*Quantum Hall plateaus*](/materials/quantum-hall-effects/#lab-qhall_lab) lab shows plateaus emerging from disorder-broadened Landau levels.

## Conductance as transmission: Landauer

**A different view of resistance.** Connect two big reservoirs of electrons through a narrow channel. The channel supports a few transverse "modes" (each a 1D subband). A single 1D mode carries a current

$$
I = \frac{e}{h}\,\Delta\mu\quad\text{per spin},
$$

whatever the electrons' speed: faster electrons are fewer (the 1D density of states is $1/hv$), and the speed $v$ cancels. With transmission probability $T_n$ for mode $n$, the conductance is the **Landauer–Büttiker formula**:

$$
G = \frac{2e^2}{h}\sum_nT_n .
$$

**Conductance quantisation.** In a clean ("ballistic") constriction each open mode transmits perfectly, and $G$ rises in **steps of $2e^2/h\approx1/(12.9\ \text{k}\Omega)$** as the channel widens: seen in GaAs point contacts (1988) and in atom-thick gold wires. Even a perfect wire has resistance $h/2e^2N$: it sits at the contacts, where many reservoir modes must squeeze into a few channel modes.

**Resonant tunnelling.** Two barriers in a row transmit perfectly at energies matching quasi-bound states trapped between them (the [*Wave-packet sandbox*](/mechanics/quantum-states-and-schrodinger-equation/#lab-wavepacket_sandbox_lab) lab's double barrier), giving negative differential resistance (Esaki–Tsu diodes). If phase coherence is lost, resistances simply add and Ohm's law returns; if it's kept, they don't.

## Quantum dots and Coulomb blockade

**Charging energy.** Adding one electron to a small island (a **quantum dot**) connected to leads by tunnel barriers costs

$$
E_C = \frac{e^2}{2C},
$$

where $C$ is the island's capacitance. For a 100 nm island this is about 1 meV. If $E_C\gg k_BT$ and the barriers' resistance exceeds $h/e^2$ (so the electron number is well defined), current is **blocked** except at special gate voltages where two charge states have equal energy.

**Coulomb blockade oscillations.** Sweeping the gate voltage gives sharp, evenly spaced conductance peaks, one per added electron. Plotting current against gate and bias voltage gives diamond-shaped blocked regions ("Coulomb diamonds").

**Artificial atoms.** In semiconductor dots the level spacing also matters: the dots fill shells and obey Hund's rules like atoms ([*Atoms and Solids*](/mechanics/atoms-and-solids/)), and the spin of a single trapped electron is a qubit (Loss and DiVincenzo; [*Physical Realisations of Quantum Computers*](/information/physical-realisations-of-quantum-computers/)). Single-electron transistors are the most sensitive charge meters known. Superconducting islands add Josephson tunnelling, leading to charge qubits ([*Superconducting Qubits*](/supercond/superconducting-qubits/)).

Carbon nanotubes (metallic or semiconducting depending on how the sheet is rolled), nanowires and 2D materials realise all these ideas, imaged atom by atom with tunnelling and electron microscopes.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Surfaces relax and reconstruct (Si 7×7); work functions depend on the face; surface states live in bulk gaps.
2. 2D electron gas: constant DOS $m^*/\pi\hbar^2$; quantum Hall plateaus $R_{xy}=h/\nu e^2$ to $10^{-10}$.
3. Landauer: $G=\frac{2e^2}h\sum T_n$; ballistic channels give quantised conductance steps.
4. Double barriers tunnel resonantly; coherent and incoherent resistances add differently.
5. Coulomb blockade when $e^2/2C\gg k_BT$ and barriers exceed $h/e^2$: single-electron transistors and dot qubits.

</div>
