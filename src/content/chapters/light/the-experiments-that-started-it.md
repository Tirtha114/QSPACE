---
title: "The Experiments That Started It"
key: "The Experiments That Started It"
part: "light"
order: 1
summary: "How quantum physics was born between 1900 and 1927: black-body radiation, the photoelectric effect, line spectra, the Franck–Hertz experiment, Compton scattering and electron waves, each with its numbers."
plain: "Around 1900 physics seemed nearly complete. Then a few simple experiments refused to fit: the colour of glowing iron, light that knocks electrons out of metal, the sharp colours of gases. Each could be explained only if energy comes in small portions. Within 27 years the old picture of nature had been replaced. This chapter follows the evidence, one experiment at a time."
refs: ["M. Planck, Ann. Phys. 309, 553 (1901)", "A. Einstein, Ann. Phys. 322, 132 (1905)", "R. A. Millikan, Phys. Rev. 7, 355 (1916)", "J. Franck and G. Hertz, Verh. Dtsch. Phys. Ges. 16, 457 (1914)", "A. Pais, *Inward Bound* (Oxford, 1986)"]
labs: ["blackbody_lab", "photoelectric_lab", "franck_hertz_lab"]
minutes: 7
---
## Black-body radiation: Planck's portions

Heat a piece of iron. It glows red, then orange, then white. The colour depends only on the temperature, not on the material. A small hole in a hot oven shows this pure thermal glow best, and it is called **black-body radiation**.

Classical physics treats the light in the oven as a set of waves, each with an average energy $k_BT$. The number of possible waves grows as the square of the frequency, so the energy should too:

$$
u(\nu) = \frac{8\pi\nu^2}{c^3}\,k_BT .
$$

This is the **Rayleigh–Jeans law**. It fits at low frequency and fails badly at high frequency, where it runs to infinity: every oven would blind you with ultraviolet light and X-rays.

In December 1900 Max Planck found a formula that fits everywhere. To derive it he had to assume that a wave of frequency $\nu$ can hold energy only in whole portions $h\nu$. The average energy is then no longer $k_BT$ but

$$
\langle E\rangle = \frac{\sum_nnh\nu\,e^{-nh\nu/k_BT}}{\sum_ne^{-nh\nu/k_BT}} = \frac{h\nu}{e^{h\nu/k_BT}-1},
\qquad
u(\nu) = \frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/k_BT}-1} .
$$

When $h\nu\gg k_BT$, the oven cannot afford even one portion, and the wave stays empty. That cures the disaster. The constant is $h = 6.626\times10^{-34}$ J s.

Two laws follow. The peak moves with temperature, $\lambda_{\max}T = 2.898$ mm K (**Wien**), and the total power grows as the fourth power, $P/A = \sigma T^4$ with $\sigma = 5.67\times10^{-8}\ \mathrm{W\,m^{-2}K^{-4}}$ (**Stefan–Boltzmann**). The Sun, at 5772 K, peaks at 502 nm. The universe itself glows at 2.725 K, with a peak near 1 mm, and it is the most perfect black body ever measured.

## The photoelectric effect: light arrives in packets

Shine ultraviolet light on zinc and electrons fly out. Three facts puzzled everyone:

- Below a certain frequency **nothing** happens, however bright the light.
- Above it, electrons come out at once, however faint the light.
- The energy of the fastest electrons depends on the colour, not on the brightness. Brighter light gives more electrons, not faster ones.

In 1905 Albert Einstein took Planck's portions literally. Light itself consists of packets of energy $h\nu$, later called **photons**. One packet frees one electron. Part of the energy pays for leaving the metal (the **work function** $\phi$), and the rest is motion:

$$
E_{\max} = h\nu-\phi .
$$

You measure $E_{\max}$ by applying a voltage that just stops the fastest electrons, $eV_s = h\nu-\phi$. A graph of $V_s$ against $\nu$ must be a straight line with slope $h/e$, the same for every metal. Robert Millikan spent ten years trying to prove Einstein wrong. In 1916 he had his straight lines, and a value of $h$ within half a percent of Planck's.

