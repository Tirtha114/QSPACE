---
title: "Nuclear Physics"
key: "Nuclear Physics"
part: "light"
order: 8
summary: "The atomic nucleus: its size and binding energy, the liquid-drop formula, the shell model and magic numbers, alpha, beta and gamma decay, and why both fission and fusion release energy."
plain: "At the centre of every atom sits a nucleus, 100,000 times smaller than the atom and holding almost all of its mass. Two forces fight inside it: protons push each other apart, and a much stronger force of very short reach pulls everything together. Iron is the best compromise. Lighter nuclei gain energy by merging, which is what makes the Sun shine. Heavier ones gain by splitting, which is what drives a nuclear power station. Many nuclei are not stable and change, each with its own rhythm."
refs: ["K. S. Krane, *Introductory Nuclear Physics* (Wiley, 1987)", "M. Goeppert Mayer, Phys. Rev. 75, 1969 (1949)", "H. A. Bethe, Phys. Rev. 55, 434 (1939)"]
labs: ["nuclear_lab"]
minutes: 7
---
## Size, mass and binding energy

A nucleus with $Z$ protons and $N$ neutrons has mass number $A = Z+N$. Its radius is

$$
R\approx1.2\ \text{fm}\times A^{1/3} .
$$

So the volume grows in proportion to $A$: nucleons are packed at a constant density, like molecules in a drop of water. That density is $2.3\times10^{17}\ \mathrm{kg/m^3}$. A teaspoon of it would weigh a billion tonnes.

Weigh a nucleus and it is **lighter** than its parts. The difference is the binding energy, by $E=mc^2$:

$$
B(Z,N) = \big[Zm_p+Nm_n-m(Z,N)\big]c^2 .
$$

For helium-4 it is 28.3 MeV, or 7.1 MeV per nucleon: a million times more than a chemical bond. If you plot $B/A$ against $A$, it rises steeply, reaches a flat top of 8.8 MeV near iron and nickel, and then falls slowly to 7.6 MeV at uranium. This one curve explains both the Sun and nuclear power.

## The liquid drop

In 1935 Carl Friedrich von Weizsäcker wrote down a formula with five terms, each with a simple meaning:

$$
B = a_VA-a_SA^{2/3}-a_C\frac{Z(Z-1)}{A^{1/3}}-a_A\frac{(A-2Z)^2}{A}+\delta .
$$

- **Volume**, $a_V = 15.8$ MeV: each nucleon is bound to its neighbours only, so the total is proportional to $A$.
- **Surface**, $a_S = 18.3$ MeV: those at the surface have fewer neighbours.
- **Coulomb**, $a_C = 0.714$ MeV: the protons repel each other, every one with every other.
- **Asymmetry**, $a_A = 23.2$ MeV: Pauli's principle. Protons and neutrons fill separate sets of levels, and an equal number of both is cheapest.
- **Pairing**, $\delta = \pm12\ \text{MeV}/\sqrt A$: even numbers of each are preferred, plus for even–even, minus for odd–odd, zero otherwise.

For iron-56 this gives 491 MeV, and the measured value is 492.3. For a given $A$, the best $Z$ follows from $\partial B/\partial Z = 0$. Light nuclei have $Z\approx N$. Heavy ones need extra neutrons to dilute the charge: lead-208 has 82 protons and 126 neutrons.

## Shells and magic numbers

The drop is smooth, but the data have spikes. Nuclei with 2, 8, 20, 28, 50, 82 or 126 protons or neutrons are especially tightly bound. These are the **magic numbers**.

This looks like the noble gases, so nucleons must have shells as well. But a simple round well gives 2, 8, 20, 40, 70, which goes wrong after 20. In 1949 Maria Goeppert Mayer, and independently Hans Jensen, found what was missing: a strong **spin–orbit coupling**. It splits each level with orbital angular momentum $l$ into $j = l+\tfrac12$, which goes down, and $j = l-\tfrac12$, which goes up. For large $l$ the lower one drops into the shell below and adds its $2j+1$ places: $20+8 = 28$, $40+10 = 50$, and so on. All the magic numbers fall into place.

