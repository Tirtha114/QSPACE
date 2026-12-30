// The sounds of the lab: a counter's click, a soft chime, a switch. Off until the visitor turns them on; the choice is remembered.
let ctx: AudioContext | null = null, on = false, last = 0;
try { on = localStorage.getItem("qspace.sound") === "1"; } catch { /* stays off */ }
const wake = () => { if (!on) return null; ctx ??= new AudioContext(); if (ctx.state === "suspended") ctx.resume().catch(() => {}); return ctx.state === "running" ? ctx : null; };
export const sound = {
  get on() { return on; },
  set(v: boolean) { on = v; try { localStorage.setItem("qspace.sound", v ? "1" : "0"); } catch { /* not remembered */ } if (v) { wake(); setTimeout(() => sound.chime(), 60); } else ctx?.suspend(); },
  /** A Geiger-like click. Many at once are thinned out to about thirty a second. `pitch` tells detectors apart. */
  click(pitch = 1, loud = 1) {
    const now = performance.now(); if (now - last < 32) return; const c = wake(); if (!c) return; last = now;
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.setValueAtTime(1900 * pitch, t); o.frequency.exponentialRampToValueAtTime(240 * pitch, t + 0.018);
    g.gain.setValueAtTime(0.05 * loud, t); g.gain.exponentialRampToValueAtTime(1e-4, t + 0.03); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.035);
  },
  /** A key or a switch being pressed. */
  key() { const c = wake(); if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(90, t + 0.04); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(1e-4, t + 0.06); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.07); },
  /** Three rising notes: a challenge met. */
  chime() { const c = wake(); if (!c) return; [523.25, 659.25, 783.99].forEach((f, i) => { const t = c.currentTime + i * 0.09, o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.07, t + 0.015); g.gain.exponentialRampToValueAtTime(1e-4, t + 0.5); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.55); }); },
};
