---
title: "Lasers"
key: "Lasers"
part: "light"
order: 5
summary: "How light is amplified by stimulated emission: Einstein's coefficients, why two levels are not enough, the rate equations and threshold, cavities and linewidth, short pulses, and the main types of laser."
plain: "A lamp is like a crowd in which everybody talks. A laser is like a choir: all photons have the same colour, the same direction and the same beat. This works because light can persuade an excited atom to give off a photon that is an exact copy. Put many excited atoms between two mirrors, and one photon grows into an avalanche. Lasers now read your groceries, carry the internet, cut steel, mend eyes and keep the best clocks."
refs: ["A. E. Siegman, *Lasers* (University Science Books, 1986)", "T. H. Maiman, Nature 187, 493 (1960)", "A. L. Schawlow and C. H. Townes, Phys. Rev. 112, 1940 (1958)"]
labs: ["laser_lab"]
minutes: 6
---
## Three things light can do to an atom

An atom has a lower level 1 and an upper level 2 with $E_2-E_1 = h\nu$. Einstein listed three processes in 1917:

- **Absorption.** A photon is swallowed and the atom goes up. Rate: $B_{12}\,u(\nu)\,N_1$.
- **Spontaneous emission.** The atom falls down by itself and gives off a photon in a random direction. Rate: $A\,N_2$.
- **Stimulated emission.** A passing photon makes the excited atom give off a second one, identical to the first in colour, direction, polarisation and phase. Rate: $B_{21}\,u(\nu)\,N_2$.

In thermal equilibrium the rates must balance, and the light must follow Planck's law. This fixes

$$
B_{12} = B_{21}\equiv B\quad(\text{equal degeneracies}),\qquad \frac AB = \frac{8\pi h\nu^3}{c^3} .
$$

So absorption and stimulated emission are equally strong. Which one wins depends only on where more atoms are. And because $A\propto\nu^3$, spontaneous emission is a nuisance for visible light and hopeless for X-rays, but negligible for microwaves. That is why the microwave version, the **maser**, came first, in 1954.

## Population inversion

Light that passes through the gas grows or fades as

$$
\frac{dI}{dz} = \sigma\,(N_2-N_1)\,I ,
$$

with the cross section $\sigma$. To amplify, you need $N_2>N_1$: more atoms up than down, a **population inversion**. In thermal equilibrium $N_2/N_1 = e^{-h\nu/k_BT}<1$, so no lamp can do it, however hot.

Can you reach it by pumping light into the two levels? No. The best you can do is $N_2=N_1$, where the gas becomes transparent. You need more levels.

- **Three levels** (ruby): pump from 1 to 3, a quick fall to the long-lived level 2, and laser action from 2 to 1. More than half of all atoms must be lifted out of the ground state.
- **Four levels** (neodymium, helium–neon): the lower laser level 1 lies above the ground state 0 and empties at once. Then $N_1\approx0$, and even a few excited atoms give an inversion.

## Rate equations and threshold

Put the medium between two mirrors. Let $N$ be the inversion of a four-level laser and $n$ the number of photons in the cavity. Atoms are pumped at a rate $R$, live for a time $\tau$, and are used up by stimulated emission. Photons are made by the atoms and leak out within a time $\tau_c$:

$$
\frac{dN}{dt} = R-\frac N\tau-GNn,\qquad \frac{dn}{dt} = GNn-\frac{n}{\tau_c}+\beta\frac N\tau .
$$

The last term is the small share $\beta$ of the spontaneous light that goes into the laser mode. It provides the first photon.

Leave it out and look for steady states. Either $n=0$, or the gain equals the loss, $GN = 1/\tau_c$. So above **threshold** the inversion is **clamped** at $N_{th} = 1/G\tau_c$, however hard you pump. All extra energy goes into light:

$$
n = \tau_c\,(R-R_{th}),\qquad R_{th} = \frac{N_{th}}{\tau} .
$$

Below threshold the device is a feeble lamp. Above it the output rises in a straight line. The change is sharp, like a phase transition, with the light field as order parameter.

If you switch the pump on suddenly, the light does not rise smoothly. It spikes and rings, because atoms and photons chase each other like hares and foxes. These are **relaxation oscillations** with $\omega\approx\sqrt{(r-1)/\tau\tau_c}$ where $r = R/R_{th}$.

## The cavity and the colour

Between mirrors at a distance $L$, only waves that fit in are allowed: $\nu_m = m\,c/2L$. For $L=30$ cm they are 500 MHz apart. The gain curve of the medium is usually wider, so several of these **modes** can run together. To get a single one, make the cavity short or add a filter.

How sharp can one line be? Each spontaneous photon gives the phase of the field a tiny random kick. Schawlow and Townes found the limit

$$
\Delta\nu = \frac{4\pi h\nu\,(\Delta\nu_c)^2}{P},
$$

with the width $\Delta\nu_c$ of the empty cavity and the power $P$. (Here $\Delta\nu_c$ is the half width.) It is often far below 1 Hz. In practice trembling mirrors decide. The best lasers today have a width of about 5 mHz on $2\times10^{14}$ Hz.

## Short pulses

Force thousands of modes to swing in step, and they add up at one moment and cancel at all others. The laser then gives a train of flashes. This is **mode locking**. Uncertainty sets the length: a pulse of duration $\Delta t$ needs a spectrum of width $\Delta\nu\gtrsim0.44/\Delta t$. Titanium–sapphire covers a third of the visible range and reaches 5 femtoseconds, two swings of the field.

Seen as a spectrum, such a train is a **frequency comb**: a million sharp lines at exactly equal distances. It links optical frequencies to a radio clock, and so you can **count** the swings of light. This earned Hänsch and Hall the Nobel Prize in 2005. Stronger pulses, made by stretching, amplifying and compressing (Strickland and Mourou, Nobel Prize 2018), are used in eye surgery every day.

## A small zoo

| Laser | Wavelength | Where you meet it |
|---|---|---|
| Helium–neon | 632.8 nm | teaching labs |
| Diode (GaN, GaAs, InP) | 405 nm to 1.6 µm | internet, printers, pointers |
| Nd:YAG | 1064 nm, doubled 532 nm | cutting, medicine |
| CO₂ | 10.6 µm | cutting steel and plastic |
| Fibre (Yb) | 1.07 µm | welding, tens of kilowatts |
| Ti:sapphire | 700 to 1000 nm | ultrashort pulses |
| Free-electron | THz to X-rays | films of molecules in motion |

<div class="takeaways">
<h6>Key takeaways</h6>

1. Stimulated emission copies photons; it is exactly as strong as absorption.
2. Amplification needs $N_2>N_1$, which takes at least three levels.
3. Above threshold the inversion is clamped and the output grows linearly with the pump.
4. The cavity picks frequencies $m\,c/2L$; spontaneous emission sets the smallest linewidth.
5. Locking modes together gives femtosecond pulses and frequency combs.

</div>
