Object.assign(LG, {
  minority: {
    e: "⚖️",
    n: ["Minority wins", "소수가 이긴다"],
    d: ["Pick the side fewer people will pick.", "더 적은 사람이 고를 쪽을 고르세요."],
    s: [
      ["You see two choices, like cats or dogs.", "고양이와 강아지처럼 두 가지가 나와요."],
      ["Secretly pick the one fewer people will pick.", "더 적은 사람이 고를 쪽을 몰래 골라요."],
      ["The smaller side wins!", "적은 쪽이 이겨요!"],
    ],
    p: [
      ["+2", ["smaller side", "적은 쪽"]],
      ["+1", ["even split, everyone", "똑같이 나뉘면 모두"]],
      ["0", ["all on one side", "모두 같은 쪽이면"]],
    ],
  },
});

const DMIN = [
  [
    ["Cats", "고양이"],
    ["Dogs", "강아지"],
  ],
  [
    ["Summer", "여름"],
    ["Winter", "겨울"],
  ],
  [
    ["Ramyeon", "라면"],
    ["Pizza", "피자"],
  ],
  [
    ["Mountains", "산"],
    ["Beach", "바다"],
  ],
  [
    ["Morning person", "아침형"],
    ["Night owl", "저녁형"],
  ],
  [
    ["Tteokbokki", "떡볶이"],
    ["Fried chicken", "치킨"],
  ],
  [
    ["Sweet", "단 맛"],
    ["Spicy", "매운 맛"],
  ],
  [
    ["Coffee", "커피"],
    ["Tea", "차"],
  ],
  [
    ["Bath", "목욕"],
    ["Shower", "샤워"],
  ],
  [
    ["Movie at home", "집에서 영화"],
    ["Movie theater", "영화관"],
  ],
  [
    ["Bibimbap", "비빔밥"],
    ["Bulgogi", "불고기"],
  ],
  [
    ["Texting", "문자"],
    ["Calling", "전화"],
  ],
  [
    ["Snow", "눈"],
    ["Rain", "비"],
  ],
  [
    ["Window seat", "창가 자리"],
    ["Aisle seat", "통로 자리"],
  ],
];
/* a pair needs something on both sides */
const minOk = (m) => m.every((x) => x.some((v) => v.trim()));

Object.assign(PLAY, {
  async minority(h, G, A) {
    const ids = Object.keys(A).map(Number),
      c = [0, 1].map((k) => ids.filter((i) => A[i] === k).length),
      tie = c[0] === c[1],
      all = !c[0] || !c[1],
      k = c[0] < c[1] ? 0 : 1,
      m = G.m;
    finish(
      ids.map((i) => [i, A[i], all ? 0 : tie ? 1 : A[i] === k ? 2 : 0]),
      !ids.length
        ? ["Nobody picked a side!", "아무도 고르지 않았어요!"]
        : all
          ? ["Everyone picked the same side!", "모두 같은 쪽을 골랐어요!"]
          : tie
            ? ["An even split! Everyone gets 1.", "똑같이 나뉘었어요! 모두 1점!"]
            : [
                `${m[k][0] || m[k][1]} wins, ${c[k]} to ${c[1 - k]}!`,
                `${c[k]} 대 ${c[1 - k]}, ${m[k][1] || m[k][0]} 승리!`,
              ],
    );
    frame({ wait: 1 });
    SND.drum(1.6);
    await nap(1800);
  },
});

Object.assign(DRAW, {
  minority(h, G, f, over) {
    const n = (k) => h.res.filter((r) => r[1] === k).length,
      win = (k) => over && h.res.some((r) => r[1] === k && r[2] > 0);
    const opts = `<div class="gl">${G.m
      .map(
        (o, k) =>
          `<div class="gp pl${win(k) ? " safe" : ""}"><b>${B(o)}</b>${
            over
              ? `<div class="gw">${h.res
                  .filter((r) => r[1] === k)
                  .map((r) => av(r[0]))
                  .join("")}</div><strong>${n(k)}</strong>`
              : ""
          }</div>`,
      )
      .join("")}</div>`;
    return (
      (over
        ? msgH(h.msg)
        : f.wait
          ? msgH(["And the smaller side is…", "더 적은 쪽은…"])
          : `<p class="pr">${B(["Which side will fewer people pick?", "어느 쪽을 더 적게 고를까?"])}</p>`) +
      opts +
      (over ? resTiles((v) => B(G.m[ci(v, 0, 1)])) : f.wait ? "" : askTiles(need()) + rule())
    );
  },
});

Object.assign(DEMO, {
  minority() {
    const g = (l, r, win = []) =>
        `<div class="gl">${[
          ["Cats", "고양이"],
          ["Dogs", "강아지"],
        ]
          .map(
            (o, k) =>
              `<div class="gp pl${win.includes(k) ? " safe" : ""}"><b>${B(o)}</b><div class="gw">${[l, r][k]}</div></div>`,
          )
          .join("")}</div>`,
      all = (x) => `<div class="drow">${[0, 1, 2, 3].map((i) => dav(i, x)).join("")}</div>`;
    return [
      [0, ["Cats or dogs?", "고양이? 강아지?"], g("", "") + all("")],
      [1, ["Everyone picks in secret.", "모두 몰래 골라요."], g("", "") + all("🤫")],
      [
        2,
        ["Only 🐰 picked dogs: 2 points!", "강아지는 🐰 혼자: 2점!"],
        g(dav(0, "0") + dav(1, "0") + dav(3, "0"), dav(2, "+2"), [1]),
      ],
      [
        2,
        ["Even split: 1 point each.", "똑같이 나뉘면 모두 1점."],
        g(dav(0, "+1") + dav(1, "+1"), dav(2, "+1") + dav(3, "+1"), [0, 1]),
      ],
    ];
  },
});
