/* ---------- sound ---------- */
let AC = null;
/* Keep the audio session open between sounds. On iPhone/iPad, when page audio stops the
   system can end the AirPlay session, which also drops screen mirroring to an Apple TV.
   A silent source that never stops keeps the session alive for as long as the page is open. */
let keepAlive = null;

function ac() {
  if (!S.sound) return null;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended" || AC.state === "interrupted") AC.resume();
    if (!keepAlive) {
      try {
        const k = AC.createConstantSource ? AC.createConstantSource() : null;
        if (k) {
          k.offset.value = 0;
          k.connect(AC.destination);
          k.start();
          keepAlive = k;
        } else {
          const o = AC.createOscillator(),
            g = AC.createGain();
          g.gain.value = 0;
          o.connect(g);
          g.connect(AC.destination);
          o.start();
          keepAlive = o;
        }
      } catch (e) {
        keepAlive = true;
      }
    }
    return AC;
  } catch (e) {
    return null;
  }
}
/* festive synth: dry signal plus a small-hall reverb */
let MIX = null,
  NZ = null;

function mix() {
  const a = ac();
  if (!a) return null;
  if (MIX && MIX.a === a) return MIX;
  const master = a.createGain();
  master.gain.value = 0.9;
  const lim = a.createDynamicsCompressor();
  lim.threshold.value = -8;
  lim.ratio.value = 12;
  lim.attack.value = 0.003;
  lim.release.value = 0.18;
  master.connect(lim);
  lim.connect(a.destination);
  const rev = a.createConvolver(),
    len = (a.sampleRate * 2.2) | 0,
    ir = a.createBuffer(2, len, a.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
  }
  rev.buffer = ir;
  const wet = a.createGain();
  wet.gain.value = 0.3;
  rev.connect(wet);
  wet.connect(master);
  NZ = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
  const z = NZ.getChannelData(0);
  for (let i = 0; i < z.length; i++) z[i] = Math.random() * 2 - 1;
  return (MIX = { a, master, rev });
}
/* where notes go: straight to the speakers, or to the theme song's own fader */
let OUT = null;
/* a player's phone turns its audio engine off a moment after the last sound; the next sound wakes it.
   Never on the host: its silent source has to keep AirPlay alive (see above) */
let sndEnd = 0,
  idleT = 0;

function sndIdle(end) {
  sndEnd = Math.max(sndEnd, end);
  if (view !== "play" || idleT) return;
  idleT = setTimeout(function chk() {
    idleT = 0;
    if (!AC || view !== "play" || AC.state !== "running") return;
    const left = sndEnd + 2.5 - AC.currentTime;
    if (left > 0) idleT = setTimeout(chk, left * 1000 + 50);
    else AC.suspend().catch(() => {});
  }, 3000);
}

function send(node, rv) {
  node.connect(OUT ? OUT.bus : MIX.master);
  if (rv) {
    const g = MIX.a.createGain();
    g.gain.value = rv;
    node.connect(g);
    g.connect(OUT ? OUT.wet : MIX.rev);
  }
}
/* one note. env "pluck" decays at once; "sus" holds then fades (brass, pads) */
function osc(
  f,
  d,
  {
    type = "sine",
    v = 0.2,
    at = 0,
    att = 0.005,
    slide = 0,
    lp = 0,
    lpEnd = 0,
    det = 0,
    rv = 0.5,
    env = "pluck",
    vib = 0,
  } = {},
) {
  const m = mix();
  if (!m) return;
  const a = m.a,
    t0 = a.currentTime + at;
  const o = a.createOscillator(),
    g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t0);
  if (det) o.detune.value = det;
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + d);
  if (vib) {
    const l = a.createOscillator(),
      lg = a.createGain();
    l.frequency.value = 5.5;
    lg.gain.value = vib;
    l.connect(lg);
    lg.connect(o.frequency);
    l.start(t0);
    l.stop(t0 + d + 0.05);
  }
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(v, t0 + att);
  if (env === "sus") g.gain.linearRampToValueAtTime(v * 0.75, t0 + d * 0.7);
  g.gain.exponentialRampToValueAtTime(0.0005, t0 + d);
  let n = o;
  if (lp) {
    const fl = a.createBiquadFilter();
    fl.type = "lowpass";
    fl.Q.value = 1.5;
    fl.frequency.setValueAtTime(lp, t0);
    if (lpEnd) fl.frequency.exponentialRampToValueAtTime(lpEnd, t0 + Math.min(d, 0.25));
    o.connect(fl);
    n = fl;
  }
  n.connect(g);
  send(g, rv);
  o.start(t0);
  o.stop(t0 + d + 0.05);
  sndIdle(t0 + d);
}