**Numbers.** Sodium has $\phi\approx2.3$ eV. Green light of 500 nm carries $1240/500 = 2.48$ eV and frees electrons with up to 0.2 eV. Red light of 650 nm carries 1.91 eV and does nothing.

## Line spectra and Bohr's atom

A glowing gas does not give off all colours but a few sharp lines, a fingerprint of its atoms. For hydrogen all lines obey

$$
\frac1\lambda = R\left(\frac{1}{n_f^2}-\frac1{n_i^2}\right),\qquad R = 1.0968\times10^7\ \mathrm{m^{-1}} .
$$

In 1913 Niels Bohr explained this with two bold assumptions. The electron can exist only in certain states, and it gives off light only when it jumps from one to another, with $h\nu = E_i-E_f$. If the angular momentum comes in units of $\hbar = h/2\pi$, the energies are

$$
E_n = -\frac{13.6\ \text{eV}}{n^2} .
$$

This gave $R$ from the electron's charge and mass and Planck's constant, with no free number. Bohr's circular orbits are not right. The full theory is in [*Three-Dimensional Problems and Angular Momentum*](/mechanics/three-dimensional-problems-and-angular-momentum/). But the energy levels and the jumps remain.

## Franck and Hertz: atoms take only fixed portions

If the levels are real, they should show up without any light. In 1914 James Franck and Gustav Hertz sent electrons through mercury vapour and slowly raised the accelerating voltage. The current rose, then fell sharply at 4.9 V. It rose again and fell at 9.8 V, then at 14.7 V.

The explanation: an electron with less than 4.9 eV bounces off a mercury atom without losing energy. As soon as it has 4.9 eV, it can lift the atom to its first excited state, and it loses exactly that much. At 9.8 V it can do so twice.

The excited atoms must give the energy back as light of wavelength $1240/4.9 = 253$ nm. The tube did glow in the ultraviolet at 254 nm, and only once the voltage passed 4.9 V.

## Compton: the photon has momentum

If light comes in packets of energy $h\nu$, each should also carry momentum $p = h\nu/c = h/\lambda$. In 1923 Arthur Compton scattered X-rays off the electrons in graphite and found that the scattered rays had a longer wavelength. Treat it as a collision of two balls, conserve energy and momentum, and you get

$$
\lambda'-\lambda = \frac{h}{m_ec}(1-\cos\theta) .
$$

The length $h/m_ec = 2.43$ pm is the electron's Compton wavelength. The shift depends only on the angle, and it matched the data exactly. A classical wave could never do this: it would shake the electron and be given off again with the same wavelength. After 1923 few people doubted photons any more.

## Electrons are waves, too

In 1924 Louis de Broglie turned the argument around. If waves behave like particles, then particles should behave like waves, with

$$
\lambda = \frac hp .
$$

An electron accelerated by 54 V has $\lambda = 1.226\ \text{nm}/\sqrt{54} = 0.167$ nm, about the distance between atoms in a crystal. So a crystal should act on electrons as a grating acts on light. In 1927 Clinton Davisson and Lester Germer saw a strong beam at $50^\circ$ from a nickel crystal, just where this wavelength predicts it. George Thomson saw rings behind a thin metal foil in the same year. His father had received the Nobel Prize for showing that the electron is a particle. The son received it for showing that it is a wave.

With these results in hand, the task was clear: find the equation that the waves obey. The answer is the subject of [*Quantum States and the Schrödinger Equation*](/mechanics/quantum-states-and-schrodinger-equation/).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Planck: oscillators take energy in portions $h\nu$, which cures the ultraviolet catastrophe.
2. Einstein: $E_{\max}=h\nu-\phi$. The colour decides the energy, the brightness the number.
3. Bohr: sharp levels $E_n=-13.6\ \text{eV}/n^2$ and jumps with $h\nu=E_i-E_f$.
4. Franck and Hertz: atoms take energy only in fixed amounts, 4.9 eV for mercury.
5. Compton and de Broglie: photons have momentum $h/\lambda$, and particles have wavelength $h/p$.

</div>
