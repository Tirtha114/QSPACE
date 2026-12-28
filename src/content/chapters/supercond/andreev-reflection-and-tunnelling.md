---
title: "Andreev Reflection and Tunnelling"
key: "Andreev Reflection and Tunnelling"
part: "supercond"
order: 4
summary: "Tunnelling spectroscopy of the gap, Andreev reflection at normal–superconductor interfaces and the BTK picture, measuring spin polarisation, Andreev bound states in SNS junctions, and the proximity effect."
plain: "If an electron from a normal metal hits a superconductor with too little energy to enter, it can still get in by grabbing a partner and entering as a pair, sending back a hole along its own path. This Andreev reflection doubles the conductance of a clean contact and lets superconductivity leak into neighbouring metals. Tunnelling through a thin insulator instead maps out the energy gap directly."
refs: ["N. B. Kopnin, *Introduction to the Theory of Superconductivity* (lecture notes, Cryocourse, Helsinki, 2009), ch. 3", "M. Tinkham, *Introduction to Superconductivity*, 2nd ed. (McGraw-Hill, 1996), ch. 3 and 11", "G. E. Blonder, M. Tinkham and T. M. Klapwijk, Phys. Rev. B 25, 4515 (1982)"]
labs: ["andreev_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=andreev-reflection-and-tunnelling"
---
## Tunnelling spectroscopy

**Normal metal – insulator – superconductor (NIS).** Electrons tunnel through a thin insulating barrier. The current at voltage $V$ counts states available on both sides:

$$
I(V)\propto\int dE\,N_s(E)\,\big[f(E - eV) - f(E)\big],\qquad \frac{dI}{dV}\Big|_{T\to0}\propto N_s(eV) .
$$

($f$ is the Fermi function.) At low temperature the **differential conductance** $dI/dV$ is simply the superconductor's density of states: zero inside the gap, sharp peaks at $eV = \pm\Delta$. Giaever (1960) measured gaps this way (Nobel 1973).

**Two superconductors (SIS)**: the current jumps on at $eV = \Delta_1 + \Delta_2$. SIS mixers built on this sharp onset are among the most sensitive radio-astronomy receivers.

**Fingerprints of the glue.** Small wiggles beyond the gap reveal the phonon spectrum $\alpha^2F(\omega)$ (McMillan–Rowell inversion): the most direct proof that phonons cause conventional pairing. Scanning tunnelling spectroscopy maps gaps atom by atom, revealing vortex cores, d-wave nodes and patchy gaps in cuprates.

## Andreev reflection

**The puzzle.** At a clean contact between a normal metal (N) and a superconductor (S), an electron with energy $|E| < \Delta$ can't enter S as a quasiparticle: there are no states in the gap.

**Andreev's answer (1964).** It's reflected as a **hole**: opposite charge, almost the same momentum, retracing the electron's path backwards. Meanwhile a Cooper pair of charge $2e$ enters the condensate. Each Andreev reflection carries **two** electron charges across the interface, so for a perfectly clean contact the conductance below the gap is **twice** the normal value.

**BTK theory** (Blonder, Tinkham and Klapwijk, 1982) models the interface as a thin barrier of dimensionless strength $Z$. At $Z = 0$ the conductance doubles inside the gap; as $Z$ grows, Andreev reflection fades and the tunnelling shape with coherence peaks takes over. It's solved by matching electron and hole waves at the interface with the Bogoliubov–de Gennes equations ([*BCS Theory*](/supercond/bcs-theory/)).

**Measuring spin polarisation.** An Andreev reflection needs a partner electron of opposite spin. In a ferromagnet with spin polarisation $P$ only some electrons find one, and the conductance below the gap is suppressed by $1 - P$. Point-contact Andreev reflection measures $P$: nearly 100% for the half-metal CrO$_2$. In **crossed** Andreev reflection the two electrons of a pair leave through different leads: a way to split Cooper pairs into spatially separated, entangled electrons.

## Andreev bound states and the proximity effect

**Bound states.** In a superconductor–normal–superconductor (SNS) junction, an electron is Andreev-reflected as a hole at one interface, the hole as an electron at the other, and so on. These repeated reflections form discrete **Andreev bound states**. For a short channel with transmission $\tau$ and phase difference $\varphi$ between the two superconductors:

$$
E_\pm(\varphi) = \pm\Delta\sqrt{1 - \tau\sin^2\frac\varphi2} .
$$

The supercurrent is $I = \frac{2e}{\hbar}\sum\partial E/\partial\varphi$ over the occupied levels: the microscopic origin of the **Josephson effect** in weak links ([*Josephson Effects*](/supercond/josephson-effects/)). At perfect transmission the levels touch zero at $\varphi = \pi$; in topological junctions protected crossings signal Majorana modes (a $4\pi$-periodic Josephson effect). Andreev levels of single-atom contacts and nanowires have been measured and used as qubits.

**The proximity effect.** Andreev reflection carries pairing correlations into a normal metal over a length $\xi_N = \sqrt{\hbar D/2\pi k_BT}$ ($D$ the diffusion constant) and weakens them on the superconducting side; a small "minigap" opens in the normal metal. Semiconductor and graphene Josephson junctions, gate-tunable "gatemon" qubits and proximitised topological insulators all rely on it. In ferromagnets the induced pairing oscillates in sign (making "π junctions"), and triplet correlations can penetrate far.

<div class="takeaways">
<h6>Key takeaways</h6>

1. NIS tunnelling: $dI/dV\propto N_s(eV)$ maps the gap; SIS current switches on at $\Delta_1+\Delta_2$.
2. Andreev reflection: electron in, hole back, pair into the condensate; the subgap conductance doubles at Z = 0.
3. BTK interpolates from Andreev to tunnelling; ferromagnets suppress it by 1 − P.
4. Andreev bound states $\pm\Delta\sqrt{1-\tau\sin^2(\varphi/2)}$ carry the Josephson current.
5. The proximity effect induces pairing in normal metals over the thermal length.

</div>
