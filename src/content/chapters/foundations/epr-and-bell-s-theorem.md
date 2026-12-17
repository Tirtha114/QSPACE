---
title: "EPR and Bell’s Theorem"
key: "EPR and Bell's Theorem"
part: "foundations"
order: 16
summary: "The EPR argument, the CHSH game with its 75% classical limit proved and the 85% quantum strategy worked out, Bell's assumptions stated carefully, and the Bell–CHSH inequality and its violation."
plain: "Einstein, Podolsky and Rosen argued that quantum mechanics must be incomplete: two particles can be so correlated that measuring one tells you the other's value for certain, so (they said) the value must have been there all along. Bell turned this into a test. If the outcomes come from instructions the particles carry from their common source, a simple two-player game can be won at most 75% of the time. Players sharing entangled particles win about 85%. Experiments side with quantum mechanics, so at least one of the innocent-looking assumptions behind the 75% limit must be false."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 1–3 (first encounter, formalising Bell nonlocality, CHSH in quantum theory) and Appendix A", "M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.6 (EPR and the Bell inequality)", "J. S. Bell, *Speakable and Unspeakable in Quantum Mechanics*, 2nd ed. (Cambridge, 2004)", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["chsh_game"]
minutes: 10
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=epr-and-bell-s-theorem"
---
## The EPR argument

In 1935 Einstein, Podolsky and Rosen (EPR) combined three principles that seem hard to argue with:

- **Element of reality.** If, without disturbing a system in any way, we can predict a quantity's value with certainty, then that value is a real property of the system ("an element of reality").
- **Locality.** A measurement on one system cannot disturb another system far away.
- **Completeness.** A complete theory must have a counterpart for every element of reality.

Now take two qubits in the Bell state $|\Phi^+\rangle$. As shown in the tensor-products chapter, it can be written in two ways:

$$
|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt2} = \frac{|{+}{+}\rangle + |{-}{-}\rangle}{\sqrt2} .
$$

Alice holds one qubit, Bob the other, far apart.

- If Alice measures $Z$ and gets 0, the state becomes $|00\rangle$: she can predict **for certain** that Bob's $Z$ is 0. Likewise for 1.
- If Alice measures $X$ and gets $+$, the state becomes $|{+}{+}\rangle$: she can predict **for certain** that Bob's $X$ is $+$.

By locality, Alice's choice of what to measure can't disturb Bob's qubit. So, EPR argue, Bob's $Z$ value **and** his $X$ value must both be elements of reality, sitting there all along. But no quantum state gives definite values to both $Z$ and $X$. Therefore quantum mechanics is incomplete.

The logic is sound. What Bell showed in 1964 is that the "completion" EPR were hoping for, extra information that fixes all the answers locally, can never reproduce the predictions of quantum mechanics.

## The CHSH game

Bell's idea is easiest to see as a game (named after Clauser, Horne, Shimony and Holt).

**Rules.** Alice and Bob are in separate rooms and cannot communicate once the game starts. A referee gives Alice a random bit $x$ and Bob a random bit $y$. Each answers with a bit, $a$ and $b$. They **win** if

$$
a\oplus b = x\cdot y,
$$

where $\oplus$ means addition modulo 2 (so $a\oplus b = 0$ if $a = b$ and 1 if $a\ne b$). In words: **their answers must agree, unless both got the question 1, in which case they must disagree.**

