---
title: "Quantum Statistical Mechanics"
key: "Quantum Statistical Mechanics"
part: "light"
order: 2
summary: "How many quantum particles share energy: the Boltzmann factor and the partition function, why identical particles count differently, the Fermi–Dirac and Bose–Einstein distributions, and the three great quantum gases."
plain: "A glass of water contains more molecules than there are glasses of water in all the oceans. Nobody can follow them one by one. Statistics comes to the rescue: with so many, the average is practically certain. Quantum physics adds one change. Identical particles cannot be told apart, and this changes how you count. Electrons refuse to share a place, photons love to. From this follow the stiffness of metals, the light of a lamp, and matter near absolute zero."
refs: ["R. K. Pathria and P. D. Beale, *Statistical Mechanics*, 4th ed. (Academic Press, 2021)", "L. D. Landau and E. M. Lifshitz, *Statistical Physics*, Part 1 (Butterworth-Heinemann, 1980)", "S. N. Bose, Z. Phys. 26, 178 (1924)"]
labs: ["statistics_lab"]
minutes: 6
---
## Entropy and the Boltzmann factor

An isolated system with energy $E$ can be in any of $\Omega(E)$ quantum states. The basic assumption is that all of them are equally likely. Its **entropy** is

$$
S = k_B\ln\Omega .
$$

Put a small system in contact with a large bath at temperature $T$. If the small one takes energy $E_i$, the bath has that much less, and its number of states falls by the factor $e^{-E_i/k_BT}$. So the probability of finding the small system in state $i$ is

$$
p_i = \frac{e^{-E_i/k_BT}}{Z},\qquad Z = \sum_ie^{-E_i/k_BT} .
$$

$Z$ is the **partition function**. Everything else follows from it: the free energy $F=-k_BT\ln Z$, the average energy $\langle E\rangle = -\partial\ln Z/\partial\beta$ with $\beta = 1/k_BT$, and the entropy $S=-\partial F/\partial T$.

A handy number: at room temperature $k_BT = 25.9$ meV. States much higher than that are practically empty.

In the language of density matrices, $\rho = e^{-\beta H}/Z$. Of all states with a given average energy, this one has the largest entropy.

## Two examples: a spin and an oscillator

**A two-level system** with a gap $\Delta$ has $Z = 1+e^{-\beta\Delta}$ and

$$
\langle E\rangle = \frac{\Delta}{e^{\beta\Delta}+1},\qquad C = k_B\left(\frac{\Delta}{k_BT}\right)^2\frac{e^{\Delta/k_BT}}{(e^{\Delta/k_BT}+1)^2} .
$$

The heat capacity has a hump near $k_BT\approx0.42\,\Delta$ and vanishes on both sides: when it is cold nothing can be excited, and when it is hot both levels are equally full. This **Schottky anomaly** is a quick way to spot a hidden gap.

**An oscillator** with quantum $\hbar\omega$ gives Planck's result,

$$
\langle E\rangle = \hbar\omega\left(\tfrac12+\frac{1}{e^{\hbar\omega/k_BT}-1}\right) .
$$

At high temperature $\langle E\rangle\to k_BT$, the classical value. At low temperature the oscillator freezes. That is why hydrogen gas has a heat capacity of $\tfrac52R$ at room temperature and not $\tfrac72R$: its vibration, with a quantum of 0.52 eV, is asleep.

## Counting identical particles

Two particles, two boxes. How many arrangements are there?

- **Distinguishable** particles: 4 (AB|–, –|AB, A|B, B|A).
- **Bosons**: 3. Exchanging the two gives nothing new, so A|B and B|A are one state.
- **Fermions**: 1. Both in one box is forbidden.

So with bosons, "both together" has probability $\tfrac23$ against $\tfrac12$ classically. They bunch. Fermions avoid each other. No force is involved, only counting. The reason lies in [*Identical Particles*](/mechanics/identical-particles/).

## The two distributions

Let the number of particles vary and fix its average with a **chemical potential** $\mu$. Each single-particle state with energy $\varepsilon$ can then be treated on its own. Its partition function is a sum over how many particles it holds, $\sum_ne^{-n(\varepsilon-\mu)/k_BT}$.

For fermions $n$ is 0 or 1. For bosons $n = 0,1,2,\dots$ The average occupation is

$$
f_{\rm FD}(\varepsilon) = \frac{1}{e^{(\varepsilon-\mu)/k_BT}+1},\qquad
f_{\rm BE}(\varepsilon) = \frac{1}{e^{(\varepsilon-\mu)/k_BT}-1} .
$$

One sign makes the whole difference. The Fermi–Dirac function never exceeds 1. The Bose–Einstein function can be as large as you like, and it needs $\mu$ to lie below the lowest level. When $\varepsilon-\mu\gg k_BT$ both become the Boltzmann factor $e^{-(\varepsilon-\mu)/k_BT}$: with many empty states, nobody meets anybody, and the statistics do not matter.

When does it matter? Compare the distance between particles with their **thermal wavelength**

$$
\lambda_T = \frac{h}{\sqrt{2\pi mk_BT}} .
$$

If $n\lambda_T^3\gtrsim1$, the waves overlap and quantum statistics take over. For air it is $10^{-7}$. For electrons in copper it is several thousand.

## Three great quantum gases

**Electrons in a metal.** At $T=0$ all states are filled up to the Fermi energy $E_F = \tfrac{\hbar^2}{2m}(3\pi^2n)^{2/3}$, several eV. Heating changes only a thin layer of thickness $k_BT$ at the top. The heat capacity is linear in $T$, and the gas presses outward even at absolute zero. This **degeneracy pressure** also holds up white dwarf stars.

**Photons in an oven.** Photons can be made and absorbed freely, so their number is not fixed and $\mu=0$. Multiply $f_{\rm BE}$ by the number of modes and by $h\nu$ and you have Planck's law, $u\propto T^4$.

**Atoms near absolute zero.** For bosons with a fixed number, $\mu$ rises as you cool. It cannot pass the lowest level. Below a critical temperature,

$$
T_c = \frac{2\pi\hbar^2}{mk_B}\left(\frac{n}{2.612}\right)^{2/3},
$$

the excited states cannot hold all the atoms any more, and the rest collects in the single lowest state. This is **Bose–Einstein condensation**, the subject of [*Cold Atoms and Condensates*](/light/cold-atoms-and-condensates/).

## Fluctuations

Averages are not everything. The spread of the energy is tied to the heat capacity,

$$
\langle E^2\rangle-\langle E\rangle^2 = k_BT^2C .
$$

Relative to the average it falls as $1/\sqrt N$, which is why thermodynamics looks so certain for large things.

For a single state the spread of the occupation is $\langle\Delta n^2\rangle = f(1\mp f)$, with the minus sign for fermions and the plus sign for bosons. A full fermion state does not fluctuate at all. For bosons with $f\gg1$ the spread is as large as the average itself. In 1909 Einstein read this formula for light as the sum of two parts: $f$ for particles and $f^2$ for waves. It was the first hint that light is both.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $p_i=e^{-E_i/k_BT}/Z$, and $F=-k_BT\ln Z$ gives all of thermodynamics.
2. Identical particles are counted differently: bosons bunch, fermions exclude.
3. $f=1/(e^{(\varepsilon-\mu)/k_BT}\pm1)$, with $+$ for fermions and $-$ for bosons.
4. Quantum statistics matter when $n\lambda_T^3\gtrsim1$.
5. Metals, thermal light and condensates are three faces of the same two formulas.

</div>
