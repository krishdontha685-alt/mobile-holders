// Original soundtrack and sound effects, synthesised with the Web Audio API.
// No audio files or copyrighted tracks are used.

let ctx = null;
let master = null;
let timer = null;
let nodes = [];

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

const SCALE = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];

export function startMusic() {
  const c = audio();
  if (!c || master) return;

  master = c.createGain();
  master.gain.value = 0;
  master.connect(c.destination);

  // Slow filter sweep on a detuned minor pad
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 700;
  filter.connect(master);

  const lfo = c.createOscillator();
  lfo.frequency.value = 0.06;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 260;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  nodes.push(lfo, lfoGain, filter);
  [110, 164.81, 220, 277.18].forEach((f, i) => {
    const o = c.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.detune.value = (i - 1.5) * 7;
    const g = c.createGain();
    g.gain.value = 0.03;
    o.connect(g);
    g.connect(filter);
    o.start();
    nodes.push(o, g);
  });

  master.gain.linearRampToValueAtTime(0.55, c.currentTime + 3);

  // Gentle plucked arpeggio, one note every half second
  let step = 0;
  timer = setInterval(() => {
    if (c.state !== 'running') return;
    const t = c.currentTime;
    const f = SCALE[(step * 3 + (step % 5 === 0 ? 2 : 0)) % SCALE.length];
    step += 1;
    const o = c.createOscillator();
    o.type = 'triangle';
    o.frequency.value = f;
    const g = c.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.1, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 1.2);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + 1.25);
  }, 520);
}

export function stopMusic() {
  if (!master || !ctx) return;
  const c = ctx;
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.linearRampToValueAtTime(0, c.currentTime + 0.8);
  clearInterval(timer);
  timer = null;
  const toStop = nodes;
  const out = master;
  nodes = [];
  master = null;
  setTimeout(() => {
    toStop.forEach((n) => {
      try {
        n.stop?.();
      } catch {
        /* already stopped */
      }
      n.disconnect?.();
    });
    out.disconnect();
  }, 900);
}

// Short mechanical "nozzle click" for each printed layer
export function playTick(volume = 0.05) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  o.type = 'square';
  o.frequency.setValueAtTime(2400, t);
  o.frequency.exponentialRampToValueAtTime(900, t + 0.012);
  const g = c.createGain();
  g.gain.setValueAtTime(volume, t);
  g.gain.exponentialRampToValueAtTime(0.0005, t + 0.02);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + 0.03);
}
