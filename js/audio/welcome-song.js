/* ---------- welcome song (original): plays round and round behind the title screen while everyone finds a seat.
   36 bars, about 75 seconds: the tune, the tune with drums, a music-box middle, the tune with everything,
   then four bars to catch its breath before it starts again. No gap where it loops.
   HIDESONG is the Grinch's sneaky tune from the theme, looped quietly while phones join. ---------- */
const WL_BEAT = 60 / 116;
/* melody rows are [beat, midi note, beats long], chords are midi notes */
const WL_TUNE = [
  [
    [0, 74, 0.7],
    [0.75, 77, 0.7],
    [1.5, 81, 1.4],
    [3, 79, 0.45],
    [3.5, 77, 0.45],
  ],
  [
    [0, 79, 1.4],
    [1.5, 76, 0.45],
    [2, 72, 1.4],
    [3.5, 74, 0.45],
  ],
  [
    [0, 76, 0.7],
    [0.75, 79, 0.7],
    [1.5, 84, 1.4],
    [3, 81, 0.45],
    [3.5, 79, 0.45],
  ],
  [
    [0, 77, 1.4],
    [1.5, 81, 0.45],
    [2, 74, 1.9],
  ],
  [
    [0, 74, 0.7],
    [0.75, 77, 0.7],
    [1.5, 82, 1.4],
    [3, 81, 0.45],
    [3.5, 79, 0.45],
  ],
  [
    [0, 79, 0.7],
    [0.75, 76, 0.7],
    [1.5, 79, 0.45],
    [2, 82, 0.9],
    [3, 79, 0.9],
  ],
  [
    [0, 81, 1.4],
    [1.5, 77, 0.45],
    [2, 72, 0.9],
    [3, 77, 0.9],
  ],
  [[0, 77, 2.4]],
];

const WL_TURN = [
  [0, 76, 1.9],
  [2, 73, 0.9],
  [3, 76, 0.9],
];

const WL_BOX = [
  [
    [0, 69, 0.9],
    [1, 74, 0.9],
    [2, 77, 1.4],
    [3.5, 76, 0.45],
  ],
  [
    [0, 76, 0.9],
    [1, 73, 0.9],
    [2, 69, 1.9],
  ],
  [
    [0, 69, 0.9],
    [1, 74, 0.9],
    [2, 77, 0.9],
    [3, 81, 0.9],
  ],
  [
    [0, 79, 2.9],
    [3, 76, 0.9],
  ],
  [
    [0, 74, 0.9],
    [1, 77, 0.9],
    [2, 82, 1.4],
    [3.5, 81, 0.45],
  ],
  [
    [0, 81, 0.9],
    [1, 77, 0.9],
    [2, 72, 1.9],
  ],
  [
    [0, 70, 0.9],
    [1, 74, 0.9],
    [2, 79, 0.9],
    [3, 77, 0.9],
  ],
  [
    [0, 76, 1.4],
    [1.5, 79, 0.45],
    [2, 82, 1.9],
  ],
];
/* bass note, then the chord from low to high */
const WL_CH = {
  Bb: [46, 58, 62, 65, 69],
  C: [48, 60, 64, 67, 70],
  Am: [45, 57, 60, 64, 67],
  Dm: [50, 57, 62, 65, 69],
  Gm: [43, 58, 62, 65, 67],
  F: [41, 57, 60, 65, 69],
  A7: [45, 57, 61, 64, 67],
};

const WL_A = ["Bb", "C", "Am", "Dm", "Gm", "C", "F", "F"],
  WL_B = ["Dm", "A7", "Dm", "C", "Bb", "F", "Gm", "C"];
