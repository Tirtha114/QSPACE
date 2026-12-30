---
title: "Quantum Sensing and Atomic Clocks"
key: "Quantum Sensing and Atomic Clocks"
part: "light"
order: 7
summary: "Using fragile quantum states as measuring tools: Ramsey's method and atomic clocks, the standard quantum limit and Heisenberg scaling, atom interferometers, diamond spins, and seeing an object without touching it."
plain: "The great weakness of quantum states is that the slightest disturbance changes them. Turn this around, and you have the best sensors ever built. Atoms keep time so well that a clock would be off by less than a second over the age of the universe. Other sensors feel the magnetism of a single nerve, or the pull of a hill. One experiment can even find out that a bomb is live without a single photon ever touching it."
refs: ["C. L. Degen, F. Reinhard and P. Cappellaro, Rev. Mod. Phys. 89, 035002 (2017)", "A. D. Ludlow et al., Rev. Mod. Phys. 87, 637 (2015)", "V. Giovannetti, S. Lloyd and L. Maccone, Nat. Photon. 5, 222 (2011)", "A. C. Elitzur and L. Vaidman, Found. Phys. 23, 987 (1993)"]
labs: ["clock_lab", "bomb_lab"]
minutes: 7
---
## The recipe: prepare, wait, read

Every quantum sensor works in the same three steps, invented by Norman Ramsey in 1949.

1. **Prepare.** A $\pi/2$ pulse turns a two-level system from $|0\rangle$ into $\tfrac{1}{\sqrt2}(|0\rangle+|1\rangle)$, an arrow on the equator of the Bloch sphere.
2. **Wait** for a time $T$. The arrow turns by an angle $\phi = \delta\,T$, where $\delta$ is the difference between the system's own frequency and that of your oscillator. Anything that shifts the levels shows up here: a magnetic field, gravity, acceleration.
3. **Read.** A second $\pi/2$ pulse turns the angle into a population,

$$
P_1 = \tfrac12\big(1+\cos\delta T\big) .
$$

Sweep the frequency and you see **Ramsey fringes** with a width of $1/2T$. The longer you wait, the finer the ruler. With $T=1$ s the fringes are half a hertz wide, whatever the pulses look like.

## Atomic clocks

A clock needs something that swings and something that counts. A pendulum depends on its length, a quartz on how it was cut. But every caesium atom in the universe is the same. Since 1967 the second has been defined as 9 192 631 770 swings of the microwave between two hyperfine levels of caesium-133.

In a **fountain clock** a ball of cold atoms is thrown upward. It passes the microwave cavity on the way up and again, half a second later, on the way down: a Ramsey experiment with $T\approx0.5$ s. Its accuracy is about $10^{-16}$, a second in 300 million years.

Better clocks swing faster. **Optical clocks** use strontium, ytterbium or aluminium ions at $4\times10^{14}$ to $10^{15}$ Hz, with a frequency comb as the clockwork. They have reached $10^{-18}$ and below, better than one second in the age of the universe. At this level you must know the height of your clock to a centimetre, since time runs faster higher up, by $gh/c^2 = 1.1\times10^{-16}$ per metre. Clocks have become altimeters.

Without atomic clocks there would be no satellite navigation. A nanosecond of error is 30 cm on the ground, and the clocks on board must be corrected for relativity by 38 µs a day.

## How precise can it be?

Read out $N$ independent atoms. Each gives 0 or 1 by chance, so the average has a spread of $\sqrt{P(1-P)/N}$. For the phase this means

$$
\Delta\phi = \frac{1}{\sqrt N}\qquad\text{(standard quantum limit)} .
$$

A hundred times more atoms make it ten times better. **Entanglement** can do more. Prepare all atoms together in $\tfrac{1}{\sqrt2}(|00\dots0\rangle+|11\dots1\rangle)$. The phase then runs $N$ times as fast, $N\phi$, and

$$
\Delta\phi = \frac1N\qquad\text{(Heisenberg limit)} .
$$

It is a hard bargain. Such a state is also $N$ times as sensitive to noise, and losing one atom ruins it. In practice **spin squeezing** is the better compromise: reduce the noise in the direction you read, and accept more in the other. Optical clocks have gained a factor of a few in this way. The same trick with squeezed light has widened the reach of gravitational-wave detectors.

## Atoms as rulers for gravity

Split the wave of a cold atom with laser light, let the two halves fall along different paths, and bring them together again. In a gravitational field the phase difference is

$$
\Delta\phi = k_{\rm eff}\,g\,T^2 ,
$$

where $k_{\rm eff}$ is the momentum kick in units of ħ, about $1.6\times10^7\ \mathrm{m^{-1}}$. With $T = 0.1$ s this is 1.6 million radians, so a millionth of $g$ is easy and a billionth is routine. Such instruments look for groundwater, cavities and volcano chambers, and steer submarines without satellites.

## A single spin in diamond

Replace one carbon atom in diamond by nitrogen and leave its neighbour out. This **nitrogen–vacancy centre** holds an electron spin that keeps its phase for milliseconds at room temperature. Green light prepares it, and red light reads it, since the state $m_s=0$ shines brighter. A magnetic field shifts its levels by 28 GHz per tesla.

Put such a diamond on the tip of a microscope and you can map fields with a resolution of some 10 nm: vortices in superconductors, bits on a disk, single molecules. Diamonds a few nanometres in size are used as thermometers inside living cells.

## Finding out without touching

Can you learn that something is there without interacting with it at all? In 1993 Avshalom Elitzur and Lev Vaidman told it as a story. Some bombs explode if a single photon touches them. Others are duds and let the photon pass. How can you find a live one that has not exploded?

Put the bomb into one arm of an interferometer that is adjusted so that the output D stays dark. A dud changes nothing, and D never clicks. A live bomb acts like a detector. In half of the cases it explodes. In the other half the photon went the other way, but now there is no interference any more, and at the second mirror it goes to D with probability $\tfrac12$. So

$$
P(\text{explode}) = \tfrac12,\qquad P(D) = \tfrac14,\qquad P(\text{no information}) = \tfrac14 .
$$

Whenever D clicks, there **is** a live bomb, and it is intact. The photon found it without going there.

You can do much better by using the **quantum Zeno effect**. Let the photon come by $N$ times, and turn its polarisation by $90^\circ/N$ in each round. If a live bomb watches one of the two paths, each round throws the photon back to the start with probability $\cos^2(\pi/2N)$. After $N$ rounds the bomb is found intact with probability

$$
P = \cos^{2N}\!\left(\frac{\pi}{2N}\right)\approx1-\frac{\pi^2}{4N} .
$$

For $N=25$ that is 90%, and it can come as close to 1 as you like. The idea is used in "interaction-free" imaging of things that light would damage.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Prepare a superposition, wait, read: the phase $\delta T$ is the signal.
2. Atomic clocks count the swings of identical atoms; the best are off by less than a second in the age of the universe.
3. Independent particles give $1/\sqrt N$, entangled ones up to $1/N$.
4. Atom interferometers measure $g$ through $k_{\rm eff}gT^2$; diamond spins map fields on the nanoscale.
5. An object can be detected without a photon touching it, with a probability as close to 1 as you like.

</div>
