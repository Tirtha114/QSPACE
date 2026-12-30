---
title: "Quantum Optics"
key: "Quantum Optics"
part: "light"
order: 4
summary: "Light as a quantum system: photon-number, coherent, thermal and squeezed states, the beam splitter, photon counting and g⁽²⁾, the Hong–Ou–Mandel dip, and delayed-choice erasers."
plain: "A laser and a lamp can have the same colour and the same brightness and still be completely different light. The difference shows when you count photons one by one: in a laser they arrive at random, from a lamp in bunches, and from a single atom one at a time. Two identical photons that meet at a half-silvered mirror always leave together. And whether a photon leaves a wave pattern depends on whether anyone could still find out which way it went."
refs: ["R. Loudon, *The Quantum Theory of Light*, 3rd ed. (Oxford, 2000)", "C. K. Hong, Z. Y. Ou and L. Mandel, Phys. Rev. Lett. 59, 2044 (1987)", "R. J. Glauber, Phys. Rev. 130, 2529 (1963)", "Y.-H. Kim et al., Phys. Rev. Lett. 84, 1 (2000)"]
labs: ["hom_lab", "photon_stats_lab", "eraser_lab"]
minutes: 7
---
## A mode of light is an oscillator

Take light of one colour, one direction and one polarisation: one **mode**. Its electric field swings like a weight on a spring, so it has the same quantum theory ([*The Harmonic Oscillator*](/mechanics/the-harmonic-oscillator/)): levels $\hbar\omega(n+\tfrac12)$, ladder operators $a$ and $a^\dagger$, and a state $|n\rangle$ with exactly $n$ photons. The field at one point is

$$
E(t)\propto a\,e^{-i\omega t}+a^\dagger e^{i\omega t} = X\cos\omega t+P\sin\omega t .
$$

$X$ and $P$ are the two **quadratures**, the field at one moment and a quarter of a period later. They do not commute, so no light has a perfectly sharp wave: $\Delta X\,\Delta P\ge\tfrac12$ (for $X = (a+a^\dagger)/\sqrt2$).

## Four kinds of light

**Number states** $|n\rangle$ have a sharp photon number and no phase at all. The average field is zero.

**Coherent states** $|\alpha\rangle$ are the light of a good laser. They satisfy $a|\alpha\rangle = \alpha|\alpha\rangle$, and the photon number follows a Poisson distribution,

$$
P(n) = e^{-\bar n}\frac{\bar n^n}{n!},\qquad \Delta n = \sqrt{\bar n} .
$$

This spread is **shot noise**. A pulse with a million photons varies by a thousand, 0.1%.

**Thermal light** from a lamp or a star has $P(n) = \bar n^n/(1+\bar n)^{n+1}$. The most likely number is always zero, and the spread is much larger: $\Delta n^2 = \bar n+\bar n^2$.

**Squeezed light** has less noise in one quadrature and more in the other. The gravitational-wave detectors LIGO and Virgo use it to hear further into space.

A picture that shows them all is the **Wigner function** $W(X,P)$, a kind of probability map in the plane of the two quadratures. It is a round hill for coherent light, a wider hill for thermal light, an ellipse for squeezed light. For number states it has rings where it is **negative**. No ordinary probability can do that, so negative regions are a proof that light is quantum.

## The beam splitter

The most important tool is a piece of glass that lets half of the light through. It mixes two input modes $a,b$ into two output modes $c,d$:

$$
c = \frac{1}{\sqrt2}(a+ib),\qquad d = \frac{1}{\sqrt2}(ia+b) .
$$

Send in **one** photon, and it leaves in the state $\tfrac{1}{\sqrt2}(|1,0\rangle+i|0,1\rangle)$. Put detectors at both outputs: one of them clicks, never both. A classical wave would split and could set off both at once. In 1986 Philippe Grangier, Gérard Roger and Alain Aspect did this and showed that light really comes in indivisible photons.

But let the two paths meet again at a second beam splitter, and the same photon interferes with itself. One output can be made completely dark by adjusting one path. Particle in one experiment, wave in the other.

## Counting photons: g⁽²⁾

The key number compares the rate of double clicks with what chance would give:

$$
g^{(2)}(0) = \frac{\langle n(n-1)\rangle}{\langle n\rangle^2} .
$$

| Light | $g^{(2)}(0)$ | Meaning |
|---|---|---|
| Laser | 1 | photons arrive at random |
| Lamp, star | 2 | they come in bunches |
| $\lvert n\rangle$ | $1-1/n$ | they keep apart |
| Single atom | 0 | never two at once |

A value below 1 is impossible for any classical wave. A single atom needs time to be excited again after it has given off a photon, so it cannot give two together. In 1956 Hanbury Brown and Twiss used the bunching of starlight to measure the size of Sirius with two searchlight mirrors. Many physicists first said that this must be wrong. The explanation, by Roy Glauber, founded the field.

## Two photons meet

Now send one photon into **each** input. There are four possible histories: both pass, both are reflected, or one of each. The first two end with one photon in each output. Their amplitudes are

$$
\frac{1}{\sqrt2}\cdot\frac{1}{\sqrt2}+\frac{i}{\sqrt2}\cdot\frac{i}{\sqrt2} = \frac12-\frac12 = 0 .
$$

They cancel. So the two photons **always leave together**, in $\tfrac{i}{\sqrt2}(|2,0\rangle+|0,2\rangle)$. This holds only if they are truly identical: same colour, same polarisation, same arrival time. Delay one, and the cancellation fades. The rate of double clicks as a function of the delay shows a dip that goes down to zero, the **Hong–Ou–Mandel dip**. Its width is the length of the photon, so in 1987 it measured times of $10^{-13}$ s with slow electronics.

The effect works like a gate between photons that never touch, and quantum computers made of light are built on it.

## Which way, and the eraser

In a two-slit experiment, mark the photon's path, for example by turning its polarisation in one slit. The interference vanishes, even if nobody looks at the mark. The state is

$$
\frac{1}{\sqrt2}\big(|\text{left}\rangle|H\rangle+|\text{right}\rangle|V\rangle\big),
$$

and since $\langle H|V\rangle=0$, the cross term is gone. The path information **exists**, and that is enough.

Now put a polariser at $45^\circ$ in front of the screen. Behind it, all photons look alike, and nobody can find out the path any more. The fringes are back, for the half of the photons that pass. This is the **quantum eraser**.

It can even be done afterwards. Mark the path with a second, entangled photon that flies away. Whether you measure its path or erase it can be decided when the first photon has long hit the screen. This sounds as if the future changed the past. It does not. The dots on the screen, taken together, never show fringes. Only when you sort them with the results from the second photon do you find fringes in one group and the opposite fringes in the other. Their sum is smooth. No message goes back in time.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Each mode of light is a harmonic oscillator; $n$ counts its photons.
2. Laser light has Poisson statistics, $\Delta n=\sqrt{\bar n}$; thermal light bunches; squeezed light beats shot noise in one quadrature.
3. $g^{(2)}(0)<1$ cannot be explained by classical waves.
4. Two identical photons at a beam splitter always leave together.
5. Interference vanishes when path information exists, and returns in sorted subsets when it is erased.

</div>
