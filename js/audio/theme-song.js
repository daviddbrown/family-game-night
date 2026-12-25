/* ---------- theme song (original): the show opener, a cosy swinging winter tune, The Grinch's sneaky
   minor-key bit, then the tune again a step higher with bells. About 55 seconds.
   Everything goes through its own bus so it can fade out when a game starts. ---------- */
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);

const TH_BEAT = 60 / 132,
  TH_BAR = TH_BEAT * 4,
  TH_LEAD = 6.9;
/* melody rows are [beat, midi note, beats long]; .67 is the swung off-beat */
const TUNE = [
  [
    [0, 67, 1],
    [1, 72, 0.67],
    [1.67, 76, 0.33],
    [2, 74, 1],
    [3, 72, 1],
  ],
  [
    [0, 73, 1.6],
    [1.67, 71, 0.33],
    [2, 73, 1],
    [3, 76, 1],
  ],
  [
    [0, 77, 1.6],
    [1.67, 81, 0.33],
    [2, 79, 1],
    [3, 77, 1],
  ],
  [
    [0, 74, 1.9],
    [2, 71, 0.67],
    [2.67, 74, 0.33],
    [3, 79, 1],
  ],
  [
    [0, 76, 1],
    [1, 79, 0.67],
    [1.67, 76, 0.33],
    [2, 72, 1.9],
  ],
  [
    [0, 81, 1],
    [1, 79, 0.67],
    [1.67, 76, 0.33],
    [2, 73, 1.9],
  ],
  [
    [0, 74, 0.67],
    [0.67, 76, 0.33],
    [1, 77, 1],
    [2, 71, 0.67],
    [2.67, 74, 0.33],
    [3, 77, 1],
  ],
  [
    [0, 76, 0.67],
    [0.67, 74, 0.33],
    [1, 72, 2.6],
  ],
];
/* [bass note, chord notes] twice a bar */
const TCH = [
  [[48, [64, 67, 69, 72]]],
  [[45, [61, 64, 67, 71]]],
  [[50, [62, 65, 69, 72]]],
  [[43, [62, 65, 67, 71]]],
  [[52, [62, 64, 67, 71]]],
  [[45, [61, 64, 67, 71]]],
  [
    [50, [62, 65, 69, 72]],
    [43, [62, 65, 67, 71]],
  ],
  [[48, [64, 67, 69, 72]]],
];

const SNEAK = [
  [
    [0, 57, 0.4],
    [1, 60, 0.5],
    [1.67, 63, 0.3],
    [2, 64, 1],
  ],
  [
    [0, 64, 0.4],
    [0.67, 65, 0.3],
    [1, 64, 0.5],
    [2, 60, 0.5],
    [3, 59, 0.6],
  ],
  [
    [0, 62, 0.4],
    [1, 65, 0.5],
    [1.67, 68, 0.3],
    [2, 69, 1.4],
  ],
  [
    [0, 68, 0.6],
    [1, 65, 0.5],
    [2, 64, 1.5],
  ],
  [
    [0, 60, 0.4],
    [0.67, 62, 0.3],
    [1, 65, 0.5],
    [2, 69, 0.6],
    [3, 65, 0.5],
  ],
  [
    [0, 64, 0.8],
    [1.67, 63, 0.3],
    [2, 64, 0.6],
    [3, 59, 0.6],
  ],
  [
    [0, 57, 0.4],
    [1, 60, 0.4],
    [2, 64, 0.4],
    [3, 68, 0.6],
  ],
  [],
];

const SCH = [
  [45, [60, 64]],
  [45, [60, 64]],
  [50, [62, 65]],
  [40, [62, 68]],
  [41, [60, 65]],
  [40, [62, 68]],
  [45, [60, 64]],
  [43, [62, 65]],
];

const sleigh = (at, v) => {
  noise(0.09, { v, at, f: 8200, rv: 0.25 });
  osc(6200, 0.05, { v: v * 0.12, at, att: 0.001, rv: 0.3 });
};

