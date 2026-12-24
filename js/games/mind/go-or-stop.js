Object.assign(LG, {
  go: {
    e: "🎴",
    n: ["Go or Stop", "고! 스톱!"],
    d: ["Collect flowers. Stop before the storm!", "꽃을 모으다가 비바람 전에 멈추세요!"],
    s: [
      ["Cards flip one by one. Each flower adds 1 point.", "카드를 한 장씩 뒤집어요. 꽃마다 1점!"],
      ["Tap Stop to keep your points, or Go for more.", "스톱하면 점수를 지키고, 고하면 더 모아요."],
      ["Storm card? Everyone still going gets 0.", "비바람이 나오면 계속 간 사람은 0점!"],
    ],
    p: [
      ["+1", ["each flower", "꽃 한 장"]],
      ["0", ["caught in the storm", "비바람을 만나면"]],
    ],
  },
});

const goPot = (G) => G.cards.filter((c) => c !== RAIN).length;
/* flower cards, one per month, drawn here. The twelfth is the storm */
const HWN = [
  ["Pine", "소나무"],
  ["Plum", "매화"],
  ["Cherry", "벚꽃"],
  ["Wisteria", "등나무"],
  ["Iris", "난초"],
  ["Peony", "모란"],
  ["Clover", "싸리"],
  ["Moon", "보름달"],
  ["Mum", "국화"],
  ["Maple", "단풍"],
  ["Paulownia", "오동"],
  ["Storm", "비바람"],
];

