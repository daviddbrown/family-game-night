Object.assign(LG, {
  odd: {
    e: "✊",
    n: ["Odd or even", "홀짝"],
    d: ["Is the hidden number of marbles odd or even?", "숨긴 구슬이 홀수일까, 짝수일까?"],
    s: [
      ["One player secretly hides 1 to 10 marbles.", "한 사람이 구슬을 1~10개 몰래 숨겨요."],
      ["Everyone else guesses: odd or even?", "다른 사람들은 홀인지 짝인지 맞혀요."],
      ["The hand opens. Count the marbles!", "손을 펴고 구슬을 세요!"],
    ],
    p: [
      ["+1", ["right guess", "맞힌 사람"]],
      ["+1", ["hider, for each wrong guess", "숨긴 사람: 틀린 사람마다"]],
    ],
  },
});

Object.assign(PLAY, {
  async odd(h, G, A) {
    if (G.st === "hide") {
      G.n = A[G.hid] ?? 1 + ((Math.random() * 10) | 0);
      G.st = "guess";
      h.r++;
      return;
    }
    const n = G.n,
      win = Object.keys(A).filter((i) => A[i] === n % 2),
      fool = Object.keys(A).length - win.length;
    finish(
      [...Object.keys(A).map((i) => [+i, A[i], A[i] === n % 2 ? 1 : 0]), [G.hid, "h", fool]].sort(
        (a, b) => a[0] - b[0],
      ),
      n % 2 ? [`${n} is odd!`, `${n}개, 홀!`] : [`${n} is even!`, `${n}개, 짝!`],
    );
    frame({ wait: 1 });
    SND.drum(1.6);
    await nap(1800);
  },
});

Object.assign(DRAW, {
  odd(h, G, f, over) {
    const w = nm(G.hid),
      MC = ["#ff4d5e", "#3d8bff", "#ffc93c", "#2ed47a", "#c07bff"];
    if (over) {
      const tw = topOf(h.res);
      return (
        (tw.length
          ? `<div class="owin"><div class="wh">${B(winMsg(tw, h.res.length))}</div>${msgH(h.msg)}</div>`
          : msgH(h.msg)) +
        `<div class="mb">${Array.from({ length: G.n }, (_, k) => `<i style="--c:${MC[k % 5]};--k:${k}"></i>`).join("")}</div>` +
        resTiles((v) => (v === "h" ? esc(tp("odd_hider")) : B(OE[ci(v, 0, 1)])))
      );
    }
    const fist = `<div class="fist${f.wait ? " shake" : ""}">✊</div>`;
    if (G.st === "hide")
      return (
        `<p class="pr">${B([`${w} is hiding the marbles…`, `${w}, 구슬 숨기는 중…`])}</p>${fist}${pst(G.hid)}` +
        rule()
      );
    return (
      (f.wait
        ? msgH(["Open your hand!", "손을 펴세요!"])
        : `<p class="pr">${B([`Is ${w} hiding odd or even?`, `${w}의 구슬은 홀? 짝?`])}</p>`) +
      fist +
      askTiles(f.wait ? [] : need()) +
      (f.wait ? "" : rule())
    );
  },
});

Object.assign(DEMO, {
  odd() {
    const f = '<div class="fist">✊</div>',
      r = (a, b, c) => `<div class="drow">${dav(0, a)}${dav(1, b)}${dav(2, c)}</div>`,
      o = (k) => esc(pick(OE[k]));
    return [
      [0, ["🐶 hides some marbles.", "🐶가 구슬을 숨겨요."], f + r("✊", "", "")],
      [1, ["🐱 says odd. 🐰 says even.", "🐱 홀! 🐰 짝!"], f + r("✊", o(1), o(0))],
      [
        2,
        ["5 is odd! 🐱 is right. 🐰 was fooled.", "5개, 홀! 🐱 정답! 🐰는 속았어요."],
        `<div class="mb">${PAL.slice(0, 5)
          .map((c, k) => `<i style="--c:${c};--k:${k}"></i>`)
          .join("")}</div>` + r("+1", "+1", "0"),
      ],
    ];
  },
});
