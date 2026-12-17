---
title: "Magnetic Materials"
key: "Magnetic Materials"
part: "magnetism"
order: 8
summary: "The iron group and its alloys, rare-earth permanent magnets (NdFeB, SmCo), ferrites and garnets, soft materials and losses, the energy product, magnetostriction and the magnetocaloric effect."
plain: "A handful of magnetic materials run the modern world: iron-silicon steel in every transformer, ferrites in every power supply, and neodymium-iron-boron magnets in electric cars, wind turbines and phones. Each is a compromise between strong magnetisation, the right resistance to being demagnetised, temperature stability, cost and supply of raw materials."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 11–13 and 15", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 33"]
labs: ["sw_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=magnetic-materials"
---
## The iron group

**The elements.** At room temperature only iron, cobalt and nickel are ferromagnetic among the elements (gadolinium just misses at 292 K):
- **iron** (bcc): $M_s = 1.71$ MA/m, i.e. $\mu_0M_s = 2.15$ T;
- **cobalt** (hcp): 1.79 T, and the highest Curie temperature, 1388 K;
- **nickel** (fcc): 0.61 T.

**Alloys.**
- **Fe$_{65}$Co$_{35}$** has the highest saturation of any bulk material, about 2.45 T: the peak of the Slater–Pauling curve ([*Ferromagnetism*](/magnetism/ferromagnetism/)).
- **Permalloy** Ni$_{80}$Fe$_{20}$ has almost zero anisotropy and magnetostriction, so it is extremely soft (permeability up to $10^5$).
- **Electrical steel** (Fe + 3% Si): silicon raises the resistivity (cutting eddy currents) and grains are aligned along easy axes. It carries the world's transformer flux.
- **Amorphous** (Metglas) and **nanocrystalline** ("Finemet") ribbons: anisotropy averages out over randomly oriented tiny grains (Herzer's random-anisotropy model), giving very low losses.

## Rare-earth permanent magnets

**The recipe:** combine a 3d element (iron or cobalt: strong magnetisation, high Curie temperature) with a 4f rare earth (huge **anisotropy**, because its lopsided 4f charge cloud locks onto the crystal field).

- **SmCo$_5$** and **Sm$_2$Co$_{17}$**: enormous anisotropy ($\mu_0H_K$ up to 40 T for SmCo$_5$) and Curie temperatures near 1000 K; used where temperature stability matters.
- **Nd$_2$Fe$_{14}$B** (Sagawa; Croat, 1984): $\mu_0M_s = 1.61$ T, $\mu_0H_K\approx7.6$ T, $T_C = 588$ K. Record energy products near 470 kJ/m³, close to the theoretical maximum $\mu_0M_s^2/4\approx515$ kJ/m³. Adding dysprosium or terbium keeps motors working when hot, a supply-chain worry.

**The energy product.** A permanent magnet in a device works at some point on its $B(H)$ curve in the second quadrant (positive $B$, negative $H$). The field energy it can deliver to the outside is greatest at the point of maximum $|BH|$, the **energy product** $(BH)_{\max}$, which fixes how much magnet a device needs. It rose about a hundredfold during the 20th century, from steels through Alnico and ferrites to rare-earth magnets, enabling small motors, headphones and hard drives.

## Oxides

**Ferrites** are electrical insulators, so oscillating fields induce no eddy currents in them.
- MnZn and NiZn **spinel ferrites**: soft cores for switch-mode power supplies and high-frequency inductors.
- Barium and strontium **hexaferrites**: by mass the most-produced permanent magnets (fridge magnets, small motors), with a modest $(BH)_{\max}\approx30$ kJ/m³ but cheap and corrosion-proof.
- **Garnets** (YIG): microwave isolators and circulators.

Oxides also include half-metals (CrO$_2$, once the particles on recording tape), colossal-magnetoresistance manganites and multiferroics (BiFeO$_3$).

## Soft magnets and losses

In alternating fields, energy is lost every cycle by:
- **hysteresis**: proportional to the loop's area times the frequency $f$;
- **eddy currents** induced inside the metal: for sheets of thickness $d$ and resistivity $\rho$, the classical loss is $\propto f^2B^2d^2/\rho$;
- "excess" losses from jerky domain-wall motion.

**Remedies:** thin laminated sheets (small $d$), high resistivity (silicon in steel, ferrites, amorphous ribbons), low anisotropy and magnetostriction. Transformer core losses still waste a few per cent of all electricity generated.

## Coupled effects, and magnetism in nature

- **Magnetostriction**: magnetising a material changes its shape. Iron strains by about $10^{-5}$; Terfenol-D (TbDyFe$_2$) by $2\times10^{-3}$, used in actuators and sonar. Transformer hum is magnetostriction at twice the mains frequency.
- **Magnetocaloric effect**: field-driven entropy changes near $T_C$ (Gd near 293 K, La(Fe,Si)$_{13}$H, MnFe(P,Si)) enable solid-state refrigeration.
- **Magnetic shape memory** (Ni–Mn–Ga): a field rearranges crystal twins, giving strains of several per cent.
- **Magneto-optics**: Faraday and Kerr rotation of light's polarisation, used in optical isolators.

**Beyond technology:** rocks record reversals of the Earth's field (palaeomagnetism); magnetotactic bacteria grow chains of magnetite crystals as compasses; birds may navigate using radical-pair chemistry; and medicine uses MRI, magnetic particle imaging and magnetically targeted drug delivery.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Fe, Co, Ni and FeCo (2.45 T) give the highest magnetisation; permalloy and Fe–Si steel are classic soft magnets.
2. Rare-earth magnets pair 3d magnetisation with 4f anisotropy: SmCo and Nd₂Fe₁₄B (1.61 T, 588 K).
3. $(BH)_{\max}\le\mu_0M_s^2/4$; NdFeB reaches about 470 kJ/m³.
4. Ferrites are insulating soft magnets and cheap hard magnets; YIG for microwaves.
5. Losses: hysteresis $\propto f$, eddy currents $\propto f^2d^2/\rho$; magnetostriction and magnetocalorics couple M to strain and heat.

</div>
