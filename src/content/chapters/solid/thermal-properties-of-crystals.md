---
title: "Thermal Properties of Crystals"
key: "Thermal Properties of Crystals"
part: "solid"
order: 12
summary: "Heat capacity from Dulong–Petit to Einstein and Debye, the T³ law, phonon densities of states, anharmonicity and thermal expansion, thermal conductivity with umklapp, and melting."
plain: "Heating a solid makes its atoms vibrate more. Classical physics says every solid should absorb the same heat per atom, and at room temperature most nearly do. At low temperature quantum mechanics freezes the vibrations out, and the heat capacity falls as the cube of temperature, as Debye predicted. Because the springs between atoms are not perfectly harmonic, solids expand when heated and conduct heat only finitely."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 23 and 25", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 5", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 2"]
labs: ["phonon_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=thermal-properties-of-crystals"
---
## From Dulong–Petit to Einstein

**Classically**, each of the $3N$ vibration modes of $N$ atoms holds energy $k_BT$ (half kinetic, half potential), so the heat capacity is

$$
C = 3Nk_B,
$$

about 25 J per mole per kelvin for every solid (the **Dulong–Petit law**). It works at high temperature, but experiment finds $C\to0$ as $T\to0$, especially early for hard, light solids like diamond.

**Quantum mechanically** a mode of frequency $\omega$ holds on average

$$
\bar n = \frac{1}{e^{\hbar\omega/k_BT} - 1}
$$

phonons (the **Planck distribution**). When $k_BT\ll\hbar\omega$ this is tiny: the mode is "frozen out".

**Einstein (1907)** gave every mode the same frequency $\omega_E$, with $\Theta_E = \hbar\omega_E/k_B$:

$$
C = 3Nk_B\Big(\frac{\Theta_E}T\Big)^2\frac{e^{\Theta_E/T}}{(e^{\Theta_E/T} - 1)^2} .
$$

It explained why $C$ falls, the first use of quantum theory for solids. But it falls **exponentially**, too fast: real crystals always have low-frequency sound waves that stay excited.

## The Debye model and the T³ law

**Debye (1912)** kept the sound-wave dispersion $\omega = ck$ ($c$ the sound speed) and cut it off at a sphere of radius $k_D$ holding exactly $N$ wavevectors, $k_D = (6\pi^2n)^{1/3}$. With the **Debye temperature** $\Theta_D = \hbar ck_D/k_B$:

$$
C = 9Nk_B\Big(\frac{T}{\Theta_D}\Big)^3\int_0^{\Theta_D/T}\frac{x^4e^x}{(e^x - 1)^2}\,dx .
$$

**Limits.**
- $T\gg\Theta_D$: the integral gives back Dulong–Petit, $3Nk_B$.
- $T\ll\Theta_D$: the upper limit goes to infinity, the integral becomes the number $4\pi^4/15$, and

$$
C = \frac{12\pi^4}5\,Nk_B\Big(\frac{T}{\Theta_D}\Big)^3 :
$$

the **Debye $T^3$ law**. It's exact at low temperature, whatever the rest of the spectrum looks like, because only long sound waves are excited then.

**Why $T^3$, intuitively:** only phonons with $\hbar\omega\lesssim k_BT$ are excited; their wavevectors fill a sphere of radius $\propto T$, so their number goes like $T^3$; each carries about $k_BT$; the energy goes like $T^4$ and its derivative like $T^3$.

**Debye temperatures:** lead 105 K, sodium 158 K, copper 343 K, silicon 645 K, diamond 2230 K. In metals the electrons add a linear term: $C = \gamma T + \beta T^3$ ([*Free Electrons in Metals*](/solid/free-electrons-in-metals/)). The [*Phonons and heat*](/solid/lattice-vibrations-and-phonons/#lab-phonon_lab) lab compares Einstein and Debye.

The true phonon **density of states** has van Hove peaks and optical bands; Debye replaces it by $\propto\omega^2$ up to a cutoff, Einstein by a single spike. A good fit at all temperatures uses Debye for acoustic and Einstein for optical branches.

## Anharmonicity and thermal expansion

A **perfectly harmonic** crystal would not expand when heated, its stiffness wouldn't depend on temperature, and phonons would never scatter off each other, so it would conduct heat infinitely well. All three effects come from the cubic and higher terms in the energy: the springs are not perfect.

**The quasi-harmonic picture.** Let vibration frequencies depend on volume. The **Grüneisen parameter**

$$
\gamma_i = -\frac{\partial\ln\omega_i}{\partial\ln V}
$$

(typically 1–3) says how much a mode softens when the crystal expands. Since softer modes lower the free energy at finite temperature, the crystal expands, with thermal expansion coefficient

$$
\alpha = \frac{\gamma\,c_V}{3B}
$$

($B$ is the bulk modulus). So expansion follows the heat capacity: $\propto T^3$ at low temperature, nearly constant above $\Theta_D$. Some modes have negative $\gamma$, producing **negative thermal expansion** (ZrW$_2$O$_8$, and silicon below about 120 K).

## Thermal conductivity

**Kinetic theory** for the phonon gas:

$$
\kappa = \frac13\,C\,v\,\ell,
$$

with $v$ the sound speed and $\ell$ the phonon **mean free path**. What limits $\ell$?

- **Normal three-phonon collisions** ($\mathbf q_1 + \mathbf q_2 = \mathbf q_3$) conserve crystal momentum, so they can't stop a heat current, only reshuffle it.
- **Umklapp collisions** ($\mathbf q_1 + \mathbf q_2 = \mathbf q_3 + \mathbf K$) can. They need phonons with wavevectors a sizeable fraction of the zone, whose number at low temperature falls like $e^{-\Theta_D/bT}$ ($b\approx2$). So as the crystal cools, $\ell$ and $\kappa$ **grow exponentially**.
- At the lowest temperatures $\ell$ hits the size of the sample (**boundary scattering**), and $\kappa\propto C\propto T^3$.
- **Defects and isotopes** scatter short-wavelength phonons strongly (like Rayleigh scattering of light, $\propto\omega^4$). Isotopically pure ¹²C diamond conducts heat 50% better than natural diamond, which at about 2000 W m⁻¹ K⁻¹ already beats copper fivefold.

At high temperature $\kappa\propto1/T$. In metals electrons usually carry most of the heat; in insulators phonons do. In ultrapure crystals where normal collisions dominate, heat can even flow like a fluid and propagate as temperature waves (**second sound**), seen in solid helium, bismuth and graphite.

## Melting

**Lindemann's rule:** a crystal melts when its atoms' root-mean-square vibration reaches about 10% of their spacing. At high temperature $\langle u^2\rangle\approx9\hbar^2T/Mk_B\Theta_D^2$, which predicts a melting temperature $T_m\propto M\Theta_D^2a^2$: a good rough guide.

**Two dimensions are different.** Thermal fluctuations destroy true long-range positional order in 2D at any temperature above zero (Peierls; Mermin and Wagner). Melting then happens in two steps through an intermediate **hexatic** phase, driven by the unbinding of dislocations and disclinations (Kosterlitz, Thouless, Halperin, Nelson and Young), confirmed in single layers of colloidal particles.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Dulong–Petit $3Nk_B$ at high $T$; Einstein's single frequency freezes out exponentially, too fast.
2. Debye: $C=\frac{12\pi^4}5Nk_B(T/\Theta_D)^3$ at low $T$; $\Theta_D$ from about 100 K (Pb) to 2230 K (diamond).
3. Anharmonicity gives thermal expansion $\alpha=\gamma c_V/3B$ and phonon–phonon scattering.
4. $\kappa=\frac13Cv\ell$; only umklapp relaxes heat current, so $\kappa$ rises steeply on cooling until boundaries limit it.
5. Lindemann: melting at about 10% rms displacement; 2D melting passes through a hexatic phase.

</div>