function thTune(b, at, k, big) {
  const Q = TH_BEAT,
    ch = TCH[b];
  for (let q = 0; q < 4; q++) {
    const c = ch[ch.length > 1 && q > 1 ? 1 : 0],
      w = ch.length > 1 ? (q % 2 ? 7 : 0) : [0, 4, 7, 9][q] - (b === 2 && q === 1 ? 1 : 0);
    osc(mtof(c[0] + w + k), Q * 0.95, {
      type: "triangle",
      v: 0.2,
      at: at + q * Q,
      att: 0.006,
      lp: 700,
      rv: 0.08,
    });
    if (q % 2) {
      c[1].forEach((m) =>
        osc(mtof(m + k), 0.2, { type: "triangle", v: 0.035, at: at + q * Q, att: 0.004, rv: 0.35 }),
      );
      noise(0.12, { v: 0.05, at: at + q * Q, type: "bandpass", f: 2600, rv: 0.2 });
    }
    sleigh(at + q * Q, 0.05);
    sleigh(at + (q + 0.67) * Q, 0.025);
  }
  ch.forEach((c, j) =>
    c[1].forEach((m) =>
      osc(mtof(m + k), (TH_BAR / ch.length) * 0.98, {
        type: "sawtooth",
        v: 0.014,
        at: at + (j * TH_BAR) / 2,
        att: 0.12,
        lp: 900,
        env: "sus",
        rv: 0.6,
      }),
    ),
  );
  for (const [q, m, l] of TUNE[b]) {
    const f = mtof(m + k),
      t = at + q * Q,
      d = l * Q * 0.95;
    osc(f, d + 0.08, {
      type: "triangle",
      v: 0.14,
      at: t,
      att: 0.02,
      env: "sus",
      rv: 0.5,
      vib: l > 1 ? f * 0.006 : 0,
    });
    if (big) {
      brass(f, d, t, 0.07);
      brass(mtof(m + k - (b === 1 || b === 5 ? 3 : 5)), d, t, 0.03);
      bell(f * 2, t, 0.035, 0.9);
    } else {
      osc(f, d + 0.05, { type: "square", v: 0.022, at: t, att: 0.02, lp: f * 2.5, env: "sus", rv: 0.4 });
      bell(f * 2, t, 0.022, 0.7);
    }
  }
  if (big && b % 2)
    [84, 88, 91, 96].forEach((m, j) => bell(mtof(m + k), at + (2 + j * 0.33) * Q, 0.025, 0.8));
}

function thSneak(b, at) {
  const Q = TH_BEAT,
    [r, c] = SCH[b];
  if (b < 7) {
    for (let q = 0; q < 4; q++) {
      if (q % 2 === 0)
        osc(mtof(r + (q ? 7 : 0) - (r > 47 ? 12 : 0)), 0.26, {
          type: "triangle",
          v: 0.26,
          at: at + q * Q,
          att: 0.003,
          lp: 600,
          rv: 0.1,
        });
      else
        c.forEach((m) =>
          osc(mtof(m + 12), 0.13, { type: "triangle", v: 0.07, at: at + q * Q, att: 0.002, rv: 0.4 }),
        );
      osc(q % 2 ? 1150 : 900, 0.05, { v: 0.07, at: at + (q + 0.67) * Q, att: 0.001, rv: 0.3 });
    }
    for (const [q, m, l] of SNEAK[b]) {
      const f = mtof(m);
      osc(f, l * Q + 0.05, {
        type: "sawtooth",
        v: 0.12,
        at: at + q * Q,
        att: 0.012,
        lp: f * 2.2,
        lpEnd: f * 4,
        env: "sus",
        rv: 0.25,
      });
      osc(f / 2, l * Q, { type: "square", v: 0.035, at: at + q * Q, att: 0.01, lp: f * 2, rv: 0.1 });
    }
  } else {
    osc(196, 0.75, {
      type: "sawtooth",
      v: 0.16,
      at,
      att: 0.02,
      slide: 82,
      lp: 700,
      rv: 0.3,
      env: "sus",
      vib: 9,
    });
    noise(0.22, { v: 0.12, at: at + 0.8, type: "bandpass", f: 500, rv: 0.2 });
    [2, 2.33, 2.67, 3, 3.33, 3.67].forEach((q, j) => snare(at + q * Q, 0.07 + j * 0.025));
    [79, 83, 86, 91].forEach((m, j) => bell(mtof(m), at + (3 + j * 0.25) * Q, 0.05, 0.7));
  }
}

