---
title: "Probability Basics"
key: "Probability Basics"
part: "foundations"
order: 7
summary: "The probability you need for quantum foundations: outcomes and frequencies, joint, marginal and conditional probabilities, averages and spreads, hidden causes and the law of total probability, and mixtures."
plain: "Quantum theory predicts probabilities, and the deepest results in its foundations, such as Bell's theorem, are statements about what probabilities ordinary causes can and cannot produce. This chapter collects the probability needed for that: how to read a table of joint results, what 'given that' means, how averages and spreads are computed, and how a hidden cause that we average over shapes the statistics we see."
refs: ["J. K. Blitzstein and J. Hwang, *Introduction to Probability*, 2nd ed. (CRC Press, 2019), ch. 1–4", "V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 1–2 (behaviours and local variables)", "M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.2.5 (expectation values)"]
labs: ["hidden_variable_sandbox"]
minutes: 9
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=probability-basics"
---
## Outcomes, probabilities and frequencies

An **experiment** has a set of possible **outcomes**. A **probability distribution** assigns each outcome $a$ a number $p(a)$ such that

$$
0\le p(a)\le1\qquad\text{and}\qquad\sum_a p(a) = 1 .
$$

What do the numbers mean? The practical answer, and the one every quantum experiment relies on, is **frequencies**: repeat the experiment $N$ times, count how often outcome $a$ occurs, call it $N_a$. For large $N$ the fraction $N_a/N$ settles close to $p(a)$, and the typical deviation shrinks like $1/\sqrt N$. So to measure a probability to within about 1% you need on the order of $10^4$ runs.

**Example.** A fair die: $p(1) = \dots = p(6) = \frac16$. The probability of an even number is $p(2)+p(4)+p(6) = \frac12$: probabilities of separate outcomes add.

In quantum theory the outcomes are measurement results, and the Born rule supplies $p(a)$.

## Joint and marginal probabilities

When two things are observed together, say Alice's result $a$ and Bob's result $b$, we need the **joint probability** $p(a,b)$, "the probability that Alice gets $a$ **and** Bob gets $b$".

**Example.** Alice and Bob each get 0 or 1, with this table of joint probabilities:

| | Bob 0 | Bob 1 |
|---|---|---|
| **Alice 0** | 0.4 | 0.1 |
| **Alice 1** | 0.1 | 0.4 |

All four entries add up to 1.

The **marginal** probability of Alice's result alone is found by adding along her row (summing over whatever Bob got):

$$
p_A(a) = \sum_b p(a,b),\qquad\text{here } p_A(0) = 0.4 + 0.1 = 0.5,\quad p_A(1) = 0.5 .
$$

Likewise Bob's marginals are column sums: $p_B(0) = p_B(1) = 0.5$. Each of them, looked at alone, sees a fair coin. The interesting information, that they tend to agree, is only in the joint table.

## Conditional probability

The **conditional probability** of $a$ **given** $b$ is the probability of $a$ once we know that $b$ happened:

$$
p(a\,|\,b) = \frac{p(a,b)}{p_B(b)} .
$$

Read the vertical bar as "given". In the table above, $p(\text{Alice }0\,|\,\text{Bob }0) = \frac{0.4}{0.5} = 0.8$. Knowing Bob's result changes our odds for Alice's from 50% to 80%.

**Settings.** In foundations we also condition on **choices**, not just on outcomes. If Alice can turn a knob to setting $x$ before measuring, we write

$$
p(a\,|\,x) = \text{probability that Alice gets outcome } a \text{ when she uses setting } x .
$$

For two parties, $p(a,b\,|\,x,y)$ is the probability that Alice gets $a$ and Bob gets $b$ when Alice uses setting $x$ and Bob uses $y$. The whole collection of these numbers, for all $a,b,x,y$, is called a **behaviour** or **correlation**, and it is the raw data of every Bell experiment. The settings are chosen freely by the experimenters; they are not random outcomes of the experiment.

## Independence and correlation

Two results are **independent** if the joint probability is the product of the marginals:

$$
p(a,b) = p_A(a)\,p_B(b)\quad\text{for all } a,b .
$$

