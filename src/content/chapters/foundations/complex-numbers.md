---
title: "Complex Numbers"
key: "Complex Numbers"
part: "foundations"
order: 1
summary: "The numbers quantum theory is written in: what i is, how to add, multiply and draw complex numbers, Euler's formula, and why probabilities come from squaring them."
plain: "Quantum theory does its bookkeeping with complex numbers. A complex number is just a pair of ordinary numbers, and you can draw it as an arrow on a flat sheet of paper. Its length tells you how big it is, and its angle, called the phase, tells you which way it points. In quantum theory every possible way for something to happen gets one of these arrows. To get a probability you add the arrows and then square the length of the result. Two arrows pointing opposite ways cancel. That cancelling is interference, and it is the heart of everything strange about the quantum world."
refs: ["T. Needham, *Visual Complex Analysis* (Oxford University Press, 1997), ch. 1", "L. Susskind and A. Friedman, *Quantum Mechanics: The Theoretical Minimum* (Basic Books, 2014), Interlude 1 (complex numbers)", "R. P. Feynman, *QED: The Strange Theory of Light and Matter* (Princeton, 1985), ch. 1 (amplitudes as arrows)"]
labs: ["amplitude_arrows_lab"]
minutes: 13
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=complex-numbers"
---
## Why we need a new kind of number

Everything you measure in a laboratory is an ordinary number: a length, a time, a count of clicks. So why does quantum theory need anything else?

Think about two water waves meeting. Where a crest meets a crest, the water rises twice as high. Where a crest meets a trough, the two cancel and the water stays flat. To describe a wave at one spot you need **two** facts: how big the wiggle is, and *where in its cycle* it is (crest, trough, or somewhere between). The second fact is called the **phase**.

Quantum theory turns out to work exactly like waves, except that what is waving is not water but something called a **probability amplitude**. Amplitudes can cancel each other, just like crests and troughs. Ordinary positive numbers can never cancel: adding positive numbers only ever makes things bigger. We need numbers that carry a size *and* a direction. Complex numbers are exactly that.

This chapter builds them from nothing. If you already know them well, skim the last two sections, which explain how quantum theory uses them.

## The imaginary unit i

Squaring a real number never gives a negative answer: $3\times3 = 9$, and $(-3)\times(-3) = 9$ as well. So the equation $x^2 = -1$ has no solution among the real numbers.

Mathematicians simply **invent** a new number, called $i$, whose only defining property is

$$
i^2 = -1 .
$$

That is all. Everything else follows from treating $i$ like any other symbol in algebra and replacing $i^2$ by $-1$ whenever it appears. For example, the powers of $i$ go round in a cycle of four:

$$
i^1 = i,\qquad i^2 = -1,\qquad i^3 = i^2\cdot i = -i,\qquad i^4 = i^2\cdot i^2 = (-1)(-1) = 1,\qquad i^5 = i,\ \dots
$$

A **complex number** is anything of the form

$$
z = a + b\,i,
$$

where $a$ and $b$ are ordinary real numbers. We give the two parts names:

- $a$ is the **real part**, written $\mathrm{Re}\,z$.
- $b$ is the **imaginary part**, written $\mathrm{Im}\,z$. (Note: the imaginary part is the real number $b$, not $bi$.)

Examples: $3 + 2i$ has real part 3 and imaginary part 2. The number $-1.5\,i$ has real part 0 and imaginary part $-1.5$. The ordinary number 7 is also a complex number, with imaginary part 0. So the real numbers sit inside the complex numbers as a special case.

The word "imaginary" is a historical accident. These numbers are no more imaginary than negative numbers, which also once seemed absurd ("how can I have minus three apples?"). Both are tools that make calculations work.

## Adding and multiplying

**Adding.** Add the real parts together and the imaginary parts together, separately:

$$
(a+bi) + (c+di) = (a+c) + (b+d)\,i .
$$

Example: $(2+3i) + (1-5i) = (2+1) + (3-5)i = 3 - 2i$.

**Multiplying.** Multiply out the brackets as you would in ordinary algebra (every term in the first bracket times every term in the second), then replace $i^2$ by $-1$:

$$
(a+bi)(c+di) = ac + adi + bci + bd\,i^2 = (ac - bd) + (ad + bc)\,i .
$$

Example, step by step:

