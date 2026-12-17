---
title: "Bell Experiments and Loopholes"
key: "Bell Experiments and Loopholes"
part: "foundations"
order: 20
summary: "How Bell tests are actually done, from the first photon experiments to the 2015 loophole-free tests, and the gaps (locality, detection, freedom of choice, memory) a local model could slip through."
plain: "A Bell test is only as convincing as its weakest link. If the two stations could secretly signal to each other, if too many particles go undetected, or if the settings are not truly random, a local model can fake a violation. It took about fifty years to close all the major gaps at once, which happened in 2015 in Delft, Vienna and Boulder. The 2022 Nobel Prize in Physics recognised this work."
refs: ["V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 1 (§1.5, addressing loopholes), ch. 2 (§2.6, statistics beyond i.i.d.) and Appendix B (experimental platforms)", "J.-Å. Larsson, 'Loopholes in Bell inequality tests of local realism', J. Phys. A 47, 424003 (2014)", "B. Hensen et al., Nature 526, 682 (2015)", "L. K. Shalm et al., Phys. Rev. Lett. 115, 250402 (2015)", "M. Giustina et al., Phys. Rev. Lett. 115, 250401 (2015)"]
labs: ["loophole_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=bell-experiments-and-loopholes"
---
## What a Bell test needs

In a real Bell test:

1. A **source** sends entangled particles (usually photons, sometimes atoms or electron spins) to two distant stations.
2. At each station, a **random number generator** picks a setting ($x$ for Alice, $y$ for Bob), for example the angle of a polariser.
3. A **detector** records the outcome ($a$ or $b$).
4. Afterwards, the two lists of settings and outcomes are compared, the probabilities $p(a,b|x,y)$ estimated from frequencies, and $S$ computed.

The quantum prediction is $S\approx2\sqrt2$; any local model gives $S\le2$. But a local model only has to fail if the experiment really matches the assumptions behind the inequality. Each mismatch is a **loophole**.

## A short history

- **1972.** Freedman and Clauser use polarisation-entangled photons from calcium atoms and violate a CHSH-type inequality, with fixed settings.
- **1982.** Aspect, Dalibard and Roger switch the settings while the photons are in flight (quasi-periodically, not randomly), addressing locality.
- **1998.** Weihs and colleagues (Innsbruck) use fast, truly random settings over 400 m, closing the locality loophole with photons.
- **2001.** Rowe and colleagues use trapped ions with near-perfect detection, closing the detection loophole (but the ions were close together, so not locality).
- **2015.** Three groups close locality and detection loopholes **at the same time**: Hensen and colleagues in Delft (electron spins in diamond, 1.3 km apart, linked by entanglement swapping), Giustina and colleagues in Vienna, and Shalm and colleagues at NIST in Boulder (both with photons and superconducting detectors).
- **2017–18.** "Cosmic Bell" tests choose settings using light from distant stars and quasars, emitted billions of years ago. The **BIG Bell Test** uses random bits typed by about 100,000 people worldwide.
- **2022.** Nobel Prize in Physics to Alain Aspect, John Clauser and Anton Zeilinger.

## The locality loophole

Local causality only constrains the model if Alice's setting **cannot** reach Bob's station before Bob's outcome is fixed, even at the speed of light. Otherwise a hidden signal could carry $x$ to Bob's particle and fake any correlation.

So the experiment must make Alice's setting choice and outcome **spacelike separated** from Bob's measurement. That requires fast random setting generators, fast detection, and enough distance. Light takes about 3.3 μs to travel one kilometre, so at 1.3 km (Delft) the whole sequence "choose setting, measure, record" on each side had to fit within about $\frac{1300\ \text{m}}{3\times10^8\ \text{m/s}}\approx4.3$ μs.

## The detection loophole

Detectors miss some particles. If only the runs where both sides click are kept (assuming the detected runs are a **fair sample** of all runs), a local model can cheat: the hidden instructions can say "don't get detected" exactly in the runs that would spoil the violation, depending on the setting.

To rule this out without the fair-sampling assumption, the detection efficiency $\eta$ (fraction of particles detected) must be high enough. For CHSH with a maximally entangled state the threshold is

$$
\eta > \frac{2}{1+\sqrt2}\approx82.8\% .
$$

Eberhard (1993) found that with **partly** entangled states the threshold drops to $\frac23\approx66.7\%$, a striking example of "less entanglement, more nonlocality" for a specific task. The Vienna and NIST experiments used superconducting detectors with efficiencies above 75% and an Eberhard-type inequality that counts non-detections honestly.

## Other loopholes

- **Freedom of choice (measurement independence).** The settings must be independent of the hidden variable $\lambda$. This can never be closed absolutely: a "superdeterministic" universe in which everything, including the random number generators, was correlated from the start cannot be ruled out by experiment. But it can be made very contrived, by choosing settings with light from quasars billions of years old, or with human choices.
- **Memory loophole.** Over many rounds, devices could use the history of earlier settings and outcomes. Modern analyses use statistics that don't assume the rounds are independent and identical (martingale bounds, Gill 2003), and still find violations.
- **Coincidence-time loophole.** If "coincidences" are defined by a sliding time window, a local model can exploit the timing. Fixed, pre-agreed time slots remove this.

Loophole-free tests matter beyond foundations: device-independent random number generators and key distribution are only secure if the Bell test inside them is loophole-free.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A Bell test compares settings and outcomes at two stations; each mismatch with the inequality's assumptions is a loophole.
2. Locality loophole: settings and outcomes must be spacelike separated (about 4.3 μs at 1.3 km).
3. Detection loophole: CHSH needs efficiency $\eta>2/(1+\sqrt2)\approx82.8\%$, or above 2/3 with Eberhard's partly entangled states.
4. Freedom of choice can only be pushed back (quasars, human choices), never closed absolutely.
5. 2015: first loophole-free Bell tests (Delft, Vienna, NIST); 2022 Nobel Prize to Aspect, Clauser and Zeilinger.

</div>
