Object.assign(LG, {
  glass: {
    e: "🌉",
    n: ["Glass bridge", "유리 다리"],
    d: ["Left or right? Guess the side that won't break.", "왼쪽? 오른쪽? 안 깨질 쪽을 고르세요."],
    s: [
      ["Pick left or right on your phone.", "폰에서 왼쪽이나 오른쪽을 골라요."],
      ["One side breaks! The other side is safe.", "한쪽이 깨져요! 다른 쪽은 안전해요."],
      ["Do it 5 times. If you fall, you still play the next step.", "다섯 번 해요. 떨어져도 다음에 또 해요."],
    ],
    p: [["+1", ["each safe step", "안전할 때마다"]]],
  },
});

Object.assign(PLAY, {
  async glass(h, G, A) {
    const safe = (Math.random() * 2) | 0,
      ids = S.players.map((_, i) => i);
    G.lp = { safe, A };
    G.step++;
    for (const i in A) if (A[i] === safe) G.at[i] = (G.at[i] || 0) + 1;
    const w = ids.filter((i) => A[i] === safe).length,
      m = [`The ${safe ? "right" : "left"} side was safe!`, `${safe ? "오른쪽" : "왼쪽"}이 안전했어요!`];
    if (G.step >= GLEN)
      finish(
        ids.filter((i) => G.at[i] || i in A).map((i) => [i, "", G.at[i] || 0]),
        m,
      );
    else {
      h.ph = "show";
      h.msg = m;
    }
    frame({ A, wait: 1 });
    SND.drum(1.7);
    await nap(1900);
    if (!live()) return;
    SND.buzz();
    if (w) SND.up();
    frame({ A, brk: 1 });
    await nap(500);
  },
});

Object.assign(DRAW, {
  glass(h, G, f, over) {
    const lp = f.A ? { A: f.A, safe: G.lp.safe } : G.lp,
      brk = lp && !f.wait,
      ids = folk(),
      old = f.wait;
    const panes = `<div class="gl">${[0, 1]
      .map(
        (s) =>
          `<div class="gp${brk ? (s === lp.safe ? " safe" : " brk") : ""}"><b>${B(SIDE[s])}</b><div class="gw">${
            lp
              ? ids
                  .filter((i) => lp.A[i] === s)
                  .map((i) => av(i))
                  .join("")
              : ""
          }</div></div>`,
      )
      .join("")}</div>`;
    const k = Math.min(GLEN, G.step + (lp ? 0 : 1)),
      head =
        over || brk
          ? msgH(h.msg)
          : f.wait
            ? msgH(["Which one breaks?", "어느 쪽이 깨질까?"])
            : `<p class="pr">${B([`Left or right? Step ${k} of ${GLEN}`, `왼쪽? 오른쪽? ${k} / ${GLEN}`])}</p>`;
    if (over) return head + panes + resTiles();
    const A = acts(),
      on = phoneSet();
    return (
      head +
      panes +
      tilesH(
        ids.map((i) => {
          const n = (G.at[i] || 0) - (old && lp.A[i] === lp.safe ? 1 : 0);
          return [
            i,
            `<span class="dots5">${Array.from({ length: GLEN }, (_, j) => `<i class="${j < n ? "on" : ""}"></i>`).join("")}</span>`,
            lp
              ? brk && i in lp.A
                ? lp.A[i] === lp.safe
                  ? "✓"
                  : "✗"
                : "&nbsp;"
              : esc(pick(i in A ? T.lv_in : on.has(i) ? T.lv_think : T.lv_noph)),
            lp ? (brk && lp.A[i] === lp.safe ? "win" : "") : i in A ? "in" : "",
          ];
        }),
      ) +
      (lp ? "" : rule())
    );
  },
});

Object.assign(DEMO, {
  glass() {
    const g = (l, r, brk) =>
      `<div class="gl">${[l, r].map((x, s) => `<div class="gp${brk == null ? "" : brk === s ? " brk" : " safe"}"><b>${B(SIDE[s])}</b><div class="gw">${x}</div></div>`).join("")}</div>`;
    return [
      [0, ["Everyone picks a side.", "모두 한쪽을 골라요."], g(dav(0) + dav(2), dav(1))],
      [
        1,
        ["Crack! The left side breaks.", "와장창! 왼쪽이 깨졌어요."],
        g(dav(0, "0") + dav(2, "0"), dav(1, "+1"), 0),
      ],
      [2, ["Next step: everyone picks again.", "다음 칸: 모두 다시 골라요."], g(dav(1), dav(0) + dav(2))],
      [
        2,
        ["This time the right side is safe!", "이번엔 오른쪽이 안전!"],
        g(dav(1, "0"), dav(0, "+1") + dav(2, "+1"), 0),
      ],
    ];
  },
});