$$
(2+3i)(1-i) = 2\cdot1 + 2\cdot(-i) + 3i\cdot1 + 3i\cdot(-i) = 2 - 2i + 3i - 3i^2 .
$$

Now $-3i^2 = -3\times(-1) = +3$, so the answer is $2 + 3 + (-2+3)i = 5 + i$.

**Multiplying by a real number** just scales both parts: $4(2+3i) = 8+12i$.

All the familiar rules of arithmetic still hold: the order of adding or multiplying does not matter ($zw = wz$), brackets can be moved ($z(wu) = (zw)u$), and multiplication spreads over addition ($z(w+u) = zw + zu$).

## Drawing complex numbers: the complex plane

A complex number $a+bi$ is really just a pair of real numbers $(a,b)$. So we can draw it as a point on a flat sheet, or as an arrow from the centre to that point:

- the horizontal axis holds the real part $a$,
- the vertical axis holds the imaginary part $b$.

This sheet is called the **complex plane**. The number $3+4i$ is the point 3 steps right and 4 steps up.

**Length (modulus).** The length of the arrow follows from Pythagoras' theorem:

$$
|z| = |a+bi| = \sqrt{a^2 + b^2} .
$$

Example: $|3+4i| = \sqrt{9+16} = \sqrt{25} = 5$. The modulus is never negative, and it is zero only for $z = 0$.

**Angle (argument, or phase).** The angle $\theta$ between the arrow and the positive real axis, measured anticlockwise, is called the **argument** or, in physics, the **phase**. From trigonometry, $a = |z|\cos\theta$ and $b = |z|\sin\theta$.

Examples: $1$ has angle $0$. $i$ points straight up, angle $90^\circ$ (which is $\pi/2$ radians). $-1$ points left, angle $180^\circ$ ($\pi$ radians). $-i$ points down, angle $270^\circ$ ($3\pi/2$ radians).

A quick reminder about **radians**: a full turn is $360^\circ = 2\pi$ radians, so $180^\circ = \pi$, $90^\circ = \pi/2$ and $45^\circ = \pi/4$. Physics uses radians almost everywhere.

**Multiplying by i is a quarter turn.** $i(a+bi) = ai + bi^2 = -b + ai$. The point $(a,b)$ has moved to $(-b,a)$: the same arrow turned $90^\circ$ anticlockwise. Multiply by $i$ four times and you are back where you started, which matches $i^4 = 1$.

## The complex conjugate

The **complex conjugate** of $z = a+bi$ flips the sign of the imaginary part:

$$
z^* = a - bi .
$$

(Mathematicians often write $\bar z$; physicists write $z^*$.) In the picture, $z^*$ is the mirror image of $z$ in the horizontal axis.

Why care? Because multiplying a number by its own conjugate always gives a real, non-negative number, namely the length squared:

$$
z\,z^* = (a+bi)(a-bi) = a^2 - abi + abi - b^2i^2 = a^2 + b^2 = |z|^2 .
$$

This one line is used on almost every page of quantum theory. Example: $(3+4i)(3-4i) = 9+16 = 25 = 5^2$.

Useful rules (each can be checked by writing out the real and imaginary parts):

- $(z+w)^* = z^* + w^*$ and $(zw)^* = z^*w^*$.
- $(z^*)^* = z$.
- $z + z^* = 2a = 2\,\mathrm{Re}\,z$, so $\mathrm{Re}\,z = \tfrac12(z+z^*)$.
- $z$ is real exactly when $z = z^*$.

**Dividing.** To divide by $z$, multiply top and bottom by $z^*$, which makes the bottom real:

$$
\frac{1}{z} = \frac{z^*}{z\,z^*} = \frac{z^*}{|z|^2} .
$$

Example: $\dfrac{1}{1+i} = \dfrac{1-i}{(1+i)(1-i)} = \dfrac{1-i}{2}$.

## Polar form and Euler's formula

Since $a = r\cos\theta$ and $b = r\sin\theta$ (writing $r = |z|$), every complex number can be written using its length and angle:

$$
z = r\,(\cos\theta + i\sin\theta) .
$$

A remarkable fact, **Euler's formula**, lets us write the bracket as an exponential:

$$
e^{i\theta} = \cos\theta + i\sin\theta .
$$