function noise(d, { v = 0.15, at = 0, type = "highpass", f = 1200, fEnd = 0, q = 0.7, rv = 0.3 } = {}) {
  const m = mix();
  if (!m) return;
  const a = m.a,
    t0 = a.currentTime + at;
  const s = a.createBufferSource(),
    fl = a.createBiquadFilter(),
    g = a.createGain();
  s.buffer = NZ;
  fl.type = type;
  fl.Q.value = q;
  fl.frequency.setValueAtTime(f, t0);
  if (fEnd) fl.frequency.exponentialRampToValueAtTime(fEnd, t0 + d);
  g.gain.setValueAtTime(v, t0);
  g.gain.exponentialRampToValueAtTime(0.0005, t0 + d);
  s.connect(fl);
  fl.connect(g);
  send(g, rv);
  s.start(t0, Math.random() * 1.5);
  s.stop(t0 + d + 0.05);
  sndIdle(t0 + d);
}

const bell = (f, at = 0, v = 0.12, d = 1.3) =>
  [
    [1, 1],
    [2.76, 0.4],
    [5.4, 0.2],
    [8.93, 0.1],
  ].forEach(([p, k], i) => osc(f * p, d / (1 + i * 0.7), { v: v * k, at, att: 0.002, rv: 0.6 }));

const mar = (f, at = 0, v = 0.18) => {
  osc(f, 0.4, { v, at, att: 0.002, rv: 0.35 });
  osc(f * 4, 0.07, { v: v * 0.35, at, att: 0.001, rv: 0.2 });
};

const brass = (f, d, at = 0, v = 0.12, slide = 0) =>
  [-9, 9].forEach((det) =>
    osc(f, d, {
      type: "sawtooth",
      v: v / 2,
      at,
      att: 0.035,
      det,
      lp: f * 1.3,
      lpEnd: f * 6,
      slide,
      env: "sus",
      rv: 0.45,
      vib: d > 0.6 ? f * 0.012 : 0,
    }),
  );

const kick = (at = 0) => osc(160, 0.45, { v: 0.55, at, slide: 42, rv: 0.05 });

const crash = (at = 0, v = 0.16) => {
  noise(1.8, { v, at, f: 5200, rv: 0.6 });
  noise(0.25, { v: v * 0.8, at, type: "bandpass", f: 3000, q: 0.6, rv: 0.3 });
};
/* original variety-show opener: whistle + snare pickup, 3 driving bars, big finish (~6.5s) */
const hat = (at, v = 0.05) => noise(0.05, { v, at, f: 7000, rv: 0.05 });

const snare = (at, v = 0.2) => {
  noise(0.16, { v, at, type: "bandpass", f: 1800, q: 0.7, rv: 0.2 });
  osc(190, 0.09, { v: v * 0.5, at, att: 0.001, rv: 0.1 });
};

const tom = (f, at) => osc(f, 0.28, { v: 0.32, at, att: 0.002, slide: f * 0.6, rv: 0.25 });

const bass = (f, at, d) =>
  osc(f, d, { type: "sawtooth", v: 0.16, at, att: 0.004, lp: f * 5, lpEnd: f * 1.5, rv: 0.05 });
