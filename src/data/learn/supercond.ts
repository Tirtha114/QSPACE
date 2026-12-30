import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  superconductivity: {
    needs: ["solid/free-electrons-in-metals"],
    simple: r`Cool lead to seven degrees above absolute zero, and its electrical resistance vanishes. Not small: zero. A current started in a ring of such metal keeps going for years with no battery.

A **superconductor** does something else as well. It pushes magnetic fields out. So a magnet placed above it floats in the air, as if resting on an invisible cushion.

Both come from one cause. Billions of electrons have joined a single quantum wave that stretches across the whole piece. To stop the current you would have to stop them all at the same moment, and nothing in the metal can do that.`,
    deeper: { t: "Why flux comes in units of h/2e", x: r`Write the common wave as $\Psi = \sqrt{n_s}\,e^{i\varphi}$. The current is $\vec j = \tfrac{2e}{m^*}n_s(\hbar\nabla\varphi-2e\vec A)$. Deep inside a ring $\vec j=0$, so $\hbar\nabla\varphi=2e\vec A$. Go once round: $\oint\nabla\varphi\cdot d\vec l=2\pi n$ because Ψ has one value at each point, and $\oint\vec A\cdot d\vec l=\Phi$. Hence $\Phi=n\,h/2e$. The 2 shows that the carriers are **pairs**. A trapped flux can only change by whole units, and each jump must pass a high barrier. That is why the current lasts.` },
    worked: { q: r`Aluminium has a London penetration depth of 16 nm at $T=0$. How much of an outside field is left 50 nm below the surface, and at $T=0.95\,T_c$ with $\lambda = \lambda_0/\sqrt{1-(T/T_c)^4}$?`, s: [r`$B(x) = B_0e^{-x/\lambda}$: $e^{-50/16}$.`, r`At $0.95T_c$: $1-0.8145=0.1855$, so $\lambda = 16/0.4307 = 37$ nm.`, r`$e^{-50/37.1}$.`], a: r`4.4% when cold, 26% near $T_c$: the field creeps in as the superconductor weakens.` },
    quiz: [
      { q: r`What is the flux quantum $h/2e$, in $10^{-15}$ Wb?`, n: 2.068, tol: 0.005, unit: r`$\times10^{-15}$ Wb`, why: r`The 2 stands for Cooper pairs.`, calc: "h/(2*e)*1e15" },
      { q: r`What fraction of the field is left at three penetration depths, in %?`, n: 4.98, unit: "%", why: r`$e^{-3}$.`, calc: "100*exp(-3)" },
      { q: r`What separates a superconductor from a merely perfect conductor?`, o: ["Zero resistance", "It expels a field that was already inside when it is cooled", "Its colour", "Its heat capacity"], a: 1, why: r`The Meissner effect. A perfect conductor would only keep the field constant.` },
      { q: r`$T_c$ of mercury falls slightly for heavier isotopes, as $M^{-1/2}$. This points to…`, o: ["magnetism", "a role for vibrating atoms", "nuclear forces", "impurities"], a: 1, why: r`Phonon frequencies go as $M^{-1/2}$.` },
    ],
    story: { y: 1911, t: "Mercury practically zero", x: r`Heike Kamerlingh Onnes was the first to make liquid helium and the only one who had it. On 8 April 1911 his assistant Gilles Holst measured mercury at 4.2 K. Onnes wrote in his notebook: "Mercury practically zero." They thought of a short circuit, until a young helper who should have watched the pressure nodded off, the temperature rose, and the resistance came back before their eyes.` },
  },
  "ginzburg-landau-theory-and-vortices": {
    needs: ["supercond/superconductivity", "materials/phase-transitions-and-critical-phenomena"],
    simple: r`Some superconductors give up at once when the magnetic field gets too strong. Others compromise. They let the field in through thin tubes, called **vortices**. In the middle of each tube the metal is normal, and around it a current whirls for ever.

Each tube carries exactly the same amount of field. They repel one another and settle into a neat triangular pattern, which you can see with a microscope.

If the tubes move, energy is lost and the resistance returns. So engineers put in tiny flaws on purpose to pin them down. Without this there would be no magnets for hospitals or for CERN.`,
    deeper: { t: "The sign of the surface energy", x: r`At a border between normal and superconducting regions, the order parameter recovers over ξ and the field decays over λ. The layer of thickness ξ loses condensation energy, the layer λ gains field energy: $\sigma\approx\tfrac{B_c^2}{2\mu_0}(\xi-\lambda)$. For $\kappa=\lambda/\xi<1/\sqrt2$ it is positive, and the borders are kept short: type I. For $\kappa>1/\sqrt2$ it is negative. The superconductor makes as much border as it can, until each normal thread carries the smallest possible flux, $h/2e$. Abrikosov found the lattice in 1953. Landau did not believe it, and it was published only in 1957.` },
    worked: { q: r`NbTi has $B_{c2}=14.5$ T at low temperature. Find ξ and the distance between vortices at 8 T.`, s: [r`$B_{c2} = \dfrac{\Phi_0}{2\pi\xi^2}$, so $\xi=\sqrt{2.07\times10^{-15}/(2\pi\times14.5)}$.`, r`Triangular lattice: $a = 1.075\sqrt{\Phi_0/B}$.`], a: r`$\xi=4.8$ nm and $a=17$ nm. The flaws that pin vortices should be a few nanometres in size.` },
    quiz: [
      { q: r`What coherence length belongs to $B_{c2}=14.5$ T, in nm?`, n: 4.76, unit: "nm", why: r`$\sqrt{\Phi_0/2\pi B_{c2}}$.`, calc: "sqrt(phi0/(2*pi*14.5))*1e9" },
      { q: r`How many vortices are there per µm² at 1 T?`, n: 484, tol: 0.01, why: r`$B/\Phi_0$.`, calc: "1e-12/phi0" },
      { q: r`A superconductor is type II when…`, o: [r`$\kappa<1/\sqrt2$`, r`$\kappa>1/\sqrt2$`, r`$T>T_c$`, "it is a pure element"], a: 1, why: r`Then the surface energy is negative.` },
      { q: r`Why must vortices be pinned in a magnet coil?`, o: ["They would escape", "Moving vortices create a voltage and heat", "They destroy the crystal", "To raise $T_c$"], a: 1, why: r`The current pushes them sideways with $\vec j\times\vec\Phi_0$.` },
    ],
    story: { y: 1957, t: "Abrikosov in the drawer", x: r`Alexei Abrikosov showed Lev Landau a strange new solution of the Ginzburg–Landau equations, with threads of magnetic field in a regular pattern. Landau did not like it, and Abrikosov put it in a drawer. Four years later Feynman's work on vortices in liquid helium made it respectable, and he published. The threads were made visible in 1967 with fine iron powder. The Nobel Prize came in 2003.` },
  },
  "bcs-theory": {
    needs: ["supercond/superconductivity", "mechanics/identical-particles", "solid/lattice-vibrations-and-phonons"],
    simple: r`Electrons repel each other. How can they form pairs? Think of two people on a soft mattress. The first makes a dip, and the second rolls toward it. In a metal, one electron pulls the positive atoms a little closer as it rushes by. When it is gone, they are still leaning in, and that attracts a second one.

The pairs are huge, about a thousand atoms across, so millions of them overlap. They move in step, as one.

To break a pair costs a certain least amount of energy. When it is cold, a bump with an atom cannot pay that price. So there are no bumps, and no resistance.`,
    deeper: { t: "Why perturbation theory could never find it", x: r`The gap is $\Delta = 2\hbar\omega_De^{-1/N(0)V}$. As a function of $V$, this has an essential singularity at $V=0$: every derivative vanishes there. So no matter how many orders of perturbation theory you add up, you get exactly zero. For forty years the best theorists failed, among them Bohr, Heisenberg, Landau, Bloch and Feynman. The way in was Cooper's problem: two electrons above a filled sea bind for **any** attraction, because the sea makes the density of states finite at the bottom, as in two dimensions.` },
    worked: { q: r`Aluminium: $T_c=1.18$ K, $\Theta_D=428$ K. Find $\Delta(0)$ and $N(0)V$ from the BCS formulas.`, s: [r`$\Delta(0) = 1.764\,k_BT_c = 1.764\times0.0862\times1.18$ meV.`, r`$k_BT_c = 1.134\,\hbar\omega_De^{-1/N(0)V}$.`, r`$1/N(0)V = \ln(1.134\times428/1.18) = \ln411$.`], a: r`$\Delta=0.18$ meV and $N(0)V=0.166$. Light of $2\Delta/h=87$ GHz starts to break pairs.` },
    quiz: [
      { q: r`What is $2\Delta(0)/k_BT_c$ in weak-coupling BCS theory?`, n: 3.528, tol: 0.01, why: r`$2\times1.764$, the same for all weak superconductors.`, calc: "2*1.764" },
      { q: r`What is Δ(0) of niobium ($T_c=9.26$ K) by the weak-coupling formula, in meV?`, n: 1.408, unit: "meV", why: r`Measured: 1.55, because the coupling is stronger.`, calc: "1.764*kB*9.26/e*1000" },
      { q: r`How do electrons in a pair differ (in simple superconductors)?`, o: ["Equal momentum, equal spin", "Opposite momentum, opposite spin", "Opposite charge", "Different mass"], a: 1, why: r`$(\vec k\uparrow,-\vec k\downarrow)$: total momentum and spin zero.` },
      { q: r`Which metals superconduct best in the BCS picture?`, o: ["The best normal conductors", "Those whose electrons couple strongly to vibrations", "Magnetic ones", "The purest ones"], a: 1, why: r`That is why copper and gold do not superconduct, and lead does.` },
    ],
    story: { y: 1957, t: "The youngest letter in BCS", x: r`Robert Schrieffer, a student of 25, wrote down the wavefunction on a New York subway train, coming from a meeting in Hoboken. John Bardeen, his supervisor, looked at it and was convinced within days. Leon Cooper had shown the winter before that electrons can pair. Bardeen refused to let his second Nobel Prize overshadow the younger two. He is still the only person to have won the physics prize twice.` },
  },
  "andreev-reflection-and-tunnelling": {
    needs: ["supercond/bcs-theory", "mechanics/one-dimensional-problems"],
    simple: r`What happens when a single electron from an ordinary metal wants to enter a superconductor? Inside, only pairs are allowed. So it grabs a second electron, and the two go in together. In the metal a gap is left, a **hole**, and it flies back exactly along the path the first electron came.

It is a very odd mirror. An electron goes in, and its opposite comes out, the same way it came.

If there is a thin barrier instead, a few electrons tunnel through, but only if they have enough energy to jump over the gap. So with a simple electrical measurement you can read off the energy that holds the pairs together.`,
    deeper: { t: "Andreev bound states", x: r`Between two superconductors with phase difference φ, an electron turns into a hole on the right and back into an electron on the left. The phase it collects must be a multiple of $2\pi$, which gives $E_A = \pm\Delta\sqrt{1-T\sin^2(\varphi/2)}$ for a short channel with transmission $T$. The Josephson current is $I = \tfrac{2e}\hbar\,\partial E/\partial\varphi$. For small $T$ this is Josephson's sine. For $T=1$ the levels cross at $\varphi=\pi$, and in a topological superconductor the crossing is protected, which would make the current repeat only after $4\pi$.` },
    worked: { q: r`In the BTK model with barrier strength $Z$, the conductance of a normal contact is $1/(1+Z^2)$. Find the conductance at zero voltage for $Z=0$ and $Z=1$ relative to the normal state.`, s: [r`At $E=0$: Andreev probability $A = \dfrac{1}{(1+2Z^2)^2}$.`, r`Conductance: $(1+A-B) = 2A$ because $A+B=1$ inside the gap.`, r`Divide by $1/(1+Z^2)$.`], a: r`$Z=0$: 2, twice the normal value. $Z=1$: $\tfrac{2}{9}\times2 = 0.44$. A tunnel barrier gives nearly zero.` },
    quiz: [
      { q: r`How many electron charges cross in one Andreev reflection?`, n: 2, tol: 0.001, why: r`One pair enters the superconductor.`, calc: "2" },
      { q: r`What is the relative zero-voltage conductance in the BTK model for $Z=1$?`, n: 0.444, why: r`$2(1+Z^2)/(1+2Z^2)^2$.`, calc: "2*2/9" },
      { q: r`Andreev reflection into a ferromagnet that is 100% spin polarised is…`, o: ["perfect", "impossible", "doubled", "random"], a: 1, why: r`The partner with opposite spin is missing. So the effect measures spin polarisation.` },
      { q: r`Who first measured the gap by tunnelling?`, o: ["Bardeen", "Giaever", "Meissner", "Josephson"], a: 1, why: r`Ivar Giaever, in 1960, with oxidised aluminium and evaporated lead.` },
    ],
    story: { y: 1960, t: "The engineer who took a course", x: r`Ivar Giaever was a mechanical engineer at General Electric who was catching up on physics in evening classes. When the lecturer explained the superconducting gap, Giaever realised that he could simply measure it, with the thin films he was already making in the lab. He put an aluminium film, a layer of oxide and a lead film into liquid helium, and there was the gap, in a graph you could draw with a pencil. It brought him a share of the 1973 Nobel Prize.` },
  },
  "josephson-effects": {
    needs: ["supercond/superconductivity", "mechanics/the-wkb-approximation"],
    simple: r`Put two superconductors so close that only a sliver of insulator, a few atoms thick, lies between them. A current flows across with **no voltage at all**. The two great quantum waves have reached out to each other.

Now apply a small voltage. The current begins to swing back and forth, very fast and very regularly. One millionth of a volt gives 484 million swings a second, in any laboratory in the world. That is how the volt is kept today.

Two such junctions in a ring make a **SQUID**, the most sensitive magnetic sensor we have. It can feel the currents in your brain.`,
    deeper: { t: "The tilted washboard", x: r`A real junction has capacitance $C$ and resistance $R$: $\tfrac{\hbar C}{2e}\ddot\varphi+\tfrac{\hbar}{2eR}\dot\varphi+I_c\sin\varphi=I$. This is a ball on a washboard tilted by the current. At rest in a dip: zero voltage. Rolling: a voltage $V = \tfrac\hbar{2e}\langle\dot\varphi\rangle$. If damping is weak, the ball keeps rolling when you lower the tilt again, and this gives hysteresis. At very low temperature the ball can tunnel out of its dip. In 1985 Clarke, Devoret and Martinis saw this for a circuit big enough to hold in your hand. It earned them the Nobel Prize in 2025.` },
    worked: { q: r`A SQUID loop has an area of 100 µm × 100 µm. What change of field sweeps through one full period?`, s: [r`One period is one flux quantum $\Phi_0=2.07\times10^{-15}$ Wb.`, r`$\Delta B = \Phi_0/A = 2.07\times10^{-15}/10^{-8}$ T.`], a: r`0.2 µT, a 250th of the Earth's field. Electronics can resolve a millionth of a period, that is femtoteslas with a larger pick-up coil.` },
    quiz: [
      { q: r`What is the Josephson frequency for 1 µV, in MHz?`, n: 483.6, tol: 0.005, unit: "MHz", why: r`$2e/h$.`, calc: "2*e/h*1e-6/1e6" },
      { q: r`How high are the Shapiro steps at 70 GHz, in µV?`, n: 144.7, tol: 0.01, unit: "µV", why: r`$hf/2e$. Voltage standards put many thousands of junctions in series.`, calc: "h*70e9/(2*e)*1e6" },
      { q: r`Why is a Josephson junction the heart of superconducting qubits?`, o: ["It is a perfect resistor", "It is an inductor that is nonlinear and has no loss", "It is magnetic", "It is warm"], a: 1, why: r`Nonlinearity makes the level spacings unequal, so two levels can be singled out.` },
      { q: r`The largest current of a SQUID varies with flux as…`, o: [r`$2I_c|\cos(\pi\Phi/\Phi_0)|$`, r`$I_c\Phi$`, r`$I_c\sin(\pi\Phi/\Phi_0)/(\pi\Phi/\Phi_0)$`, "a constant"], a: 0, why: r`Two-slit interference. The third option is a single wide junction: one-slit diffraction.` },
    ],
    story: { y: 1962, t: "A student against a double laureate", x: r`Brian Josephson was 22, a student in Cambridge, when he predicted a current without voltage. John Bardeen, who had already won one Nobel Prize and would win a second, said in print that it could not happen. The two debated in public in London that autumn. Philip Anderson, who had taught Josephson, went home and measured it with John Rowell a few months later. Josephson was right, and he shared the 1973 prize.` },
  },
  "superconducting-qubits": {
    needs: ["supercond/josephson-effects", "information/qubits-and-gates"],
    simple: r`An atom has separate energy levels, and you can use two of them as a qubit. But atoms are small and hard to hold. So engineers build **artificial atoms**: little circuits of superconducting metal on a chip, a fraction of a millimetre wide.

A trillion electrons in them act together as one quantum object. The circuit has levels like an atom, and microwaves can flip it from one to another in a few billionths of a second.

The special part is a Josephson junction. It makes the steps between the levels unequal. Without this the microwave could not tell the first step from the second, and you would climb the whole ladder.`,
    deeper: { t: "Why the transmon won", x: r`$H = 4E_C(\hat n-n_g)^2-E_J\cos\hat\varphi$. For $E_J\sim E_C$ the levels move with the offset charge $n_g$, and stray charges ruin the qubit within nanoseconds. Raise $E_J/E_C$ to about 50 and the charge dependence dies **exponentially**, as $e^{-\sqrt{8E_J/E_C}}$, while the anharmonicity shrinks only slowly, to $-E_C$. In numbers: $f_{01}\approx(\sqrt{8E_JE_C}-E_C)/h\approx5$ GHz with $E_C/h\approx250$ MHz. That small anharmonicity is the price: pulses must be shaped carefully or they leak into the third level.` },
    worked: { q: r`A transmon has $E_J/h=12.5$ GHz and $E_C/h=0.25$ GHz. Find its first two transition frequencies.`, s: [r`$\sqrt{8E_JE_C}/h = \sqrt{8\times12.5\times0.25} = 5.0$ GHz.`, r`$f_{01} = 5.0-0.25$.`, r`$f_{12} = f_{01}-E_C/h$.`], a: r`4.75 GHz and 4.50 GHz. A pulse much shorter than $1/(250\ \text{MHz}) = 4$ ns could not tell them apart.` },
    quiz: [
      { q: r`What is $f_{01}$ of a transmon with $E_J/h=20$ GHz and $E_C/h=0.3$ GHz, in GHz?`, n: 6.628, tol: 0.01, unit: "GHz", why: r`$\sqrt{8E_JE_C}-E_C$.`, calc: "sqrt(8*20*0.3)-0.3" },
      { q: r`What is $e^2/2C$ for $C=75$ fF as a frequency, in MHz?`, n: 258, tol: 0.01, unit: "MHz", why: r`The charging energy of a typical transmon.`, calc: "e**2/(2*75e-15)/h/1e6" },
      { q: r`Why does a plain LC circuit make a bad qubit?`, o: ["It has resistance", "All its level spacings are equal", "It is too small", "It has only one level"], a: 1, why: r`A pulse for $0\to1$ also drives $1\to2$, and so on.` },
      { q: r`How is a transmon read out?`, o: ["With a voltmeter", "It shifts the frequency of a nearby microwave resonator", "By warming it", "By counting electrons"], a: 1, why: r`Dispersive readout: you probe the resonator and never touch the qubit directly.` },
    ],
    story: { y: 1999, t: "Two nanoseconds that counted", x: r`At NEC in Japan, Yasunobu Nakamura, Yuri Pashkin and Jaw-Shen Tsai saw a circuit swing between two quantum states under their control for the first time. It lasted about two nanoseconds. Since then the lifetime has grown more than a hundred-thousandfold, to about a millisecond in the best devices, a quantum version of Moore's law. Koch and colleagues at Yale invented the transmon in 2007.` },
  },
  "unconventional-and-high-temperature-superconductors": {
    needs: ["supercond/bcs-theory", "materials/strongly-correlated-systems"],
    simple: r`For 75 years no superconductor worked above 23 K. Then, in 1986, a ceramic that should not conduct at all broke every record. A year later a relative worked at 93 K, warm enough to be cooled with liquid nitrogen, which is cheaper than milk.

In these materials the pairs have a shape like a four-leaf clover, and the glue is probably not vibration but magnetism. Nobody knows for certain. It is one of the great open questions of physics.

Under enormous pressure, hydrogen-rich compounds superconduct near −20 °C. A material that did it on your desk would change the world. Several claims have been made. None has held up so far.`,
    deeper: { t: "How the clover was proved", x: r`In a d-wave state the pair wavefunction changes sign when you turn by $90^\circ$. Van Harlingen, and later Tsuei and Kirtley, used this. A ring of YBCO made of three crystals turned against each other contains an odd number of sign changes. So the phase cannot close, and the ring makes its own current to add the missing π. Even without any field it holds **half** a flux quantum. A magnetic microscope showed exactly $\Phi_0/2$ in this ring and zero in the control rings. No explanation in terms of a gap that merely varies in size can produce that.` },
    worked: { q: r`A d-wave gap is $\Delta(\theta)=\Delta_0\cos2\theta$. Where are its nodes, and how does the number of excitations at low $T$ differ from the s-wave case?`, s: [r`$\cos2\theta=0$ at $\theta=45^\circ,135^\circ,\dots$: four nodes.`, r`Near a node $E\propto$ distance, so the density of states is linear: $N(E)\propto E$.`, r`Number of excitations $\propto\int N(E)f(E)dE\propto T^2$.`], a: r`A power law instead of $e^{-\Delta/k_BT}$. The penetration depth then changes linearly with $T$, as seen in clean YBCO.` },
    quiz: [
      { q: r`How much flux does the three-crystal YBCO ring hold on its own, in units of $\Phi_0$?`, n: 0.5, tol: 0.005, why: r`The signature of a sign change.`, calc: "0.5" },
      { q: r`At what temperature does nitrogen boil, in K?`, n: 77.4, tol: 0.01, unit: "K", why: r`YBCO at 93 K was the first superconductor above it.`, calc: "77.36" },
      { q: r`MgB₂ ($T_c=39$ K) is special because…`, o: ["it is d-wave", "it has two different gaps on two kinds of bands", "it is magnetic", "it contains copper"], a: 1, why: r`A conventional phonon superconductor, found only in 2001 although the powder had been on shelves for decades.` },
      { q: r`The parent compounds of the cuprates are…`, o: ["good metals", "antiferromagnetic Mott insulators", "ferromagnets", "semiconductors with a small gap"], a: 1, why: r`Superconductivity appears when you remove about 16% of the electrons from the copper–oxygen planes.` },
    ],
    story: { y: 1987, t: "The Woodstock of physics", x: r`Georg Bednorz and Alex Müller at IBM near Zürich had searched among oxides on their own, hardly telling anyone, since the idea sounded odd. On 18 March 1987 the American Physical Society squeezed in an extra session on the new materials in New York. Nearly two thousand people crammed into the ballroom and the corridors, and the talks ran until after three in the morning. The two received the Nobel Prize that same year, the fastest ever.` },
  },
} satisfies Record<string, Learn>;
