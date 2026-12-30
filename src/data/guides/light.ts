// Guides for the labs of Part X.
import type { Guide } from "../guide-types";
export default {
  blackbody_lab: {
    ask: { q: "You double the temperature of a glowing oven. How much more power does it give off?", o: ["Twice as much", "Four times", "Sixteen times"], a: 2, why: "The power grows as the fourth power of the temperature: 2 × 2 × 2 × 2 = 16." },
    tour: [
      { do: [["tab", "The glowing oven"], ["Temperature", 1500]], say: "At 1500 K the oven glows a dull red. Nearly all its light is infrared, which you cannot see." },
      { do: [["Temperature", 5800]], say: "Now it is as hot as the Sun's surface. The peak has moved into the visible, and the colour is close to white." },
      { do: [["Compare with", "classical law"]], say: "The dashed curve is the old theory. It fits at long wavelengths, then runs off to infinity. Planck repaired this by letting light come only in portions." },
      { do: [["tab", "The glow of the universe"], ["Your temperature", 2.725]], say: "The same law, for the coldest oven there is: the whole sky. The points were measured by the COBE satellite, and they fit a temperature of 2.725 K." },
    ],
    goals: [
      { t: "Make the oven glow so that its peak lies at 500 nm.", is: [["Peak wavelength", "~", 500]], hint: "Hotter means shorter wavelengths. The Sun does it at about 5800 K.", by: [["Temperature", 5800]] },
      { t: "Fit the temperature of the universe: bring the misfit below 1 MJy/sr.", is: [["Typical misfit", "<", 1]], hint: "It lies between 2.70 K and 2.75 K.", by: [["tab", "The glow of the universe"], ["Your temperature", 2.725]] },
    ],
  },
  photoelectric_lab: {
    ask: { q: "Red light does not free any electrons from sodium. What helps?", o: ["Much brighter red light", "Weak blue light", "Waiting longer"], a: 1, why: "Each electron takes one photon. A red photon has too little energy, however many of them there are. A blue one has enough." },
    tour: [
      { do: [["tab", "The tube"], ["Metal", "Sodium"], ["Wavelength", 650], ["Brightness", 100]], say: "Bright red light on sodium. Nothing happens: each photon carries less energy than the work function." },
      { do: [["Wavelength", 400], ["Brightness", 20]], say: "Weak violet light. Electrons fly at once." },
      { do: [["Voltage on the collector", -0.5]], say: "A negative voltage pushes them back. Only the fastest still arrive." },
      { do: [["Voltage on the collector", -0.8]], say: "Now none arrive. This stopping voltage tells you the energy of the fastest electrons." },
      { do: [["tab", "Planck's constant"], ["press", "Take five readings"]], say: "Stopping voltages for three metals. The lines are parallel, and their slope is Planck's constant." },
    ],
    goals: [
      { t: "Free electrons from platinum.", is: [["ctl:Metal", "has", "Platinum"], ["Current", ">", 0]], hint: "Platinum holds its electrons tightly. You need ultraviolet light.", by: [["Metal", "Platinum"], ["Wavelength", 190]] },
      { t: "Measure Planck's constant.", is: [["Slope", ">", 0]], hint: "Take readings with several metals and wavelengths, then look at the second tab.", by: [["tab", "Planck's constant"], ["press", "Take five readings"]] },
    ],
  },
  franck_hertz_lab: {
    ask: { q: "The voltage on a tube full of mercury vapour goes up steadily. What does the current do?", o: ["It climbs steadily", "It climbs, drops, climbs again, drops again", "It stays the same"], a: 1, why: "Whenever the electrons reach 4.9 eV they can give exactly this portion to an atom, and then they are too slow to arrive." },
    tour: [
      { do: [["Accelerating voltage", 4]], say: "At 4 V the electrons bounce off the atoms without losing energy." },
      { do: [["Accelerating voltage", 7]], say: "Now they can lose 4.9 eV near the grid. The current has dropped, and a thin layer of the gas glows." },
      { do: [["Accelerating voltage", 17]], say: "Three portions, three glowing layers." },
      { do: [["press", "Sweep the voltage"]], say: "The whole curve. The distance between the dips is always the same: the size of one step in the atom." },
    ],
    goals: [
      { t: "Make five glowing layers in the tube.", is: [["Glowing layers", "=", 5]], hint: "Each layer needs another 4.9 V.", by: [["Accelerating voltage", 27]] },
      { t: "Find a gas that needs more than 10 eV for its first step.", is: [["First excited level", ">", 10]], hint: "There are only two gases to choose from.", by: [["Gas", "Neon"]] },
    ],
  },
  statistics_lab: {
    ask: { q: "Ten fermions at a very low temperature: where do they sit?", o: ["All on the lowest shelf", "One on each of the ten lowest shelves", "Anywhere"], a: 1, why: "No two fermions can share a state. They fill the shelves from below, even at absolute zero." },
    tour: [
      { do: [["Particles", "fermions"], ["Temperature", 0.2]], say: "Cold fermions: one on each shelf, and a sharp edge at the top. Metals look like this inside." },
      { do: [["Particles", "bosons"]], say: "The same number of bosons at the same temperature. All of them drop to the lowest shelf." },
      { do: [["Particles", "classical"]], say: "Classical particles also collect at the bottom, but they do not attract each other into the same state." },
      { do: [["Temperature", 12], ["Number of particles", 4]], say: "Hot and thin: now there is room for everybody, and the three kinds behave almost alike." },
    ],
    goals: [{ t: "Make bosons gather: more than 90 % on the lowest shelf.", is: [["Share on the lowest", ">", 90]], hint: "Bosons, cold, and wait a moment while the average builds up.", by: [["Particles", "bosons"], ["Temperature", 0.2]] }],
  },
  heat_engine_lab: {
    ask: { q: "Can an engine made of a single spin beat Carnot's limit?", o: ["Yes, quantum engines are better", "No", "Only at low temperature"], a: 1, why: "The limit follows from the second law, and that law holds for a single spin as well, on average." },
    tour: [
      { do: [["Gap in contact with the hot", 2], ["Gap in contact with the cold", 1]], say: "One spin, two baths. The magnet makes the gap wide for the hot bath and narrow for the cold one. The enclosed area is the work." },
      { do: [["Gap in contact with the hot", 3.8]], say: "A wider gap gives a better efficiency, but less work per round." },
      { do: [["Gap in contact with the hot", 4.5]], say: "Too wide: now the machine pumps heat from cold to hot and needs work. It has become a refrigerator." },
      { do: [["Gap in contact with the hot", 2], ["Cold bath temperature", 0.5]], say: "A colder cold bath helps both the work and the limit." },
    ],
    goals: [
      { t: "Turn the engine into a refrigerator.", is: [["Runs as", "has", "refrigerator"]], hint: "Make the ratio of the gaps larger than the ratio of the temperatures.", by: [["Gap in contact with the hot", 4.8]] },
      { t: "Get more than 0.25 of work per cycle.", is: [["Work per cycle", ">", 0.25], ["Runs as", "has", "engine"]], hint: "Use the greatest difference of temperature you can get.", by: [["Hot bath temperature", 10], ["Cold bath temperature", 0.2], ["Gap in contact with the hot", 5], ["Gap in contact with the cold", 1.2]] },
    ],
  },
  hom_lab: {
    ask: { q: "Two identical photons reach a half-silvered mirror from the two sides at the same moment. How do they leave?", o: ["Always one on each side", "Always together, on the same side", "Half and half"], a: 1, why: "The two ways to leave separately (both pass, both bounce) cancel each other exactly." },
    tour: [
      { do: [["Path difference", 120]], say: "One photon comes later than the other. They behave like two coins: in half of the cases both detectors click." },
      { do: [["Path difference", 0]], say: "Now they arrive together, and the double clicks stop." },
      { do: [["press", "Scan the delay"]], say: "The famous dip, measured by Hong, Ou and Mandel in 1987. Its width tells how long a photon is." },
      { do: [["Path difference", 0], ["Turn one polarisation", 90]], say: "Turn the polarisation of one of them. Now they could be told apart, and the effect is gone." },
    ],
    goals: [
      { t: "Make the two photons perfectly alike.", is: [["How alike", ">", 99]], hint: "Same time, same polarisation.", by: [["Path difference", 0], ["Turn one polarisation", 0]] },
      { t: "Make short photons: a colour spread of at least 15 nm, and still alike.", is: [["ctl:Colour spread", ">", 14.9], ["How alike", ">", 95]], hint: "A wide spread makes a narrow dip, so the delay must be exact.", by: [["Colour spread", 16], ["Path difference", 0]] },
    ],
  },
  photon_stats_lab: {
    ask: { q: "You shine very weak laser light on a detector: one photon on average per flash. How often are there two?", o: ["Never", "In about 18 % of the flashes", "In half of them"], a: 1, why: "A laser gives a random number of photons. With an average of one, two come in 18 % and none in 37 % of the flashes. Weak laser light is not a single-photon source." },
    tour: [
      { do: [["Light from", "laser"]], say: "Laser light: a round hill away from the centre. The number of photons scatters around the average." },
      { do: [["Light from", "lamp"]], say: "A lamp: the hill sits in the middle, and the photons come in bunches. g²(0) = 2." },
      { do: [["Light from", "exactly n photons"]], say: "An exact number of photons. The function W goes below zero, which no classical light can do." },
      { do: [["Light from", "squeezed vacuum"]], say: "Squeezed light: quieter than nothing in one direction and noisier in the other. Gravitational-wave detectors use it." },
      { do: [["Light from", "cat state"]], say: "Two laser waves at once. The ripples between the two hills are the sign of a real superposition." },
    ],
    goals: [
      { t: "Find light whose photons keep their distance: g²(0) below 0.8.", is: [["g²(0)", "<", 0.8]], hint: "Which source gives an exact number?", by: [["Light from", "exactly n photons"]] },
      { t: "Find light with g²(0) above 1.9.", is: [["g²(0)", ">", 1.9]], hint: "Bunched light: hot, or squeezed.", by: [["Light from", "lamp"]] },
    ],
  },
  eraser_lab: {
    ask: { q: "A photon passes two slits, and each slit turns its polarisation differently. Nobody looks at the polarisation. Are there stripes?", o: ["Yes, since nobody looked", "No", "Only sometimes"], a: 1, why: "It is enough that the path could be found out. The mark alone destroys the stripes." },
    tour: [
      { do: [["tab", "Mark and erase"], ["Difference of the two marks", 0]], say: "No marks: clear stripes." },
      { do: [["Difference of the two marks", 90]], say: "Two opposite marks: the stripes are gone." },
      { do: [["Polariser before the screen", "halfway: erases the mark"]], say: "A polariser at 45° erases the mark. Half of the photons are lost, but the rest make stripes again." },
      { do: [["tab", "Decide later"], ["Show the dots whose partner gave", "result +"]], say: "Here the mark sits on a partner photon, measured later. The stripes appear only when you sort the dots by the partner's result." },
      { do: [["Show the dots whose partner gave", "any result"]], say: "Without sorting there is never a pattern. So nothing in the past was changed, and no message can be sent." },
    ],
    goals: [
      { t: "Get full stripes although both slits carry opposite marks.", is: [["ctl:Difference of the two marks", "=", 90], ["Contrast of the stripes", ">", 95]], hint: "Erase the mark behind the slits.", by: [["tab", "Mark and erase"], ["Polariser before the screen", "halfway: erases the mark"]] },
      { t: "Balance: stripes with 60–80 % contrast and some path knowledge.", is: [["Contrast of the stripes", ">", 60], ["Contrast of the stripes", "<", 80], ["Path knowledge", ">", 50]], hint: "Marks at 45° do it.", by: [["tab", "Mark and erase"], ["Difference of the two marks", 45]] },
    ],
  },
  laser_lab: {
    ask: { q: "Above the threshold you pump a laser harder. What happens to the number of excited atoms?", o: ["It grows", "It stays the same", "It drops to zero"], a: 1, why: "Every additional excited atom is used up at once to make light. Only the light grows." },
    tour: [
      { do: [["tab", "Switch it on"], ["Pump", 0.8]], say: "Below the threshold: the atoms are excited, but the light dies out." },
      { do: [["Pump", 1.2]], say: "Just above it: after a few spikes a steady beam appears." },
      { do: [["Pump", 4]], say: "Harder pumping gives more light. The number of excited atoms stays at one." },
      { do: [["tab", "The colours of the cavity"], ["Width of the gain", 10]], say: "Only waves that fit between the mirrors can grow. A wide gain lets many colours lase together." },
      { do: [["Width of the gain", 20], ["Gain at the centre", 6]], say: "Locked in step, many modes add up to very short pulses." },
    ],
    goals: [
      { t: "Turn more than 75 % of the pump into light.", is: [["Pump turned into light", ">", 75]], hint: "Go far above the threshold.", by: [["tab", "Switch it on"], ["Pump", 5]] },
      { t: "Make a laser with one single colour.", is: [["Modes that lase", "=", 1]], hint: "Short cavities have widely spaced modes.", by: [["tab", "The colours of the cavity"], ["Distance of the mirrors", 5], ["Width of the gain", 1.5]] },
    ],
  },
  bec_lab: {
    ask: { q: "Why does a cloud of atoms condense when it gets cold enough?", o: ["The atoms attract each other", "Their waves overlap", "They freeze to a solid"], a: 1, why: "Cold atoms have long waves. When the waves are as long as the distance between the atoms, the bosons collect in one state. No attraction is needed." },
    tour: [
      { do: [["Temperature", 300]], say: "A cold but ordinary gas: a round, wide cloud." },
      { do: [["Temperature", 180]], say: "Below the critical temperature a sharp peak grows out of the middle: the condensate." },
      { do: [["Temperature", 80]], say: "Nearly all the atoms are now in one state." },
      { do: [["Temperature", 300], ["Atoms", 6]], say: "Another way: more atoms at the same temperature. The critical temperature rises." },
    ],
    goals: [
      { t: "Make a condensate with more than 90 % of the atoms.", is: [["Condensed", ">", 90]], hint: "Go below half the critical temperature.", by: [["Temperature", 60]] },
      { t: "Reach condensation at 400 nK or warmer.", is: [["ctl:Temperature", ">", 399], ["Condensed", ">", 1]], hint: "Use more atoms and a tighter trap.", by: [["Atoms", 7], ["Trap frequency", 200], ["Temperature", 400]] },
    ],
  },
  clock_lab: {
    ask: { q: "The two pulses in an atomic clock are moved twice as far apart in time. The fringes become…", o: ["half as wide", "twice as wide", "brighter"], a: 0, why: "The phase has twice the time to build up, so a small error shows twice as clearly." },
    tour: [
      { do: [["tab", "Ramsey fringes"], ["Your oscillator is off", 0], ["Time between the pulses", 0.1]], say: "Two short pulses, 0.1 s apart. The fringes are wide." },
      { do: [["Time between the pulses", 0.5]], say: "Half a second, as in a real caesium fountain. The central fringe is about 1 Hz wide, at a frequency of 9 billion hertz." },
      { do: [["Your oscillator is off", 0.4]], say: "If the oscillator is wrong by 0.4 Hz, the number of changed atoms falls. This is how the clock notices." },
      { do: [["tab", "Keep time"], ["Atoms", "Strontium (light)"]], say: "Clocks that use light tick 47 000 times faster. That makes them so much more exact." },
    ],
    goals: [
      { t: "Set your oscillator to the atoms: more than 99 % changed.", is: [["Changed atoms", ">", 99]], hint: "Look for the central fringe.", by: [["tab", "Ramsey fringes"], ["Your oscillator is off", 0]] },
      { t: "Build a clock with an error below 10⁻¹⁸ after one day.", is: [["Error after one day", "<", 1e-18]], hint: "Light, more atoms, more time between the pulses.", by: [["tab", "Keep time"], ["Atoms", "Strontium (light)"], ["Time between the pulses", 1], ["Number of atoms", 100000]] },
    ],
  },
  bomb_lab: {
    ask: { q: "A bomb explodes when a single photon touches it. Can you ever find out with light that it works, without setting it off?", o: ["No, never", "Yes, in some of the tries", "Yes, always and at once"], a: 1, why: "In a quarter of the tries the dark detector clicks. This is possible only if something blocks the other path, and the photon did not go there." },
    tour: [
      { do: [["tab", "One pass"], ["In the lower arm sits", "dud"], ["press", "Send 100 photons"]], say: "A dud does not disturb the light. All photons go to the bright detector." },
      { do: [["In the lower arm sits", "live"], ["press", "Send 100 photons"]], say: "Live bombs: half explode, a quarter tell nothing, and a quarter are found without being touched." },
      { do: [["tab", "Many passes"], ["Number of passes", 10]], say: "Send the photon round many times, with a weak mirror. The chance of an explosion falls." },
      { do: [["Number of passes", 60]], say: "With more passes it can be made as small as you like. This is the quantum Zeno effect at work." },
    ],
    goals: [
      { t: "Find live bombs untouched in more than 95 % of the tries.", is: [["Found, untouched", ">", 95]], hint: "Many passes and no losses.", by: [["tab", "Many passes"], ["Number of passes", 80]] },
      { t: "Same task with real mirrors that lose 1 %: get above 70 %.", is: [["ctl:Light lost", "~", 1], ["Found, untouched", ">", 70]], hint: "Now there is a best number of passes: neither few nor many.", by: [["tab", "Many passes"], ["Light lost", 1], ["Number of passes", 16]] },
    ],
  },
  nuclear_lab: {
    ask: { q: "Which nuclei hold together best, counted per nucleon?", o: ["The lightest ones", "Those near iron", "The heaviest ones"], a: 1, why: "Light nuclei have too much surface, heavy ones too much charge. The best compromise is near iron and nickel, so fusion works below and fission above." },
    tour: [
      { do: [["tab", "Build a nucleus"], ["Protons", 26], ["Neutrons", 30]], say: "Iron-56, close to the top of the curve: 8.8 MeV per nucleon." },
      { do: [["Protons", 92], ["Neutrons", 146]], say: "Uranium-238. The charges push each other away, and it can lose an alpha particle." },
      { do: [["Protons", 26], ["Neutrons", 45]], say: "Too many neutrons. A neutron will turn into a proton: beta decay." },
      { do: [["tab", "The valley"], ["Number of nucleons", 200]], say: "The valley of stability in cross-section. Heavy nuclei need more neutrons than protons." },
      { do: [["tab", "Decay"], ["Isotope", "Carbon-14"], ["press", "One half-life"]], say: "After one half-life about half are left. Which one goes next is pure chance." },
    ],
    goals: [
      { t: "Build a nucleus that can decay by sending out an alpha particle.", is: [["Alpha decay", "has", "MeV"]], hint: "Take a heavy one.", by: [["tab", "Build a nucleus"], ["Protons", 92], ["Neutrons", 146]] },
      { t: "Date an old piece of wood: let carbon-14 decay until less than 30 % is left.", is: [["Left", "<", 120]], hint: "Two half-lives leave a quarter.", by: [["tab", "Decay"], ["Isotope", "Carbon-14"], ["press", "One half-life"], ["press", "One half-life"]] },
    ],
  },
  particle_lab: {
    ask: { q: "How did the LEP collider count kinds of neutrino that no detector saw?", o: ["It caught a few of them", "They make the Z boson's peak wider", "They were seen in cosmic rays"], a: 1, why: "Every kind of neutrino is one more way for the Z to decay. It lives shorter, and its peak becomes wider and lower." },
    tour: [
      { do: [["tab", "How many neutrinos?"], ["Energy of the collision", 88]], say: "Below the peak collisions seldom make a Z." },
      { do: [["Energy of the collision", 91.2], ["press", "Collide once"]], say: "On the peak: one event. Two jets, two muons, or nothing visible at all." },
      { do: [["press", "Scan the peak"]], say: "Measure along the whole peak and compare with the curves for 2, 3 and 4 kinds." },
      { do: [["tab", "A bump in the data"], ["press", "Take data"]], say: "A new particle shows itself as a small bump on a large background. Physicists speak of a discovery at 5 σ." },
    ],
    goals: [
      { t: "Count the kinds of neutrino from your own data.", is: [["Kinds of neutrino", ">", 2.5], ["Kinds of neutrino", "<", 3.5]], hint: "Scan the peak with plenty of data per point.", by: [["tab", "How many neutrinos?"], ["Data per point", 200], ["press", "Scan the peak"]] },
      { t: "Discover the hidden particle: reach 5 σ.", is: [["Significance", ">", 5]], hint: "Take data and wait. A sharper detector helps.", by: [["tab", "A bump in the data"], ["Sharpness of the detector", 0.8], ["press", "Take data"]] },
    ],
  },
} as Record<string, Guide>;
