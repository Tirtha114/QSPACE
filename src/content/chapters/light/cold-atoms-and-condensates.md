---
title: "Cold Atoms and Condensates"
key: "Cold Atoms and Condensates"
part: "light"
order: 6
summary: "Cooling a gas to a billionth of a degree with light and evaporation, Bose–Einstein condensation, the Gross–Pitaevskii equation, vortices, tunable interactions, Fermi gases and crystals made of light."
plain: "Shine laser light on a gas from all sides, tuned just right, and the atoms get colder, not warmer. With a second trick, letting the hottest ones escape, you reach a few billionths of a degree above absolute zero. There the atoms stop behaving as individuals. Millions of them merge into a single wave that you can photograph. This gas flows without friction, and it can be made to imitate solids, magnets and even the early universe."
refs: ["C. J. Pethick and H. Smith, *Bose–Einstein Condensation in Dilute Gases*, 2nd ed. (Cambridge, 2008)", "M. H. Anderson et al., Science 269, 198 (1995)", "I. Bloch, J. Dalibard and W. Zwerger, Rev. Mod. Phys. 80, 885 (2008)"]
labs: ["bec_lab"]
minutes: 7
---
## Cooling with light

Temperature is motion. Air molecules in your room move at 500 m/s. To get a gas cold you must slow its atoms down, and light can do it, because each photon carries momentum $\hbar k$.

When an atom absorbs a photon it is pushed along the beam. Then it gives off a photon in a random direction, which averages to nothing. One kick is tiny: a rubidium atom changes its speed by 5.9 mm/s. But it can take ten million kicks a second, an acceleration of thousands of $g$.

How do you make sure that light only brakes? Tune the laser slightly **below** the resonance. An atom that runs toward the beam sees the light shifted up by the Doppler effect, into resonance, and is slowed. One that runs away sees it shifted further off, and is left alone. With six beams, from all directions, the atom feels a friction force wherever it goes. This is **optical molasses**.

The random kicks from emission heat a little, and the balance gives the **Doppler limit**

$$
T_D = \frac{\hbar\Gamma}{2k_B},
$$

where $\Gamma$ is the width of the transition. For rubidium it is 146 µK. To everyone's surprise the first careful measurements were **colder**. The reason is a subtler process with the atom's magnetic sublevels, called Sisyphus cooling: the atom keeps climbing hills and is put back into the valley. Its limit is near the recoil temperature, below 1 µK.

## Trapping and evaporation

Add a magnetic field that grows from the centre outward, and the light pressure also pushes the atoms to the middle: a **magneto-optical trap**. A glowing ball of a billion atoms hangs in the vacuum.

For the last step the light must go off, since even single photons are too hot. The atoms sit in a magnetic or optical trap. Now lower its rim slowly. The hottest atoms escape, the rest collide and settle at a lower temperature. This is how a cup of tea cools. You lose 99.9% of the atoms and gain a factor of a thousand in temperature.

## Bose–Einstein condensation

As the gas cools, each atom's thermal wavelength $\lambda_T = h/\sqrt{2\pi mk_BT}$ grows. When it reaches the distance between atoms, the waves overlap. For a uniform gas of bosons the condition is

$$
n\lambda_T^3 = \zeta(3/2) = 2.612 .
$$

Below this point a finite share of all atoms gathers in the single lowest state,

$$
\frac{N_0}{N} = 1-\left(\frac{T}{T_c}\right)^{3/2}\ \text{(box)},\qquad \frac{N_0}{N} = 1-\left(\frac{T}{T_c}\right)^{3}\ \text{(harmonic trap)},
$$

and in a trap $k_BT_c = 0.94\,\hbar\bar\omega N^{1/3}$ with the mean trap frequency $\bar\omega$. For $10^5$ rubidium atoms at 100 Hz, $T_c\approx210$ nK.

No attraction is needed for this. It is pure counting ([*Quantum Statistical Mechanics*](/light/quantum-statistical-mechanics/)). Einstein predicted it in 1925. On 5 June 1995 Eric Cornell and Carl Wieman in Boulder saw it: they switched off the trap, let the cloud fly apart, took its picture, and out of a broad hill of warm atoms rose a sharp peak.

## One wave for a million atoms

All condensed atoms share one wavefunction $\Psi(\vec r,t)$ with $|\Psi|^2$ equal to the density. Each feels the average push of the others, which gives the **Gross–Pitaevskii equation**

$$
i\hbar\frac{\partial\Psi}{\partial t} = \left(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)+g|\Psi|^2\right)\Psi,\qquad g = \frac{4\pi\hbar^2a}{m},
$$

with the scattering length $a$ (5.3 nm for rubidium). Three consequences:

- **Interference.** Let two condensates overlap and you see stripes in the density: matter waves, visible on a photo.
- **Superfluidity.** The speed of sound is $c = \sqrt{gn/m}$, some mm/s. An object that moves more slowly than this cannot create any disturbance and feels no friction.
- **Quantised vortices.** The velocity is $\vec v = (\hbar/m)\nabla\varphi$, so the flow around any loop is a whole number of $h/m$. Stir the condensate and it does not turn as a whole. It fills with a regular lattice of tiny whirls.

## A knob for the interaction

Some pairs of atoms can almost bind in another spin state. A magnetic field shifts this molecular state through zero energy, and the scattering length blows up:

$$
a(B) = a_{bg}\left(1-\frac{\Delta}{B-B_0}\right) .
$$

This is a **Feshbach resonance**. With one knob you can make the atoms repel, attract, or ignore each other. With attraction a condensate collapses and explodes, which the experimenters named a "Bosenova".

**Fermions** cannot condense one by one. In a gas of ⁶Li or ⁴⁰K with two spin states they first pair up. On one side of the resonance the pairs are small molecules, which condense like bosons. On the other side they are large, overlapping Cooper pairs, as in a superconductor. In between, the change is smooth, the **BEC–BCS crossover**. Right on the resonance the only length left is the distance between atoms, and the gas becomes universal: neutron matter at the same scaled density behaves in the same way.

## Crystals of light

Two laser beams that run against each other make a standing wave, and atoms collect in its bright or dark places. In three dimensions this is an **optical lattice**: a perfect crystal with no flaws, whose depth you change with a knob. Atoms hop between neighbouring sites with an energy $J$ and repel each other on the same site with $U$: the **Hubbard model**, which nobody can solve on a computer for large systems.

For bosons there is a sharp transition. If $J$ wins, each atom is spread over the whole lattice, a superfluid. If $U$ wins, exactly one sits on each site, a **Mott insulator**. Markus Greiner and colleagues watched this change in 2002. Today microscopes see every single atom in such a lattice. Fermions in the same set-up show the antiferromagnetic order of cuprates, and may tell us how those superconduct. This is Feynman's idea of [*Quantum Simulation*](/information/quantum-simulation/) at work.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Light tuned below resonance brakes atoms; the Doppler limit is $\hbar\Gamma/2k_B$.
2. Evaporation does the rest, down to nanokelvins.
3. Condensation sets in at $n\lambda_T^3=2.612$: a macroscopic share of the atoms in one state.
4. The condensate obeys the Gross–Pitaevskii equation, flows without friction and turns only through quantised vortices.
5. Feshbach resonances tune the interaction, and optical lattices turn the gas into a model of a solid.

</div>
