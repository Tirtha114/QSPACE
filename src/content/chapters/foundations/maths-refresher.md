---
title: "Maths Refresher"
key: "Maths Refresher"
part: "foundations"
order: 1
summary: "The school maths that the rest of the library uses: powers and logarithms, angles and waves, derivatives, integrals, a first differential equation, sums, and how to read physical formulas."
plain: "Physics uses a small set of mathematical tools again and again. If you remember what a derivative and an integral mean, know the sine and the exponential, and can handle powers of ten, you have what you need. This chapter goes through them one at a time, with pictures and numbers. If all of it is familiar, skip ahead to the next chapter."
refs: ["R. P. Feynman, R. B. Leighton and M. Sands, *The Feynman Lectures on Physics*, vol. I, ch. 8, 22 and 23", "M. L. Boas, *Mathematical Methods in the Physical Sciences*, 3rd ed. (Wiley, 2005)", "S. P. Thompson, *Calculus Made Easy* (Macmillan, 1910)"]
labs: ["maths_lab"]
minutes: 7
---
## Powers of ten and logarithms

An atom is about 0.0000000001 m across. Nobody wants to count zeros, so we write $10^{-10}$ m. The rules are short:

$$
10^a\times10^b = 10^{a+b},\qquad \frac{10^a}{10^b} = 10^{a-b},\qquad \big(10^a\big)^b = 10^{ab},\qquad 10^0 = 1 .
$$

A negative power is one over the positive one, $10^{-3} = 1/1000$, and a half is a square root, $9^{1/2} = 3$.

The **logarithm** runs this backwards. $\log_{10}x$ asks: which power of ten gives $x$? So $\log_{10}1000 = 3$. Logarithms turn products into sums, $\log(ab) = \log a+\log b$. That is why a graph with a logarithmic axis can show a virus and a mountain together.

In physics the most natural base is not 10 but $e = 2.71828\dots$. Its logarithm is written $\ln x$. Two values to remember: $\ln2\approx0.693$ and $\ln10\approx2.303$.

## Angles, sines and cosines

Physicists measure angles in **radians**: the length of the arc divided by the radius. A full turn is $2\pi$, a right angle $\pi/2$, and one radian is about $57.3^\circ$.

Take a point on a circle of radius 1 at angle $\theta$. Its horizontal position is $\cos\theta$ and its vertical position is $\sin\theta$. From Pythagoras,

$$
\cos^2\theta+\sin^2\theta = 1 .
$$

Let the point run around the circle at a steady rate and watch only its height: you get a **wave**. A wave that moves in space and time is written

$$
y(x,t) = A\sin(kx-\omega t+\phi),
$$

where $A$ is the amplitude (how high), $k = 2\pi/\lambda$ the wave number (how many radians per metre), $\omega = 2\pi f$ the angular frequency (how many radians per second), and $\phi$ the phase (where it starts). The crests move at the speed $\omega/k = \lambda f$.

For small angles $\sin\theta\approx\theta$ and $\cos\theta\approx1-\tfrac12\theta^2$. At $\theta = 0.1$ the first is right to 0.2%.

## Derivatives: how fast something changes

If $x(t)$ is where you are, your speed is the change of position divided by the time it took, for a very short time. That is the **derivative**:

$$
\frac{dx}{dt} = \lim_{\Delta t\to0}\frac{x(t+\Delta t)-x(t)}{\Delta t} .
$$

On a graph it is the slope of the curve. Where the slope is zero, the curve has a top, a bottom or a flat place.

| Function | Derivative |
|---|---|
| $x^n$ | $n\,x^{n-1}$ |
| $e^{ax}$ | $a\,e^{ax}$ |
| $\ln x$ | $1/x$ |
| $\sin ax$ | $a\cos ax$ |
| $\cos ax$ | $-a\sin ax$ |

Three rules do the rest. Sums: take each part on its own. Products: $(fg)' = f'g+fg'$. A function inside a function (the **chain rule**): $\frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)$.

