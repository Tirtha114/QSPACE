---
title: "Particle Physics"
key: "Particle Physics"
part: "light"
order: 9
summary: "A tour of the particle world from the experimenter's side: how accelerators and detectors work, how to read an event, resonances and lifetimes, counting neutrino families at LEP, finding the Higgs boson, and what is missing."
plain: "Everything we know is built from about seventeen kinds of particle. To find them, physicists smash protons or electrons together so hard that energy turns into new matter. The new particles live for less than a billionth of a billionth of a second, so nobody sees them. What we see are the tracks and flashes of what they turn into. From millions of such pictures one reads off masses and lifetimes. One famous measurement counted how many kinds of neutrino there are. The answer is three."
refs: ["Particle Data Group, *Review of Particle Physics*, Phys. Rev. D 110, 030001 (2024)", "D. Griffiths, *Introduction to Elementary Particles*, 2nd ed. (Wiley, 2008)", "ALEPH, DELPHI, L3, OPAL and SLD Collaborations, Phys. Rep. 427, 257 (2006)", "ATLAS Collaboration, Phys. Lett. B 716, 1 (2012)"]
labs: ["particle_lab"]
minutes: 7
---
## The cast

**Matter** consists of fermions with spin ½, in three families. Each family has two quarks and two leptons:

| | 1st | 2nd | 3rd | Charge |
|---|---|---|---|---|
| Quarks | up (2.2 MeV) | charm (1.27 GeV) | top (172.6 GeV) | $+\tfrac23$ |
| | down (4.7 MeV) | strange (93 MeV) | bottom (4.18 GeV) | $-\tfrac13$ |
| Leptons | electron (0.511 MeV) | muon (105.7 MeV) | tau (1.777 GeV) | $-1$ |
| | $\nu_e$ | $\nu_\mu$ | $\nu_\tau$ | 0 |

**Forces** are carried by bosons with spin 1: the photon (electromagnetism), eight gluons (strong), and $W^\pm$ (80.4 GeV) and $Z$ (91.2 GeV) (weak). The **Higgs boson** (125 GeV, spin 0) is the ripple of the field that gives the others their mass.

Each fermion has an antiparticle. Quarks never appear alone. They form **baryons** of three (proton $uud$, neutron $udd$) and **mesons** of a quark and an antiquark (pion $u\bar d$). Everyday matter needs only the first family. Why there are two more, nobody knows. The theory behind the table is in [*The Standard Model*](/qft/the-standard-model/).

## Accelerators

To make something of mass $M$ you need at least $E=Mc^2$. To see something of size $d$ you need a wavelength $h/p<d$. Both demand high energy.

A charge $q$ in a voltage $V$ gains $qV$. Nobody can hold a voltage of a billion volts, so one uses radio waves in a row of cavities and lets the particles ride on the crest. In a **synchrotron** they go round and pass the same cavities millions of times, while magnets keep them on the ring:

$$
p\,[\text{GeV}/c] = 0.3\,B\,[\text{T}]\,R\,[\text{m}] .
$$

The Large Hadron Collider has a bending radius of 2.8 km and superconducting magnets of 8.3 T, which gives 7 TeV per beam. Electrons lose energy as synchrotron radiation, $\propto E^4/m^4R$, some $10^{13}$ times more than protons of the same energy. That is why the largest electron machines may be straight.

Two beams that meet head-on have $\sqrt s = 2E$ to spend. The rate of a process is $\mathcal L\,\sigma$, the machine's **luminosity** times the cross section. At the LHC $\mathcal L = 2\times10^{34}\ \mathrm{cm^{-2}s^{-1}}$, and a process with a cross section of 1 pb happens about 1700 times a day.

## Reading an event

A detector is built in layers like an onion, and each layer stops something else.