function hwCard(c) {
  const fl = (x, y, r, n, a, b) =>
    Array.from(
      { length: n },
      (_, k) =>
        `<ellipse cx="${x}" cy="${y - r * 0.62}" rx="${r * (n > 8 ? 0.2 : 0.42)}" ry="${r * 0.55}" fill="${a}" transform="rotate(${(k * 360) / n} ${x} ${y})"/>`,
    ).join("") + `<circle cx="${x}" cy="${y}" r="${r * 0.26}" fill="${b}"/>`;
  const st = `<path d="M18 128C40 100 44 60 74 20" stroke="#3b2417" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    lf = (x, y, a, f = "#1f7a45") =>
      `<ellipse cx="${x}" cy="${y}" rx="17" ry="7" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`;
  const art = [
    () =>
      `<path d="M46 128V58" stroke="#3b2417" stroke-width="8"/>` +
      [
        [46, 44],
        [26, 74],
        [66, 78],
      ]
        .map(
          ([x, y]) =>
            `<path d="M${x - 22} ${y}a22 22 0 0 1 44 0z" fill="#176b3a"/><path d="M${x} ${y}v-20M${x} ${y}l-14-14M${x} ${y}l14-14" stroke="#8fd3a5" stroke-width="2"/>`,
        )
        .join(""),
    () =>
      st +
      fl(64, 38, 20, 5, "#e8283c", "#ffc93c") +
      fl(34, 66, 18, 5, "#e8283c", "#ffc93c") +
      fl(58, 94, 18, 5, "#e8283c", "#ffc93c"),
    () =>
      st +
      [
        [30, 32],
        [62, 42],
        [34, 68],
        [66, 78],
        [40, 104],
      ]
        .map(([x, y]) => fl(x, y, 17, 5, "#ff9fc0", "#e8283c"))
        .join(""),
    () =>
      `<path d="M10 22Q46 6 82 22" stroke="#3b2417" stroke-width="6" fill="none"/>` +
      [24, 46, 68]
        .map((x, j) =>
          Array.from(
            { length: 7 },
            (_, k) =>
              `<circle cx="${x + (k % 2 ? 4 : -4)}" cy="${32 + k * 11 + (j % 2) * 10}" r="${10 - k}" fill="${k % 2 ? "#8a5cd6" : "#b48cf0"}"/>`,
          ).join(""),
        )
        .join(""),
    () =>
      [24, 46, 68]
        .map(
          (x, k) =>
            `<path d="M${x} 130L${x + (k - 1) * 7} 46" stroke="#1f7a45" stroke-width="8" stroke-linecap="round"/>`,
        )
        .join("") + fl(46, 42, 28, 3, "#5a49d6", "#ffc93c"),
    () =>
      `<path d="M46 128V70" stroke="#1f7a45" stroke-width="6"/>` +
      lf(26, 104, 30) +
      lf(66, 104, -30) +
      fl(46, 56, 38, 8, "#d3204a", "#ffc93c"),
    () =>
      st +
      [
        [30, 40],
        [58, 34],
        [26, 66],
        [54, 66],
        [40, 92],
        [64, 90],
      ]
        .map(([x, y], k) => lf(x, y, k * 40) + `<circle cx="${x + 6}" cy="${y - 6}" r="6" fill="#e0418a"/>`)
        .join(""),
    () =>
      `<rect x="4" y="4" width="84" height="132" fill="#e8283c"/><circle cx="46" cy="50" r="30" fill="#fffbe8"/><path d="M4 136V104Q46 70 88 104V136z" fill="#17120f"/>`,
    () =>
      `<path d="M46 130V70" stroke="#1f7a45" stroke-width="6"/>` +
      lf(28, 108, 30) +
      lf(64, 108, -30) +
      fl(46, 54, 40, 16, "#f2b01e", "#d9641e"),
    () =>
      st +
      [
        [62, 36],
        [30, 60],
        [62, 82],
        [34, 104],
      ]
        .map(([x, y]) => fl(x, y, 20, 5, "#e2521b", "#a3162a"))
        .join(""),
    () =>
      `<path d="M46 80V20" stroke="#3b2417" stroke-width="5"/>` +
      [
        [46, 28],
        [30, 50],
        [62, 50],
      ]
        .map(([x, y]) => fl(x, y, 15, 5, "#a56be0", "#ffc93c"))
        .join("") +
      `<path d="M46 132L10 96l20-10 16 12 16-12 20 10z" fill="#17120f"/>`,
    () =>
      `<rect x="4" y="4" width="84" height="132" fill="#26324d"/>` +
      [16, 34, 52, 70]
        .map(
          (x, k) =>
            `<path d="M${x + 8} ${74 + (k % 2) * 12}l-8 42" stroke="#8fc3ff" stroke-width="4" stroke-linecap="round"/>`,
        )
        .join("") +
      `<path d="M22 62a16 16 0 0 1 4-30 22 22 0 0 1 42 4 14 14 0 0 1 2 26z" fill="#c9d3e6"/><path d="M50 60L36 90h12l-6 28 24-38H52l8-20z" fill="#ffc93c"/>`,
  ][c]();
  return `<svg viewBox="0 0 92 140" aria-hidden="true"><rect width="92" height="140" rx="8" fill="#c2182b"/><rect x="4" y="4" width="84" height="132" rx="5" fill="#fff8e6"/>${art}</svg>`;
}

Object.assign(PLAY, {
  async go(h, G, A) {
    const go = G.inn.filter((i) => A[i] === "go"),
      stop = G.inn.filter((i) => A[i] !== "go"),
      pot = goPot(G),
      c = G.deck.pop(),
      was = G.inn;
    for (const i of stop) G.bank[i] = pot;
    G.inn = go;
    G.cards.push(c);
    const all = [...Object.keys(G.bank).map(Number), ...go].sort((a, b) => a - b),
      pay = () => all.map((i) => [i, "", G.bank[i] || 0]);
    const rain = c === RAIN;
    if (!go.length)
      finish(
        pay(),
        rain
          ? [
              "Everyone stopped just in time! The next card was the storm.",
              "모두 딱 맞게 멈췄어요! 다음 카드는 비바람!",
            ]
          : ["Everyone stopped. The next card was safe!", "모두 스톱! 다음 카드는 안전했네요!"],
      );
    else if (rain) {
      G.hit = go;
      finish(pay(), ["Storm! Everyone still going gets nothing.", "비바람! 계속 간 사람은 0점!"]);
    } else if (goPot(G) >= GOMAX) {
      for (const i of go) G.bank[i] = GOMAX;
      G.inn = [];
      finish(pay(), [`${GOMAX} flowers! That's the most you can get!`, `꽃 ${GOMAX}장! 최고 점수!`]);
    } else {
      h.r++;
      h.msg = [`Safe! Stop now to keep ${goPot(G)} points.`, `안전! 지금 멈추면 ${goPot(G)}점!`];
    }
    frame({ ch: Object.fromEntries(was.map((i) => [i, go.includes(i) ? "go" : "stop"])), hide: 1 });
    SND.drum(1.5);
    await nap(1700);
    if (!live()) return;
    if (rain) SND.buzz();
    else SND.ding();
    frame({ ch: Object.fromEntries(was.map((i) => [i, go.includes(i) ? "go" : "stop"])), flip: 1 });
    await nap(1300);
  },
});

