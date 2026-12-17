---
title: "Feynman Diagrams"
key: "Feynman Diagrams"
part: "qft"
order: 6
summary: "How interacting fields are computed order by order: the interaction picture and Dyson series, Wick's theorem, Feynman rules for φ⁴ theory, symmetry factors, vacuum bubbles, and Yukawa theory."
plain: "Interacting fields can't be solved exactly, so we expand in powers of the interaction strength. Feynman found that each term in the expansion can be drawn as a little picture of particles travelling and meeting, and that the picture can be translated back into a formula by fixed rules. Draw all the pictures with a given number of meeting points, translate, add: that's the answer to that order."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 4", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 6–7", "A. Zee, *Quantum Field Theory in a Nutshell*, 2nd ed. (Princeton, 2010), ch. I.7–I.8"]
labs: ["diagram_counter_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=feynman-diagrams"
---
## The interaction picture and the Dyson series

**Split the Hamiltonian** into a free part we can solve and an interaction: $H = H_0 + H_{\rm int}$.

**The interaction picture** lets operators evolve with $H_0$ (so the fields are **free fields**, with the mode expansions of the previous chapters) and states evolve with only the interaction, $H_I(t) = e^{iH_0t}H_{\rm int}e^{-iH_0t}$. The evolution operator then obeys $i\partial_tU = H_I(t)U$.

**The Dyson series.** If $H_I$ were a number, the solution would be $e^{-i\int H_I\,dt}$. Because $H_I$ at different times doesn't commute, we need to keep track of order, which gives

$$
U(t,t') = T\exp\Big[-i\int_{t'}^tdt''\,H_I(t'')\Big] = \sum_{n=0}^\infty\frac{(-i)^n}{n!}\int dt_1\cdots dt_n\,T\big\{H_I(t_1)\cdots H_I(t_n)\big\},
$$

where $T$ (**time ordering**) puts operators at later times to the left. Each term is one more power of the interaction.

**The master formula** (Gell-Mann and Low). The true, interacting vacuum $|\Omega\rangle$ can be obtained from the free one $|0\rangle$ by evolving over a slightly imaginary infinite time (which suppresses excited states, as in [*Path Integrals*](/mechanics/path-integrals/)). The result expresses interacting correlation functions through free fields only:

$$
\langle\Omega|T\phi(x_1)\cdots\phi(x_n)|\Omega\rangle = \frac{\langle0|T\big\{\phi_I(x_1)\cdots\phi_I(x_n)\,\exp\big[-i\int d^4z\,\mathcal H_I(z)\big]\big\}|0\rangle}{\langle0|T\exp\big[-i\int d^4z\,\mathcal H_I(z)\big]|0\rangle} .
$$


## Wick's theorem: pair them up

Expanding the exponential leaves vacuum expectation values of time-ordered products of **free** fields. **Wick's theorem** says these are just sums over all ways of **pairing up** the fields, with each pair replaced by a Feynman propagator (a "contraction"):

$$
\langle0|T\phi_1\phi_2\phi_3\phi_4|0\rangle = D_F(x_1 - x_2)\,D_F(x_3 - x_4) + D_F(x_1 - x_3)\,D_F(x_2 - x_4) + D_F(x_1 - x_4)\,D_F(x_2 - x_3) .
$$

Four fields can be paired in 3 ways; $2n$ fields in $(2n-1)!! = 1\cdot3\cdot5\cdots(2n-1)$ ways.

**Each term is a picture.** Draw a dot for each field and a line for each pair. That picture is a **Feynman diagram**.

## Feynman rules for φ⁴ theory

Take the simplest interacting theory, $\mathcal L_{\rm int} = -\frac{\lambda}{4!}\phi^4$. Each power of the interaction brings a **vertex** where four lines meet.

**Momentum-space rules** (Fourier transform, then integrate over vertex positions):

- each **internal line** (propagator): $\dfrac{i}{p^2 - m^2 + i\epsilon}$;
- each **vertex**: $-i\lambda$, with momentum conserved at the vertex;
- each **undetermined (loop) momentum**: $\int\frac{d^4k}{(2\pi)^4}$;
- divide by the diagram's **symmetry factor**.