/* one bar. lv: 0 catching its breath, 1 music box, 2 the tune, 3 with drums, 4 with everything */
function wlBar(mel, at, chord, lv, last) {
  const Q = WL_BEAT,
    [root, ...c] = WL_CH[chord];
  /* a plucked ripple underneath, always moving */
  [0, 1, 2, 3, 2, 1, 2, 3].forEach((k, e) => {
    if (lv === 1 && e % 2) return;
    osc(mtof(c[k] + 12), 0.3, {
      type: "triangle",
      v: (e % 4 ? 0.035 : 0.05) * (lv ? 1 : 1.7),
      at: at + (e * Q) / 2,
      att: 0.003,
      rv: 0.45,
    });
  });
  for (const m of c)
    osc(mtof(m), Q * 4.4, { type: "sawtooth", v: 0.013, at, att: 0.2, lp: 800, env: "sus", rv: 0.6 });
  (lv === 1
    ? [[0, 0, 3.6]]
    : [
        [0, 0, 0.9],
        [1.5, 0, 0.45],
        [2, 7, 0.9],
        [3.5, 12, 0.4],
      ]
  ).forEach(([q, up, l]) =>
    osc(mtof(root + up), l * Q, { type: "triangle", v: 0.2, at: at + q * Q, att: 0.006, lp: 650, rv: 0.08 }),
  );
  for (let e = 0; e < 8; e++) if (lv !== 1 || e % 4 === 0) sleigh(at + (e * Q) / 2, e % 2 ? 0.018 : 0.036);
  if (lv > 2 || lv === 0)
    for (let q = 0; q < 4; q++) {
      if (q % 2) noise(0.13, { v: 0.07, at: at + q * Q, type: "bandpass", f: 1700, rv: 0.3 });
      else osc(120, 0.22, { v: 0.24, at: at + q * Q, slide: 48, rv: 0.05 });
    }
  if (last) [2, 2.5, 3, 3.25, 3.5, 3.75].forEach((q, j) => snare(at + q * Q, 0.025 + j * 0.012));
  for (const [q, m, l] of mel) {
    const f = mtof(m),
      t = at + q * Q,
      d = l * Q;
    bell(f * (lv === 1 ? 2 : 1), t, lv === 1 ? 0.06 : 0.045, lv === 1 ? 1.4 : 0.9);
    if (lv === 1) continue;
    osc(f, d + 0.06, {
      type: "triangle",
      v: 0.12,
      at: t,
      att: 0.015,
      env: "sus",
      rv: 0.5,
      vib: l > 1 ? f * 0.005 : 0,
    });
    osc(f, d, { type: "square", v: 0.016, at: t, att: 0.015, lp: f * 2.5, env: "sus", rv: 0.4 });
    if (lv === 4) brass(f / 2, d, t, 0.045);
  }
}
/* the long last note of the tune gets an answer from the bells */
const wlAnswer = (at) =>
  [84, 81, 84, 89].forEach((m, j) => bell(mtof(m), at + (2 + j / 2) * WL_BEAT, 0.035, 0.9));

const wlTune = (b, at, lv) => {
  const turn = lv === 3 && b === 7;
  wlBar(turn ? WL_TURN : WL_TUNE[b], at, turn ? "A7" : WL_A[b], lv);
  if (b === 7 && !turn) wlAnswer(at);
};

const wlBox = (b, at) => wlBar(WL_BOX[b], at, WL_B[b], 1, b === 7);

const wlRest = (b, at) => wlBar([], at, ["Bb", "C", "Gm", "C"][b], 0, b === 3);

const WELCOMESONG = {
  bars: [
    ...WL_TUNE.map((_, b) => [wlTune, b, 2]),
    ...WL_TUNE.map((_, b) => [wlTune, b, 3]),
    ...WL_BOX.map((_, b) => [wlBox, b]),
    ...WL_TUNE.map((_, b) => [wlTune, b, 4]),
    ...[0, 1, 2, 3].map((b) => [wlRest, b]),
  ],
  bar: WL_BEAT * 4,
  loop: true,
  v: 0.85,
};

const HIDESONG = {
  bars: [0, 1, 2, 3, 0, 1, 4, 5].map((b) => [thSneak, b]),
  bar: TH_BAR,
  loop: true,
  v: 0.75,
};
