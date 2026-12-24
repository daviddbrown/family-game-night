function intro() {
  const B = 0.4,
    E = 0.2,
    T = 0.4;
  osc(1400, 0.38, { v: 0.12, slide: 2900, att: 0.01, rv: 0.3, vib: 40 });
  [0, 0.1, 0.2, 0.3].forEach((t, k) => snare(t, 0.08 + k * 0.05));
  for (let k = 0; k < 12; k++) {
    const t = T + k * B;
    if (k >= 10) {
      tom([240, 210, 180, 150][(k - 10) * 2], t);
      tom([240, 210, 180, 150][(k - 10) * 2 + 1], t + E);
      continue;
    }
    if (k % 2 === 0) kick(t);
    else snare(t);
    hat(t);
    hat(t + E, 0.03);
  }
  const roots = [65.4, 87.3, 98];
  for (let b = 0; b < 3; b++)
    for (let j = 0; j < 8; j++) bass(roots[b] * (j % 2 ? 2 : 1), T + b * 1.6 + j * E, E * 0.9);
  const chords = [
    [261.6, 329.6, 392],
    [349.2, 440, 523.3],
    [392, 493.9, 587.3],
  ];
  chords.forEach((c, b) => c.forEach((f) => brass(f, 0.22, T + b * 1.6, 0.07)));
  const C5 = 523.3,
    D5 = 587.3,
    E5 = 659.3,
    F5 = 698.5,
    G5 = 784,
    A5 = 880,
    B5 = 987.8,
    C6 = 1046.5;
  [
    [C5, 0, 1],
    [E5, 1, 1],
    [G5, 2, 2],
    [E5, 4, 1],
    [G5, 5, 1],
    [A5, 6, 2],
    [A5, 8, 1],
    [G5, 9, 1],
    [F5, 10, 1],
    [A5, 11, 1],
    [G5, 12, 2],
    [C5, 14, 1],
    [D5, 15, 1],
    [E5, 16, 1],
    [G5, 17, 1],
    [C6, 18, 2],
    [B5, 20, 1],
    [A5, 21, 1],
    [B5, 22, 2],
  ].forEach(([f, s, l]) => {
    brass(f, l * E * 0.9, T + s * E, 0.1);
    osc(f, l * E * 0.8, { type: "square", v: 0.025, at: T + s * E, att: 0.005, lp: f * 3, rv: 0.3 });
  });
  const F = T + 24 * E;
  kick(F);
  crash(F, 0.22);
  brass(C6, 1.6, F, 0.13);
  [130.8, 261.6, 329.6, 392, 523.3].forEach((f) => brass(f, 1.6, F, 0.06));
  [1568, 2093, 2637, 3136].forEach((f, i) => bell(f, F + 0.08 + i * 0.06, 0.05, 1.2));
}
/* The Grinch's grumble: a low "hmph" and a snicker */
const grump = (at = 0, v = 1) => {
  osc(150, 0.34, {
    type: "sawtooth",
    v: 0.26 * v,
    at,
    att: 0.02,
    slide: 88,
    lp: 420,
    lpEnd: 900,
    rv: 0.2,
    env: "sus",
    vib: 8,
  });
  noise(0.12, { v: 0.13 * v, at: at + 0.3, type: "bandpass", f: 650, rv: 0.15 });
  [330, 294, 330, 262].forEach((f, i) =>
    osc(f, 0.09, {
      type: "square",
      v: 0.07 * v,
      at: at + 0.52 + i * 0.12,
      att: 0.004,
      slide: f * 0.8,
      lp: 1300,
      rv: 0.25,
    }),
  );
};

const PENT = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2349.3];