**Why is this true?** The exponential function can be written as an endless sum, $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \cdots$ where $n! = 1\times2\times\cdots\times n$. Put $x = i\theta$ and use $i^2=-1$, $i^3=-i$, $i^4=1$:

$$
e^{i\theta} = 1 + i\theta - \frac{\theta^2}{2!} - i\frac{\theta^3}{3!} + \frac{\theta^4}{4!} + i\frac{\theta^5}{5!} - \cdots
$$

Collect the terms without $i$ and the terms with $i$:

$$
e^{i\theta} = \Big(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \cdots\Big) + i\Big(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\Big) .
$$

The first bracket is exactly the endless sum for $\cos\theta$, and the second is exactly the one for $\sin\theta$. That is Euler's formula.

So every complex number is

$$
z = r\,e^{i\theta}\qquad\text{(length } r,\ \text{angle } \theta).
$$

**Values worth remembering:**

$$
e^{i0} = 1,\qquad e^{i\pi/2} = i,\qquad e^{i\pi} = -1,\qquad e^{3i\pi/2} = -i,\qquad e^{2\pi i} = 1 .
$$

**Why polar form is so handy.** Exponentials multiply by adding their powers, so

$$
r_1e^{i\theta_1}\times r_2e^{i\theta_2} = (r_1r_2)\,e^{i(\theta_1+\theta_2)} .
$$

*To multiply two complex numbers, multiply their lengths and add their angles.* Multiplying by $i = e^{i\pi/2}$ adds $90^\circ$, which is the quarter turn we found before.

**Pure phases.** A number $e^{i\theta}$ has length exactly 1, because $|e^{i\theta}|^2 = \cos^2\theta + \sin^2\theta = 1$. Multiplying by it turns an arrow without stretching it. Such numbers are called **phases** or **phase factors**, and they are everywhere in quantum theory. Their conjugate is $(e^{i\theta})^* = \cos\theta - i\sin\theta = e^{-i\theta}$.

## Amplitudes, probabilities and interference

Here is the rule that connects complex numbers to experiments. We will meet it again and again, in more and more general forms.

**Rule.** Each way an event can happen is given a complex number called its **amplitude**. The probability of the event is the squared length of the amplitude:

$$
\text{probability} = |\text{amplitude}|^2 .
$$

**Rule for alternatives.** If an event can happen in two ways, and nothing in the universe records which way it went, you **add the amplitudes first and square afterwards**:

$$
P = |\psi_1 + \psi_2|^2 .
$$

Let us expand this, using $|z|^2 = zz^*$:

$$
|\psi_1+\psi_2|^2 = (\psi_1+\psi_2)(\psi_1^*+\psi_2^*) = |\psi_1|^2 + |\psi_2|^2 + \psi_1^*\psi_2 + \psi_1\psi_2^* .
$$

The last two terms are conjugates of each other, so they add up to twice the real part of one of them:

$$
P = \underbrace{|\psi_1|^2 + |\psi_2|^2}_{\text{what you would expect}} + \underbrace{2\,\mathrm{Re}\big(\psi_1^*\psi_2\big)}_{\text{interference term}} .
$$

The first two terms are what you would get by treating the two ways like two separate coins and adding their probabilities. The third term is new. It can be positive (the ways **reinforce** each other) or negative (they **cancel**).

**Three examples.** Take two ways, each with amplitude of length $\tfrac12$:

- $\psi_1 = \tfrac12$, $\psi_2 = \tfrac12$ (same direction): $P = |1|^2 = 1$. Full reinforcement.
- $\psi_1 = \tfrac12$, $\psi_2 = -\tfrac12$ (opposite directions): $P = |0|^2 = 0$. The event **never** happens, even though each way on its own would make it happen a quarter of the time.
- $\psi_1 = \tfrac12$, $\psi_2 = \tfrac i2$ (at right angles): $P = |\tfrac12+\tfrac i2|^2 = \tfrac14+\tfrac14 = \tfrac12$. The interference term is zero and the ordinary rule works.

More generally, if $\psi_1 = \tfrac12$ and $\psi_2 = \tfrac12e^{i\varphi}$, then $\psi_1^*\psi_2 = \tfrac14e^{i\varphi}$, whose real part is $\tfrac14\cos\varphi$, so