Equivalently, $p(a|b) = p_A(a)$: learning $b$ tells you nothing about $a$. Two separate fair coins have $p(a,b) = \frac14$ for every pair. The table above is **not** independent ($0.4\neq0.5\times0.5$).

**Correlation of ±1 outcomes.** It is very convenient to label two outcomes $+1$ and $-1$ instead of 0 and 1. Then the **correlator** is the average of the product $ab$:

$$
E = \sum_{a,b=\pm1} a\,b\,p(a,b) = p(\text{same}) - p(\text{different}) .
$$

It runs from $+1$ (always the same) through $0$ (no correlation) to $-1$ (always opposite). For the table above, $E = 0.8 - 0.2 = 0.6$. Bell's theorem in its most famous form (the CHSH inequality) is a statement about four such correlators.

## Averages and spreads

If the outcomes are numbers, the **average** or **expectation value** is

$$
\langle A\rangle = \sum_a a\,p(a) .
$$

For a fair die, $\langle A\rangle = \frac{1+2+3+4+5+6}{6} = 3.5$. (The average need not be a possible outcome.)

The **variance** measures the spread around the average:

$$
\mathrm{Var}(A) = \big\langle(A - \langle A\rangle)^2\big\rangle = \langle A^2\rangle - \langle A\rangle^2,
$$

and the **standard deviation** is its square root, $\Delta A = \sqrt{\mathrm{Var}(A)}$. For the die: $\langle A^2\rangle = \frac{1+4+9+16+25+36}6 = \frac{91}6$, so $\mathrm{Var} = \frac{91}6 - 3.5^2 = \frac{35}{12}$ and $\Delta A\approx1.71$.

**In quantum theory.** An observable $A = \sum_k a_kP_k$ (its spectral decomposition) gives result $a_k$ with probability $\langle\psi|P_k|\psi\rangle$. So the average is

$$
\langle A\rangle = \sum_k a_k\langle\psi|P_k|\psi\rangle = \langle\psi|\Big(\sum_ka_kP_k\Big)|\psi\rangle = \langle\psi|A|\psi\rangle .
$$

That is why the "sandwich" $\langle\psi|A|\psi\rangle$ is called the expectation value.

**Example.** Measure $Z$ (results $\pm1$) on $|+\rangle$. Each result has probability $\frac12$, so $\langle Z\rangle = 0$. Since $Z^2 = \mathbb 1$, $\langle Z^2\rangle = 1$ and $\Delta Z = \sqrt{1 - 0} = 1$: as spread out as possible. On $|0\rangle$ instead, $\langle Z\rangle = 1$ and $\Delta Z = 0$: a definite value. A state has a definite value of $A$ exactly when it is an eigenvector of $A$.

## Hidden causes and the law of total probability

Suppose a machine secretly picks one of several internal configurations $\lambda$ (Greek "lambda") with probability $q(\lambda)$, and the outcome probabilities depend on which one was picked. Then the probabilities we actually see are averages over the hidden choice:

$$
p(a) = \sum_\lambda q(\lambda)\,p(a\,|\,\lambda) .
$$

This is the **law of total probability**. Example: a bag holds a fair coin and a coin that always lands heads, and one is drawn at random. Then $p(\text{heads}) = \frac12\cdot\frac12 + \frac12\cdot1 = \frac34$.

**Correlations from a common cause.** Two sealed envelopes are prepared together: either both contain a red card or both a blue one, decided by a coin flip $\lambda$. Alice opens one in Paris, Bob the other in Tokyo, and their colours always agree. Nothing mysterious: given $\lambda$, each result is fixed, and the correlation comes from the shared cause. In general a common cause produces correlations of the form

$$
p(a,b) = \sum_\lambda q(\lambda)\,p(a\,|\,\lambda)\,p(b\,|\,\lambda),
$$

where, **once $\lambda$ is known**, Alice's and Bob's results are independent.

**With settings.** If Alice and Bob can each choose a measurement, and each result may depend only on the shared $\lambda$ and the local setting, then