**Symmetry factors.** The $4!$ in the coupling cancels the ways of attaching four lines to a vertex, and the $\frac{1}{n!}$ from the exponential cancels the ways of permuting $n$ identical vertices. What is left is $1/S$, where $S$ counts the symmetries of the picture: $S = 2$ for a line that loops back on itself, $S = 8$ for the "figure-eight" vacuum bubble. The [*Diagram counter*](/qft/feynman-diagrams/#lab-diagram_counter_lab) lab enumerates φ⁴ diagrams and their symmetry factors.

**Examples.** At lowest order ("tree level") the $2\to2$ amplitude is just the vertex: $i\mathcal M = -i\lambda$. At the next order ("one loop") three "bubble" diagrams contribute, one each in the $s$, $t$ and $u$ channels, each of the form

$$
\frac{(-i\lambda)^2}{2}\int\frac{d^4k}{(2\pi)^4}\,\frac{i}{k^2 - m^2}\,\frac{i}{(k + p)^2 - m^2} .
$$

For large $k$ the integrand falls like $1/k^4$, while the volume $d^4k$ grows like $k^3dk$: the integral **diverges logarithmically**. This is the entry point to [*Renormalization*](/qft/renormalization/).

## Vacuum bubbles cancel

Some diagrams have pieces not connected to any external point: **vacuum bubbles**. They factor out of every diagram and add up to an exponential:

$$
\text{numerator} = \Big(\sum\text{connected diagrams}\Big)\times\exp\Big(\sum\text{vacuum bubbles}\Big) .
$$

The denominator of the master formula is exactly the same exponential, so **they cancel**. Correlation functions are sums of diagrams in which every piece is attached to an external point. (The bubbles themselves give the vacuum energy density, through $\langle0|e^{-iHT}|0\rangle\propto e^{-iE_0VT}$.)

For scattering, LSZ (previous chapter) keeps only fully connected, **amputated** diagrams with external legs on shell.

## Yukawa theory: fermions and a force carrier

Couple a Dirac fermion $\psi$ to a real scalar $\phi$: $\mathcal L_{\rm int} = -g\,\phi\,\bar\psi\psi$. The rules gain a few entries:

- fermion propagator $\dfrac{i(\not p + m)}{p^2 - m^2 + i\epsilon}$, scalar propagator $\dfrac{i}{q^2 - m_\phi^2 + i\epsilon}$, vertex $-ig$;
- external spinors: $u(p)$ for an incoming fermion, $\bar u(p)$ outgoing, $\bar v(p)$ for an incoming antifermion, $v(p)$ outgoing;
- a **minus sign** for each closed fermion loop, and between diagrams that differ by swapping identical fermions (both from anticommutation).

**Nucleon–nucleon scattering** by scalar exchange gives, for slow particles,

$$
i\mathcal M\approx\frac{ig^2}{|\mathbf q|^2 + m_\phi^2}\cdot(2m)^2\quad\Longrightarrow\quad V(r) = -\frac{g^2}{4\pi}\,\frac{e^{-m_\phi r}}{r},
$$

the **attractive Yukawa potential** of the previous chapter. Exchanging a **vector** boson instead gives a force that is repulsive between like charges and attractive between opposite ones; the massless limit is Coulomb's law. **Forces are the exchange of particles.**

<div class="takeaways">
<h6>Key takeaways</h6>

1. Dyson series $U=T\exp(-i\int H_I)$; the Gell-Mann–Low formula gives interacting correlators from free fields.
2. Wick's theorem: time-ordered products of free fields are sums over all pairings into Feynman propagators.
3. φ⁴ rules: $\frac{i}{p^2-m^2+i\epsilon}$ per line, $-i\lambda$ per vertex, $\int d^4k/(2\pi)^4$ per loop, ÷ symmetry factor.
4. One-loop bubbles diverge logarithmically: the start of renormalisation.
5. Vacuum bubbles cancel; Yukawa exchange gives the attractive −(g²/4π)e^{−mr}/r: forces are particle exchange.

</div>