$$
P(\varphi) = \tfrac14 + \tfrac14 + \tfrac12\cos\varphi = \tfrac12\big(1+\cos\varphi\big) .
$$

As the phase difference $\varphi$ changes, $P$ swings smoothly between 1 and 0. This is the pattern of bright and dark stripes in a double-slit experiment.

**If the way is recorded,** the amplitudes are *not* added. You square each one separately and add the probabilities: $P = |\psi_1|^2 + |\psi_2|^2$, and the interference disappears. Why that is so is explained in the chapters on measurement and on density matrices.

## Only relative phases matter

Suppose we multiply **every** amplitude by the same phase $e^{i\alpha}$. Nothing observable changes:

$$
|e^{i\alpha}\psi|^2 = |e^{i\alpha}|^2\,|\psi|^2 = 1\cdot|\psi|^2,
$$

and the interference term is unchanged too, because $(e^{i\alpha}\psi_1)^*(e^{i\alpha}\psi_2) = e^{-i\alpha}e^{i\alpha}\psi_1^*\psi_2 = \psi_1^*\psi_2$.

This is called a **global phase**, and it has no physical meaning. What does matter is the **relative phase**, the difference in angle between amplitudes, because that decides whether they reinforce or cancel. Keep this in mind: in the chapter on Hilbert space it becomes the statement that a quantum state is "defined up to a global phase".

## Worked problems

**1. Multiply and measure.** Compute $(1+2i)(3-i)$ and its length.

$(1+2i)(3-i) = 3 - i + 6i - 2i^2 = 3 + 5i + 2 = 5 + 5i$. Its length is $\sqrt{25+25} = 5\sqrt2$. Check with the rule "lengths multiply": $|1+2i| = \sqrt5$, $|3-i| = \sqrt{10}$, and $\sqrt5\cdot\sqrt{10} = \sqrt{50} = 5\sqrt2$. ✓

**2. Polar form.** Write $-1-i$ in polar form.

Length: $\sqrt{1+1} = \sqrt2$. The point $(-1,-1)$ lies in the lower-left quarter, at $225^\circ = 5\pi/4$. So $-1-i = \sqrt2\,e^{5i\pi/4}$.

**3. A big power made easy.** Compute $(1+i)^8$.

$1+i = \sqrt2\,e^{i\pi/4}$. Raising to the 8th power multiplies the angle by 8 and raises the length to the 8th power: $(\sqrt2)^8e^{8i\pi/4} = 16\,e^{2\pi i} = 16$. (Doing this by multiplying out brackets eight times would take a while.)

**4. Is it a pure phase?** Is $z = \tfrac35 + \tfrac45i$ a pure phase?

$|z|^2 = \tfrac9{25} + \tfrac{16}{25} = 1$, so yes. Its angle satisfies $\cos\theta = \tfrac35$, $\sin\theta=\tfrac45$, so $\theta\approx53.1^\circ$.

**5. Lengths multiply.** Show that $|zw| = |z|\,|w|$ for any complex numbers.

$|zw|^2 = (zw)(zw)^* = z\,w\,z^*\,w^* = (zz^*)(ww^*) = |z|^2|w|^2$. Take square roots.

**6. Interference.** Two indistinguishable paths have amplitudes $\psi_1 = \tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2} = \tfrac12$ and $\psi_2 = \tfrac12 e^{i\pi/3}$. What is the probability?

$P = \tfrac12(1+\cos\tfrac\pi3) = \tfrac12(1+\tfrac12) = \tfrac34$. Had the path been recorded, the answer would be $\tfrac14+\tfrac14 = \tfrac12$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A complex number $z=a+bi$ is a pair of real numbers, with $i^2=-1$. Draw it as an arrow in the plane.
2. Length $|z|=\sqrt{a^2+b^2}$; conjugate $z^*=a-bi$; and the key identity $zz^*=|z|^2$.
3. Euler: $e^{i\theta}=\cos\theta+i\sin\theta$. So $z=re^{i\theta}$, and multiplying means multiplying lengths and adding angles.
4. Quantum rule: probability $=|\text{amplitude}|^2$. For unrecorded alternatives, add amplitudes first, then square.
5. $|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+2\mathrm{Re}(\psi_1^*\psi_2)$: the last term is interference.
6. A phase shared by all amplitudes (global phase) is invisible; only relative phases matter.

</div>