$$
p(a,b\,|\,x,y) = \sum_\lambda q(\lambda)\,p(a\,|\,x,\lambda)\,p(b\,|\,y,\lambda) .
$$

This formula is the definition of a **local hidden-variable model**, and Bell's theorem proves that quantum correlations from entangled states **cannot** be written this way. Keep it in mind: everything in the chapters on nonlocality is built on it.

## Mixtures and corners

If you mix two probability distributions $p$ and $p'$, using the first with probability $w$ and the second with probability $1-w$, the result $w\,p + (1-w)\,p'$ is again a probability distribution. A set closed under such mixing is called **convex**.

The set of all probability distributions on $n$ outcomes is a convex shape (for 3 outcomes, a triangle; for 4, a tetrahedron). Its **corners** are the distributions that give one outcome with certainty, called **deterministic**. Every distribution is a mixture of corners, in exactly one way: just use the probabilities as weights.

Quantum theory differs from this picture in two famous ways, both met in the chapter on density matrices:

- The quantum state space is convex too, but it has **infinitely many** "corners" (the pure states), curved like the surface of a ball rather than a triangle.
- A mixed quantum state can be made as a mixture of pure states in **many different ways**, and no experiment can tell those ways apart.

These two differences are the seeds of contextuality and of the debates over whether the quantum state is "real".

## Worked problems

**1. Marginals and conditionals.** A table has $p(0,0) = 0.3$, $p(0,1) = 0.2$, $p(1,0) = 0.1$, $p(1,1) = 0.4$. Find $p_A(1)$ and $p(B=1\,|\,A=1)$.

$p_A(1) = 0.1 + 0.4 = 0.5$, and $p(B=1|A=1) = \frac{0.4}{0.5} = 0.8$.

**2. Correlator.** Relabel 0 as $+1$ and 1 as $-1$ in problem 1. What is $E$?

$p(\text{same}) = 0.3 + 0.4 = 0.7$, $p(\text{different}) = 0.3$, so $E = 0.4$.

**3. Quantum average.** For $|\psi\rangle = \cos\theta|0\rangle + \sin\theta|1\rangle$, find $\langle Z\rangle$ and $\langle X\rangle$.

$\langle Z\rangle = \cos^2\theta - \sin^2\theta = \cos2\theta$. $X|\psi\rangle = \sin\theta|0\rangle + \cos\theta|1\rangle$, so $\langle X\rangle = 2\sin\theta\cos\theta = \sin2\theta$. Note $\langle Z\rangle^2 + \langle X\rangle^2 = 1$: a pure state on the Bloch sphere.

**4. A common-cause model.** With probability $\frac12$ both envelopes say "+1", otherwise both say "−1". What is the correlator, and what are the marginals?

$E = +1$ (always the same), and each marginal is a fair coin. Perfect correlation with random marginals is easy classically, for one fixed measurement. Bell's theorem concerns what happens when the measurement can be chosen.

**5. Law of total probability.** A source emits $|0\rangle$ with probability $\frac13$ and $|+\rangle$ with probability $\frac23$. Measuring in the $0/1$ basis, what is $p(0)$?

$p(0) = \frac13\cdot1 + \frac23\cdot\frac12 = \frac23$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Probabilities are non-negative and add to 1; they are measured as long-run frequencies, with errors shrinking like $1/\sqrt N$.
2. Marginals sum the joint table: $p_A(a)=\sum_bp(a,b)$. Conditionals divide: $p(a|b)=p(a,b)/p_B(b)$.
3. Behaviours $p(a,b|x,y)$ are the raw data of Bell experiments; for $\pm1$ outcomes the correlator is $E=p(\text{same})-p(\text{different})$.
4. Quantum average $\langle A\rangle=\langle\psi|A|\psi\rangle$; spread $\Delta A=\sqrt{\langle A^2\rangle-\langle A\rangle^2}$.
5. Hidden causes: $p(a,b|x,y)=\sum_\lambda q(\lambda)p(a|x,\lambda)p(b|y,\lambda)$ defines local hidden-variable models.
6. Classical distributions are mixtures of finitely many deterministic corners in a unique way; quantum states are not.

</div>