Object.assign(DRAW, {
  go(h, G, f, over) {
    const n = G.cards.length,
      ch = f.ch,
      shown = f.hide ? G.cards.slice(0, -1) : G.cards,
      pot = shown.filter((c) => c !== RAIN).length;
    const cards = `<div class="hw8">${shown.map((c, k) => `<div class="hwc${f.flip && k === n - 1 ? " flip" : ""}">${hwCard(c)}<span>${B(HWN[c])}</span></div>`).join("")}${f.hide || (h.ph === "ask" && !f.flip) ? `<div class="hwc back${f.hide ? " shake" : ""}"><i>?</i></div>` : ""}</div>`;
    const head = over
      ? msgH(h.msg)
      : ch
        ? msgH(
            f.hide
              ? ["The next card is…", "다음 카드는…"]
              : G.cards[n - 1] === RAIN
                ? ["Storm!", "비바람!"]
                : ["A flower!", "꽃이다!"],
          )
        : `<p class="pr">${B([`Go or stop? The pot is ${pot}.`, `고? 스톱? 지금 ${pot}점!`])}</p>`;
    const ids = [...new Set([...Object.keys(G.bank).map(Number), ...G.inn, ...(G.hit || [])])].sort(
      (a, b) => a - b,
    );
    if (over) return head + cards + resTiles();
    const A = acts(),
      on = phoneSet();
    return (
      head +
      cards +
      tilesH(
        ids.map((i) =>
          ch && i in ch
            ? [i, B(GS[ch[i]]), "", ch[i] === "go" ? "in" : ""]
            : i in G.bank
              ? [i, pts(G.bank[i]), esc(tp("go_kept")), "win"]
              : [
                  i,
                  i in A ? "✓" : on.has(i) ? "…" : "📵",
                  esc(pick(i in A ? T.lv_in : on.has(i) ? T.lv_think : T.lv_noph)),
                  i in A ? "in" : "",
                ],
        ),
      ) +
      (ch ? "" : rule())
    );
  },
});

Object.assign(DEMO, {
  go() {
    const c = (n, storm) =>
        `<div class="hw8">${[2, 7, 4]
          .slice(0, n)
          .map((x, k) => `<div class="hwc${k === n - 1 && !storm ? " flip" : ""}">${hwCard(x)}</div>`)
          .join(
            "",
          )}${storm ? `<div class="hwc flip">${hwCard(RAIN)}</div>` : `<div class="hwc back"><i>?</i></div>`}</div>`,
      r = (a, b) => `<div class="drow">${dav(0, a)}${dav(1, b)}</div>`;
    return [
      [0, ["1 flower: 1 point", "꽃 1장: 1점"], c(1) + r("", "")],
      [0, ["3 flowers: 3 points", "꽃 3장: 3점"], c(3) + r("", "")],
      [1, ["🐶 stops. 🐱 keeps going!", "🐶 스톱! 🐱 고!"], c(3) + r(esc(pick(GS.stop)), esc(pick(GS.go)))],
      [2, ["Storm! 🐶 keeps 3, 🐱 gets 0.", "비바람! 🐶 3점, 🐱 0점."], c(3, 1) + r("+3", "0")],
    ];
  },
});