function thEnd(b, at) {
  const Q = TH_BEAT;
  if (b === 0) {
    [
      [0, [62, 66, 69, 74]],
      [1, [64, 67, 71, 76]],
      [2, [66, 69, 74, 78]],
      [3, [67, 71, 74, 79]],
    ].forEach(([q, c]) => {
      c.forEach((m) => brass(mtof(m), 0.3, at + q * Q, 0.05));
      kick(at + q * Q);
      snare(at + (q + 0.67) * Q, 0.09);
      sleigh(at + q * Q, 0.06);
    });
    return;
  }
  kick(at);
  crash(at, 0.16);
  [50, 57, 62, 66, 69, 74, 78, 81].forEach((m) => brass(mtof(m), 2.1, at, 0.045));
  [86, 90, 93, 98, 102].forEach((m, j) => bell(mtof(m), at + 0.1 + j * 0.09, 0.05, 1.6));
  grump(at + 2.35, 0.8);
  bell(mtof(98), at + 3.2, 0.09, 1.6);
}

const TH_BARS = [
  ...TUNE.map((_, b) => [thTune, b, 0, false]),
  ...SNEAK.map((_, b) => [thSneak, b]),
  ...TUNE.map((_, b) => [thTune, b, 2, true]),
  [thEnd, 0],
  [thEnd, 1],
];

/* a song: its bars, how long a bar is, the wait before bar 0, and whether it goes round and round */
const MAINSONG = { bars: TH_BARS, bar: TH_BAR, lead: TH_LEAD, v: 1 };

let TH = null;

function themeStop(fade = 0.6) {
  if (!TH) return;
  const x = TH;
  TH = null;
  clearInterval(x.tm);
  try {
    const g = x.bus.gain,
      now = MIX.a.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(0, now + fade);
    x.wet.gain.linearRampToValueAtTime(0, now + fade);
  } catch (e) {}
  setTimeout(
    () => {
      try {
        x.bus.disconnect();
        x.wet.disconnect();
      } catch (e) {}
    },
    fade * 1000 + 100,
  );
}

function theme(from = 0, song = MAINSONG) {
  themeStop(0.15);
  const m = mix();
  if (!m) return;
  const bus = m.a.createGain(),
    wet = m.a.createGain(),
    len = song.bars.length,
    opener = song.lead && !from;
  bus.gain.value = wet.gain.value = song.v;
  bus.connect(m.master);
  wet.connect(m.rev);
  const x = (TH = { bus, wet, tm: 0, song }),
    t0 = m.a.currentTime + (opener ? song.lead : 0.1);
  let n = from;
  const via = (f) => {
    const o = OUT;
    OUT = x;
    try {
      f();
    } finally {
      OUT = o;
    }
  };
  if (opener) via(intro);
  /* write the music a little ahead of time instead of all at once */
  const fill = () => {
    const now = m.a.currentTime;
    while ((song.loop || n < len) && t0 + (n - from) * song.bar < now + 3) {
      const [f, ...a] = song.bars[n % len];
      const at = t0 + (n - from) * song.bar - now;
      /* a loop that fell behind (the laptop slept) skips ahead instead of playing every missed bar at once */
      if (!song.loop || at > -0.1) via(() => f(a[0], Math.max(0, at), ...a.slice(1)));
      n++;
    }
    if (!song.loop && n >= len && now > t0 + (n - from) * song.bar + 3 && TH === x) {
      themeStop(0.1);
      if (view === "new" || view === "reveal") theme();
      else homeSong();
    }
  };
  x.tm = setInterval(fill, 500);
  fill();
}