**The classical limit: 75%.** Before the game, Alice and Bob may agree on any strategy and share any random numbers. A strategy using shared randomness is just a random choice between deterministic strategies, so it can't beat the best deterministic one. A deterministic strategy fixes four answers in advance: $a_0, a_1$ (Alice's answer to $x = 0, 1$) and $b_0, b_1$ (Bob's). Winning in all four cases would require

$$
a_0\oplus b_0 = 0,\qquad a_0\oplus b_1 = 0,\qquad a_1\oplus b_0 = 0,\qquad a_1\oplus b_1 = 1 .
$$

Add all four equations (mod 2). On the left each of $a_0,a_1,b_0,b_1$ appears exactly twice, so the left side adds to 0. The right side adds to 1. So $0 = 1$: impossible. **At most three of the four conditions can hold**, and since the four question pairs are equally likely,

$$
p_{\rm win}^{\rm classical}\ \le\ \tfrac34 .
$$

The bound is reached, for instance, by "both always answer 0", which wins every round except $x = y = 1$.

**The quantum strategy: about 85%.** Alice and Bob share $|\Phi^+\rangle$. Each measures spin along some direction in the $x$–$z$ plane of the Bloch sphere: a direction at angle $\alpha$ from the $z$-axis is the observable $\cos\alpha\,Z + \sin\alpha\,X$, with outcomes $\pm1$ (read $+1$ as bit 0 and $-1$ as bit 1).

*How correlated are their results?* For $|\Phi^+\rangle$, $\langle Z\otimes Z\rangle = \langle X\otimes X\rangle = 1$ and $\langle Z\otimes X\rangle = \langle X\otimes Z\rangle = 0$ (check with the tensor-product rules). So for Alice at angle $\alpha$ and Bob at angle $\beta$, the correlator is

$$
E(\alpha,\beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta = \cos(\alpha - \beta) .
$$

Since $E = p(\text{same}) - p(\text{different})$ and the two add to 1, $p(\text{same}) = \frac{1+E}2 = \cos^2\frac{\alpha-\beta}2$.

*The angles.* Alice uses $\alpha = 0^\circ$ for $x = 0$ (that is $Z$) and $\alpha = 90^\circ$ for $x = 1$ (that is $X$). Bob uses $\beta = 45^\circ$ for $y = 0$ and $\beta = -45^\circ$ for $y = 1$.

| Questions $(x,y)$ | Angle between them | They want to | Chance of success |
|---|---|---|---|
| (0,0) | $45^\circ$ | agree | $\cos^2 22.5^\circ$ |
| (0,1) | $45^\circ$ | agree | $\cos^2 22.5^\circ$ |
| (1,0) | $45^\circ$ | agree | $\cos^2 22.5^\circ$ |
| (1,1) | $135^\circ$ | disagree | $\sin^2 67.5^\circ = \cos^2 22.5^\circ$ |

Every case succeeds with the same probability:

$$
p_{\rm win}^{\rm quantum} = \cos^2\tfrac\pi8 = \tfrac12 + \tfrac1{2\sqrt2}\approx0.854 .
$$

That is more than 75%. Try it in the *CHSH game* lab, where every round is sampled from the Born rule.

## Bell's assumptions, stated carefully

What exactly does the 75% limit assume? Picture the two measurements happening so far apart, and so close in time, that not even light could carry a message between them (physicists say the events are **spacelike separated**). Any common cause must then lie in their shared past. Call everything relevant in that past $\lambda$. Three assumptions:

1. **Realism (there is a $\lambda$).** The outcome probabilities come from some underlying variable: $p(a,b|x,y) = \int p(a,b,\lambda|x,y)\,d\lambda$.
2. **Measurement independence ("free choice").** The settings are chosen independently of $\lambda$: $p(\lambda|x,y) = p(\lambda)$. The particles don't know in advance which questions will be asked.
3. **Local causality.** Once $\lambda$ is fixed, each side's result depends only on its own setting: $p(a,b|x,y,\lambda) = p(a|x,\lambda)\,p(b|y,\lambda)$.

(Jarrett split assumption 3 into two parts: **parameter independence**, Alice's result doesn't depend on Bob's setting, and **outcome independence**, Alice's result doesn't depend on Bob's result, once $\lambda$ is given. Different interpretations of quantum theory give up different halves.)

Together the three give the **local hidden-variable** form, the same formula met in Probability Basics:

$$
p(a,b\,|\,x,y) = \int p(\lambda)\ p_A(a\,|\,x,\lambda)\ p_B(b\,|\,y,\lambda)\ d\lambda .
$$

Every such table of probabilities is a mixture of deterministic strategies (each $p_A$ and $p_B$ can be "unpacked" into deterministic ones by adding their randomness to $\lambda$). So the set of all local behaviours is a shape with flat sides and a finite number of corners, a **polytope**. In the CHSH game there are $4\times4 = 16$ corners (Alice has 4 deterministic answer patterns, Bob has 4). Its flat sides are exactly the Bell inequalities.

## The Bell–CHSH inequality and its violation

**Probability form.** Add up the four winning probabilities, one for each question pair:

$$
I = p(a{=}b\,|\,0,0) + p(a{=}b\,|\,0,1) + p(a{=}b\,|\,1,0) + p(a{\ne}b\,|\,1,1)\ \le\ 3 .
$$

*Proof:* $I$ is a straight-line (linear) function of the probability table, so its maximum over the polytope is at a corner, a deterministic strategy. There each term is 0 or 1, and at most three are 1, as shown above.

**Correlator form.** Label outcomes $\pm1$ and use correlators $E_{xy} = p(\text{same}|x,y) - p(\text{different}|x,y) = 2p(\text{same}|x,y) - 1$. Then

$$
S = E_{00} + E_{01} + E_{10} - E_{11}\ \le\ 2,\qquad\text{and in fact}\qquad S = 2I - 4 .
$$

A direct proof for deterministic answers $a_0,a_1,b_0,b_1\in\{+1,-1\}$: $S = a_0b_0 + a_0b_1 + a_1b_0 - a_1b_1 = a_0(b_0 + b_1) + a_1(b_0 - b_1)$. Since $b_0,b_1$ are each $\pm1$, one of the brackets is 0 and the other is $\pm2$. So $S = \pm2$ for every deterministic strategy, and mixtures can only give values between $-2$ and $2$.

**The quantum value.** For the strategy above, each correlator is $\cos(\alpha-\beta)$: $\cos45^\circ = \frac1{\sqrt2}$ for the first three and $\cos135^\circ = -\frac1{\sqrt2}$ for the last. So

$$
S_{\rm Q} = \tfrac1{\sqrt2} + \tfrac1{\sqrt2} + \tfrac1{\sqrt2} - \big(-\tfrac1{\sqrt2}\big) = 2\sqrt2\approx2.83,\qquad I_{\rm Q} = 2 + \sqrt2\approx3.41 .
$$

**Bell's theorem.** No theory satisfying assumptions 1–3 can reproduce the predictions of quantum mechanics. Experiments (chapter [*Bell Experiments and Loopholes*](/foundations/bell-experiments-and-loopholes/)) find $S > 2$, close to $2\sqrt2$. So nature itself is not locally causal in Bell's sense, unless the settings are secretly correlated with the particles.

## Reading the result

- **No signalling.** Bell nonlocality does not let Alice send Bob a message. Bob's results on their own are a fair coin whatever Alice does: $p(b|y)$ never depends on $x$ (see the next chapter for the proof). The correlations only show up when the two lists of results are brought together and compared.
- **No quantum theory needed to state it.** The inequality is about observed frequencies of button presses and lights. Anyone can check it without believing in qubits. That is why it underpins *device-independent* technologies.
- **Which assumption goes?** It depends on the interpretation. Bohmian mechanics gives up parameter independence (nonlocal, but in a hidden way). Collapse models give up outcome independence. Many-worlds denies that there is a single outcome to explain. Superdeterminism denies free choice. QBism and relational views deny that correlations need a causal explanation at all.
- **Perfect correlations alone prove nothing.** If Alice and Bob always measure $Z$, their perfect agreement is easy to fake: give both the same random bit at the source, like the matching envelopes in Probability Basics. It is the **combination of different settings** that defeats every local model.

<div class="takeaways">
<h6>Key takeaways</h6>

1. EPR: perfect correlations + locality ⇒ elements of reality ⇒ quantum mechanics incomplete (a valid argument whose conclusion Bell's theorem undercuts).
2. CHSH game: answers must agree unless both questions are 1. Adding the four winning conditions mod 2 gives 0 = 1, so classical players win at most 3/4.
3. With $|\Phi^+\rangle$, $E(\alpha,\beta)=\cos(\alpha-\beta)$; angles $0^\circ,90^\circ$ and $\pm45^\circ$ win with probability $\cos^2\frac\pi8\approx0.854$.
4. Local hidden-variable models = mixtures of deterministic strategies (a polytope with 16 corners in CHSH); its sides are Bell inequalities.
5. $S\le2$ locally, $S=2\sqrt2$ quantum; equivalently $I\le3$ versus $2+\sqrt2$.
6. Bell violation needs no trust in quantum theory and never allows signalling.

</div>
