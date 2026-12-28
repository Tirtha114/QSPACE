---
title: "Spintronics and Magnetic Recording"
key: "Spintronics and Magnetic Recording"
part: "magnetism"
order: 9
summary: "Spin-polarised currents, giant and tunnelling magnetoresistance, spin-transfer and spin–orbit torques, MRAM, spin Hall effects, skyrmions, antiferromagnetic spintronics, and how hard disks work."
plain: "Electrons carry spin as well as charge. In a magnet, spin-up and spin-down electrons flow differently, so the resistance of a stack of magnetic layers depends on whether their magnetisations point the same way. That effect made hard-disk read heads sensitive enough for the data explosion. Run the idea backwards and a spin-polarised current can flip a magnet without any magnetic field: the basis of magnetic memory chips."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 14", "I. Žutić, J. Fabian and S. Das Sarma, 'Spintronics: fundamentals and applications', Rev. Mod. Phys. 76, 323 (2004)"]
labs: ["spintronics_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=spintronics-and-magnetic-recording"
---
## Spin-polarised currents

**Two currents in parallel.** In a ferromagnetic metal, majority-spin and minority-spin electrons have different densities of states and scattering rates at the Fermi level. Because flipping spin is slow, they carry current in **parallel channels** (Mott's two-current model). The current's **spin polarisation** is

$$
P = \frac{\sigma_\uparrow - \sigma_\downarrow}{\sigma_\uparrow + \sigma_\downarrow} .
$$

**Spin diffusion.** Spin-polarised electrons pushed into a non-magnetic metal keep their spin for a while; the extra spin decays over the **spin-diffusion length**

$$
\lambda_{sf} = \sqrt{D\tau_{sf}},
$$

($D$ the diffusion constant, $\tau_{sf}$ the spin-flip time): hundreds of nanometres in copper and aluminium, micrometres in graphene.

## Giant magnetoresistance

**The effect.** In a stack of two ferromagnetic layers separated by a nanometre of copper (a "spin valve"), the resistance is **low** when the two magnetisations are parallel and **high** when antiparallel. Fert and Grünberg found changes of tens of per cent in 1988 (**GMR**, Nobel 2007).

**Why.** In the parallel state, one spin channel passes both layers easily and short-circuits the other. In the antiparallel state, each channel is blocked in one of the layers.

**The resistor model.** Give each channel resistance $r$ in a layer where it is the majority and $R$ where it is the minority. Parallel: one channel has $2r$, the other $2R$, in parallel: $R_P = \frac{2rR}{r + R}$. Antiparallel: both channels have $r + R$: $R_{AP} = \frac{r + R}2$. So

$$
\frac{\Delta R}{R_P} = \frac{R_{AP} - R_P}{R_P} = \frac{(R - r)^2}{4rR} .
$$

Within a decade, GMR spin valves, one layer pinned by exchange bias and the other free to follow the disk's field, replaced older read heads and multiplied storage density.

## Tunnelling magnetoresistance

Replace the copper spacer by a thin **insulating barrier**. Electrons now tunnel, and the tunnelling rate depends on the densities of states of each spin on both sides. Jullière's model gives

$$
\text{TMR} = \frac{R_{AP} - R_P}{R_P} = \frac{2P_1P_2}{1 - P_1P_2},
$$

with $P_1, P_2$ the spin polarisations of the two electrodes. *Check:* fully polarised electrodes ($P = 1$) give infinite TMR: no antiparallel current at all. ✓

With amorphous Al$_2$O$_3$ barriers TMR reached about 70% at room temperature. **Crystalline MgO barriers** act as a filter, passing only states of one symmetry that are almost fully spin-polarised in iron and CoFe, giving **over 600%** (Butler; Parkin; Yuasa, 2004). Magnetic tunnel junctions read every modern hard disk and store the bits of MRAM.

## Writing with current: spin torques

**Spin-transfer torque.** Angular momentum is conserved. A spin-polarised current entering a thin "free" layer whose magnetisation points another way hands over its sideways spin, twisting the layer's magnetisation (Slonczewski; Berger, 1996). In the LLG equation ([*Spin Waves and Magnetic Resonance*](/magnetism/spin-waves-and-magnetic-resonance/)) it adds

$$
\frac{d\mathbf m}{dt}\Big|_{\rm STT} = -\frac{\gamma\hbar\eta J}{2eM_st}\,\mathbf m\times(\mathbf m\times\mathbf p),
$$

where $\mathbf p$ is the current's spin direction, $J$ the current density, $\eta$ an efficiency and $t$ the layer thickness. At $10^{10}$–$10^{11}$ A/m² it can **reverse** the magnetisation, or drive steady precession (spin-torque oscillators). **STT-MRAM**, fast and non-volatile, entered production in the late 2010s.

**Spin–orbit torque.** A charge current in a heavy metal (Pt, Ta, W) creates a sideways spin current through the **spin Hall effect** (efficiency, the "spin Hall angle", 0.1–0.3). Injected into an adjacent magnet it switches it, keeping the write current separate from the read path. The reverse process, the inverse spin Hall effect, turns spin currents into voltages, detecting **spin pumping** from a precessing magnet and the **spin Seebeck effect** (spin currents driven by heat).

**Skyrmions.** Interfacial Dzyaloshinskii–Moriya interactions ([*Exchange Interactions*](/magnetism/exchange-interactions/)) in the same stacks stabilise **skyrmions**: tiny, particle-like whirls of magnetisation that currents can push along tracks ("racetrack memory").

## Beyond ferromagnets

- **Antiferromagnetic spintronics.** Antiferromagnets make no stray field, ignore external fields and resonate at terahertz. Their ordering direction (the Néel vector) can be switched electrically (CuMnAs, Mn$_2$Au) and read by magnetoresistance; in **altermagnets** (RuO$_2$, MnTe) the bands themselves are spin-split without any net magnetisation.
- **Semiconductor spintronics**: dilute magnetic semiconductors like (Ga,Mn)As (Curie temperatures up to about 200 K), the Datta–Das spin-transistor concept, and spin qubits.
- **Magnonics**: spin waves for low-power logic.

## How hard disks work

A hard disk stores bits in a film of CoCrPt grains about 8 nm across. An inductive head writes by producing a strong local field; a TMR sensor reads, flying about 2 nm above the spinning disk.

**The recording trilemma.**
1. More bits need **smaller grains**.
2. Smaller grains need **higher anisotropy** to stay stable for years ($KV/k_BT\gtrsim60$, [*Micromagnetism, Domains and Hysteresis*](/magnetism/micromagnetism-domains-and-hysteresis/)).
3. Higher anisotropy needs **stronger write fields** than heads can produce.

**Responses:** perpendicular recording (2005), shingled recording, **heat-assisted magnetic recording** (a laser briefly heats FePt grains near their Curie temperature so they can be written) and microwave-assisted recording.

Areal density rose from 2 kbit per square inch (IBM, 1956) to over 1 Tbit per square inch: a factor of $10^9$. Hard disks still hold most of the world's data in data centres.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Two-current model; spin-diffusion lengths from nanometres to micrometres.
2. GMR: parallel vs antiparallel layers, $\Delta R/R_P=(R-r)^2/4rR$ in the resistor model.
3. TMR (Jullière) $=2P_1P_2/(1-P_1P_2)$; MgO barriers give over 600%.
4. Spin-transfer and spin–orbit (spin Hall) torques switch magnets electrically: MRAM, skyrmion racetracks.
5. Recording trilemma: grain size vs anisotropy vs writability; perpendicular and heat-assisted recording.

</div>