const SND = {
  tick: () => {
    const f = PENT[(Math.random() * PENT.length) | 0];
    osc(f, 0.12, { type: "triangle", v: 0.15, att: 0.001, rv: 0.25 });
    osc(f * 2, 0.04, { v: 0.04, att: 0.001, rv: 0 });
  },
  tock: () => {
    osc(880, 0.06, { type: "square", v: 0.04, att: 0.001, lp: 2200, rv: 0.15 });
    osc(587, 0.14, { v: 0.2, att: 0.001, rv: 0.15 });
  },
  pop: () => {
    osc(330, 0.18, { v: 0.22, slide: 1300, rv: 0.35 });
    bell(2093, 0.1, 0.04, 0.5);
  },
  ding: () => {
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) => bell(f, i * 0.075, 0.12, 1.5));
    osc(523.3, 0.9, { type: "triangle", v: 0.08, at: 0.22, rv: 0.5 });
  },
  buzz: () => {
    [392, 370, 349].forEach((f, i) => brass(f, 0.34, i * 0.36, 0.24));
    brass(330, 1.1, 1.08, 0.24, 247);
  },
  whoosh: () => {
    noise(0.5, { v: 0.75, type: "bandpass", f: 250, fEnd: 5000, q: 1.3, rv: 0.35 });
    bell(2637, 0.38, 0.035, 0.6);
  },
  coin: () => {
    osc(988, 0.1, { type: "square", v: 0.09, att: 0.001, lp: 3500, rv: 0.3 });
    osc(1319, 0.45, { type: "square", v: 0.09, at: 0.08, att: 0.001, lp: 3500, rv: 0.45 });
    bell(2637, 0.09, 0.05, 0.9);
  },
  fan: () => {
    [0, 0.13, 0.26].forEach((at) => brass(392, 0.11, at, 0.14));
    [261.6, 523.3, 659.3, 784].forEach((f) => brass(f, 1.5, 0.4, 0.1));
    kick(0.4);
    crash(0.4);
    [1568, 1760, 2093, 2349.3, 2637, 3136, 3520].forEach((f, i) => bell(f, 0.5 + i * 0.055, 0.05, 1.1));
  },
  drum: (d = 1.6) => {
    const n = Math.floor(d * 30);
    for (let i = 0; i < n; i++)
      noise(0.07, {
        v: 0.03 + 0.17 * (i / n) ** 1.6,
        at: i / 30,
        type: "bandpass",
        f: 1900,
        q: 0.9,
        rv: 0.12,
      });
    kick(d);
    crash(d, 0.2);
  },
  up: () => [523.3, 659.3, 784, 1046.5].forEach((f, i) => mar(f, i * 0.065, 0.16)),
  oops: () => {
    brass(311, 0.24, 0, 0.22);
    brass(233, 0.7, 0.26, 0.22, 196);
  },
  tap: () => {
    osc(640, 0.09, { type: "triangle", v: 0.13, att: 0.001, slide: 900, rv: 0.18 });
    osc(2400, 0.02, { v: 0.03, att: 0.001, rv: 0 });
  },
  join: () => {
    osc(196, 0.32, { type: "triangle", v: 0.17, att: 0.004, slide: 784, rv: 0.3 });
    [784, 1046.5, 1318.5].forEach((f, i) => mar(f, 0.16 + i * 0.07, 0.13));
    bell(2093, 0.38, 0.05, 1);
  },
  leave: () => {
    osc(740, 0.34, { type: "triangle", v: 0.15, att: 0.003, slide: 220, rv: 0.3 });
    mar(392, 0.3, 0.1);
  },
  sparkle: () => {
    [0, 1, 2].forEach((i) => bell(PENT[(Math.random() * PENT.length) | 0], i * 0.05, 0.05, 0.7));
  },
  name: () => {
    mar(1046.5, 0, 0.12);
    mar(1568, 0.08, 0.12);
  },
  start: () => {
    snare(0, 0.08);
    snare(0.07, 0.12);
    brass(392, 0.12, 0.14, 0.13);
    brass(523.3, 0.6, 0.27, 0.14);
    brass(659.3, 0.6, 0.27, 0.07);
    kick(0.27);
    crash(0.27, 0.12);
    [1568, 2093, 2637].forEach((f, i) => bell(f, 0.33 + i * 0.05, 0.05, 1));
  },
  yes: () => {
    mar(784, 0, 0.15);
    mar(1174.7, 0.07, 0.15);
    bell(2349.3, 0.14, 0.04, 0.8);
  },
  grump: () => grump(),
  /* a firework's thump and crackle, and a room full of clapping */
  boom: () => {
    kick(0);
    noise(0.5, { v: 0.22, type: "lowpass", f: 900, rv: 0.5 });
    for (let i = 0; i < 8; i++) noise(0.03, { v: 0.07, at: 0.18 + Math.random() * 0.5, f: 5200, rv: 0.3 });
  },
  clap: (d = 3) => {
    for (let i = 0; i < d * 26; i++) {
      const q = i / (d * 26);
      noise(0.035, {
        v: 0.1 * (1 - q * q),
        at: q * d + Math.random() * 0.04,
        type: "bandpass",
        f: 1100 + Math.random() * 1300,
        q: 1.1,
        rv: 0.25,
      });
    }
  },
  /* The Grinch's own noises: a mumbling voice, a giggle, scurrying feet, a spring, a slide whistle, a rolling rumble and an "ow!" */
  mumble: (n = 7, at = 0) => {
    for (let i = 0; i < n; i++) {
      const f = 120 + Math.random() * 95;
      osc(f, 0.12, {
        type: "sawtooth",
        v: 0.2,
        at: at + i * 0.135,
        att: 0.012,
        slide: f * (0.75 + Math.random() * 0.6),
        lp: 500 + Math.random() * 1100,
        env: "sus",
        rv: 0.15,
      });
    }
  },
  giggle: (at = 0) =>
    [430, 520, 410, 500, 390, 480].forEach((f, i) =>
      osc(f, 0.1, {
        type: "square",
        v: 0.085,
        at: at + i * 0.115,
        att: 0.004,
        slide: f * 0.72,
        lp: 1700,
        rv: 0.25,
      }),
    ),
  scurry: (d = 4) => {
    for (let i = 0; i < d * 11; i++)
      osc(1500 + Math.random() * 1100, 0.025, {
        type: "square",
        v: 0.035 + 0.03 * Math.sin((Math.PI * i) / (d * 11)),
        at: i / 11 + (i % 2) * 0.02,
        att: 0.001,
        lp: 3200,
        rv: 0.1,
      });
  },
  boing: (at = 0) => {
    osc(150, 0.55, { type: "triangle", v: 0.3, at, slide: 560, vib: 34, rv: 0.3 });
    osc(300, 0.3, { type: "square", v: 0.04, at, slide: 900, lp: 1400 });
  },
  whistle: () => {
    osc(1700, 0.72, { v: 0.1, slide: 320, att: 0.02, vib: 18, rv: 0.35 });
    SND.boing(0.74);
  },
  rumble: (d = 3) => {
    noise(d, { v: 0.14, type: "lowpass", f: 240, rv: 0.1 });
    for (let i = 0; i < d / 0.21; i++)
      osc(i % 2 ? 95 : 125, 0.12, { v: 0.22, at: i * 0.21, att: 0.004, slide: 60, rv: 0.05 });
  },
  ow: () => {
    osc(820, 0.13, { type: "square", v: 0.12, slide: 2100, att: 0.003, lp: 3600, rv: 0.25 });
    osc(1900, 0.32, { type: "square", v: 0.11, at: 0.13, slide: 420, att: 0.003, lp: 3000, rv: 0.3 });
    SND.mumble(3, 0.45);
  },
  locked: () => {
    mar(880, 0, 0.13);
    bell(1760, 0.05, 0.05, 0.6);
  },
  allin: () => {
    [784, 987.8, 1174.7, 1568].forEach((f, i) => mar(f, i * 0.08, 0.14));
    bell(3136, 0.34, 0.04, 0.9);
  },
  theme,
};
/* every sound marks the time, so a button that already made a sound doesn't also get the fallback tap */
let sndT = 0;

for (const k of Object.keys(SND)) {
  const f = SND[k];
  SND[k] = (...a) => {
    sndT = performance.now();
    return f(...a);
  };
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button,.gc,[role=button]");
  if (!b || b.disabled || b.dataset.quiet != null) return;
  if (performance.now() - sndT < 80) return;
  SND.tap();
});

document.addEventListener("change", (e) => {
  if (e.target.matches("select,input[type=checkbox],input[type=radio]") && performance.now() - sndT > 80)
    SND.tap();
});