It also predicts spins. Oxygen-17 is a closed shell of 16 plus one neutron in $1d_{5/2}$, and its spin is $\tfrac52$.

## Three ways to decay

Unstable nuclei decay at random, with a fixed chance per second. This gives $N(t) = N_0e^{-t/\tau}$ and a half-life $t_{1/2} = \tau\ln2$.

**Alpha decay.** A helium nucleus tunnels out through the Coulomb barrier. The rate depends extremely strongly on the energy $Q$. With $Q=4.3$ MeV uranium-238 takes 4.5 billion years. With 8.95 MeV polonium-212 takes 0.3 µs. The logarithm of the half-life is a straight line in $Z/\sqrt Q$, the **Geiger–Nuttall law**. Gamow's explanation is in [*The WKB Approximation*](/mechanics/the-wkb-approximation/).

**Beta decay.** A neutron turns into a proton, $n\to p+e^-+\bar\nu$, or in some nuclei the other way round. The electrons come out with all energies up to a maximum. For years this seemed to break the conservation of energy, until Pauli proposed in 1930 "a desperate remedy": an invisible particle, the neutrino, that carries off the rest. It was detected 26 years later.

**Gamma decay.** An excited nucleus gives off a photon, just as an atom does, but with a million times the energy.

Carbon-14 has a half-life of 5730 years. Living things keep renewing theirs and stop when they die, so the amount that is left dates a mummy.

## Fission

Split uranium-235 into two pieces of about half the size. $B/A$ rises from 7.6 to about 8.5 MeV, so some 200 MeV are set free. A gram gives as much heat as three tonnes of coal.

Why does the nucleus not split by itself? Stretch the drop: the surface grows, which costs energy, and the charges move apart, which gains some. In between is a barrier of about 6 MeV. The drop becomes unstable without any barrier when $Z^2/A\gtrsim50$, and this is one reason why the periodic table ends.

A slow neutron that is caught by U-235 brings 6.5 MeV of pairing and binding energy, enough to pass the barrier. By U-238 it brings only 4.8 MeV, not enough. That is the whole difference between fuel and ballast. Each fission frees 2 to 3 new neutrons, so a **chain reaction** can run. In a reactor exactly one of them goes on. A fraction of 0.65% comes out seconds later, and only because of these can a human being control the process.

## Fusion

At the other end, light nuclei gain even more per kilogram by merging. The Sun turns hydrogen into helium,

$$
4p\to{}^4\mathrm{He}+2e^++2\nu_e+26.7\ \text{MeV} .
$$

The protons must come within a few fm against their repulsion, a barrier of over 1 MeV. At the Sun's centre $k_BT$ is only 1.35 keV. They tunnel, and only the fastest have a real chance. The first step also needs a beta decay during the brief meeting, so an average proton waits nine billion years. This is why the Sun burns slowly and has lasted long enough for life.

On Earth the easiest choice is $d+t\to{}^4\mathrm{He}+n+17.6$ MeV. It needs about 150 million degrees. In December 2022 a laser experiment in California got 1.5 times more energy out of a fuel pellet than the laser light had put in. (The lasers themselves used a hundred times as much.) Large machines with magnetic fields, such as ITER in France, aim at a tenfold gain in steady operation.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $R\approx1.2A^{1/3}$ fm: constant density, like a drop.
2. The binding energy per nucleon peaks near iron at 8.8 MeV; both fusion and fission climb toward it.
3. Five terms of the liquid-drop formula give binding energies to about 1%.
4. Strong spin–orbit coupling explains the magic numbers 2, 8, 20, 28, 50, 82, 126.
5. Alpha decay is tunnelling, beta decay is the weak force, gamma decay is light from the nucleus.

</div>