1. **Tracker.** Thin silicon in a magnetic field. Charged particles leave a curved trail, and the curvature gives the momentum.
2. **Electromagnetic calorimeter.** Electrons and photons end here in a shower. A track plus a shower is an electron. A shower without a track is a photon.
3. **Hadronic calorimeter.** Protons, neutrons and pions stop here.
4. **Muon chambers.** What gets this far and still leaves a track is a muon.
5. **Nothing.** Neutrinos escape. They show up as missing momentum: the rest does not balance.

Quarks and gluons appear as **jets**, narrow sprays of hadrons. Two jets back to back are the picture of a quark–antiquark pair.

From the measured particles you calculate the **invariant mass** of what they came from,

$$
M^2c^4 = \Big(\sum_iE_i\Big)^2-\Big(\sum_i\vec p_ic\Big)^2 .
$$

For most random pairs this gives a smooth background. For true partners it gives always the same value: a peak.

## Resonances: width is lifetime

A particle that lives for a time $\tau$ has an uncertain mass, $\Gamma = \hbar/\tau$. Near its mass $M$ the cross section follows the **Breit–Wigner** curve

$$
\sigma(E)\propto\frac{\Gamma^2/4}{(E-M)^2+\Gamma^2/4} .
$$

So you read the lifetime from the width of the peak. The $Z$ has $\Gamma = 2.495$ GeV, and $\tau = 6.58\times10^{-25}\ \text{GeV s}/2.495\ \text{GeV} = 2.6\times10^{-25}$ s. In this time light crosses a tenth of a proton.

Particles that decay by the weak force live much longer and leave visible gaps. A $B$ meson lives for 1.5 ps and flies some millimetres. A muon lives for 2.2 µs. Made high up in the air by cosmic rays, it reaches the ground only because its clock runs slow, as Einstein predicted.

## How many kinds of neutrino are there?

The $Z$ decays into every pair of light fermions. Each kind adds its share to the total width. Quarks and charged leptons are seen in the detector: $\Gamma_{\rm had} = 1744$ MeV and 84 MeV for each charged lepton. Neutrinos are not seen, but they still make the peak **wider and lower**. Each family adds 167 MeV:

$$
\Gamma_Z = \Gamma_{\rm had}+3\,\Gamma_\ell+N_\nu\Gamma_\nu .
$$

So you scan the beam energy across the peak and compare. From 1989 to 1995 the four experiments at LEP collected 17 million $Z$ bosons and found

$$
N_\nu = 2.984\pm0.008 .
$$

There are three light families, no more. To get this right they had to correct the beam energy for the tides, which stretch the ring by a millimetre, and for the French high-speed trains, whose return currents ran through the magnets.

## The Higgs boson

At the LHC a Higgs boson is made about once in two billion collisions. It decays most often into a pair of bottom quarks, but these drown in the background. Two rare channels gave it away: two photons (0.23% of all decays) and four leptons (0.013% for electrons and muons). Both have sharp mass peaks.

On 4 July 2012 the ATLAS and CMS teams showed a bump at 125 GeV in both. The chance that background alone would look like this was below one in three million, the "five sigma" that particle physicists demand. Since then its couplings to other particles have been checked one by one. So far they grow in proportion to the mass, just as predicted.

## What is missing

- **Dark matter.** It is five times as abundant as ordinary matter, and no known particle fits.
- **Antimatter.** The Big Bang should have made equal amounts. The known difference between the two is far too small to explain what is left over.
- **Neutrino masses.** They are not zero, and the simplest form of the model has no place for them.
- **Gravity** is not part of it at all.
- **Three families** and some 19 numbers that nobody can derive.

Every one of these is a reason to build better experiments.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Three families of quarks and leptons, force carriers of spin 1, and one Higgs boson.
2. Colliders give $\sqrt s=2E$; the event rate is luminosity times cross section.
3. A peak in the invariant mass is a particle, and its width is $\hbar/\tau$.
4. The width of the $Z$ shows that there are exactly three light neutrino families.
5. Dark matter, missing antimatter, neutrino masses and gravity are still open.

</div>