**Example.** For $f(x) = e^{-x^2}$ the outer derivative gives $e^{-x^2}$ and the inner one $-2x$, so $f' = -2x\,e^{-x^2}$. It vanishes at $x=0$, the top of the bell.

If a quantity depends on several variables, such as $f(x,t)$, you can change one and hold the others fixed. This is a **partial derivative**, written $\partial f/\partial x$.

## Integrals: adding up many small pieces

If you know your speed at every moment, how far did you get? Cut the time into short slices, multiply each by the speed at that moment, and add:

$$
x(t_2)-x(t_1) = \int_{t_1}^{t_2}v(t)\,dt .
$$

On a graph this is the area under the curve. The **fundamental theorem of calculus** says that integrating undoes differentiating. So to find $\int f\,dx$, look for a function whose derivative is $f$.

Two integrals you will meet often:

$$
\int_0^\infty e^{-ax}\,dx = \frac1a,\qquad \int_{-\infty}^{\infty}e^{-ax^2}\,dx = \sqrt{\frac{\pi}{a}} .
$$

The second is the **Gaussian integral**, probably the most used integral in physics.

## The exponential and the simplest differential equation

A **differential equation** links a function to its own rate of change. The simplest one says: the change is proportional to what is there.

$$
\frac{dN}{dt} = -\frac{N}{\tau}\qquad\Longrightarrow\qquad N(t) = N_0\,e^{-t/\tau} .
$$

Check it: the derivative of $e^{-t/\tau}$ is $-\tfrac1\tau e^{-t/\tau}$. This describes radioactive atoms, a cooling cup of tea, a discharging capacitor and an excited atom. After a time $\tau$ a fraction $1/e\approx37\%$ is left. Half is gone after $t_{1/2} = \tau\ln2$.

The second equation you need is that of a spring,

$$
\frac{d^2x}{dt^2} = -\omega^2x\qquad\Longrightarrow\qquad x(t) = A\cos\omega t+B\sin\omega t .
$$

Two derivatives of a sine give back minus the sine. The two constants $A$ and $B$ are fixed by the starting position and speed.

## Approximating with a few terms

Close to a point, a smooth function looks like a straight line, and a bit further out like a parabola. **Taylor's series** makes this exact:

$$
f(x) = f(0)+f'(0)\,x+\tfrac12f''(0)\,x^2+\tfrac16f'''(0)\,x^3+\dots
$$

Three of them are worth knowing by heart:

$$
e^x = 1+x+\frac{x^2}{2}+\frac{x^3}{6}+\dots,\qquad (1+x)^n\approx1+nx,\qquad \frac{1}{1-x} = 1+x+x^2+\dots
$$

The last one works only for $|x|<1$. Physicists cut such series after one or two terms all the time. The art is to know when the rest is small.

## Reading a formula

Before you calculate, look. Four habits save hours.

1. **Units.** Both sides must have the same units, and whatever stands in an exponent or a sine has none. If they do not match, something is wrong.
2. **Limits.** What happens when a quantity becomes very small or very large? Does that make sense?
3. **Powers.** If $T\propto\sqrt{L}$, then four times the length doubles the time. You often do not need the constant.
4. **Size.** Put in rounded numbers and see whether the answer is a millimetre or a mile.

**Example.** The speed of waves on deep water can depend only on gravity $g$ (in m/s²) and the wavelength $\lambda$ (in m). The only combination with the units of a speed is $\sqrt{g\lambda}$. The full theory gives $\sqrt{g\lambda/2\pi}$. Units alone found everything except the number.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Powers of ten add in the exponent; the logarithm asks for the exponent.
2. $\cos$ and $\sin$ are the two coordinates of a point on a circle; a wave is $A\sin(kx-\omega t+\phi)$.
3. The derivative is the slope, the integral is the area, and each undoes the other.
4. $dN/dt=-N/\tau$ gives exponential decay; $\ddot x=-\omega^2x$ gives oscillation.
5. Always check units, limits, powers and size.

</div>
