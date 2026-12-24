Object.assign(LG, {
  yut: {
    e: "🏁",
    n: ["Yut race", "윷놀이"],
    d: ["Throw the sticks. First one home wins!", "윷을 던져 가장 먼저 들어오세요!"],
    s: [
      ["Throw the sticks to move around the board.", "윷을 던져 말을 움직여요."],
      [
        "Stop exactly on a top corner or the middle to take a shortcut.",
        "위쪽 모서리나 한가운데에 딱 멈추면 지름길!",
      ],
      ["Land on someone to send them back. Then throw again!", "다른 말을 잡으면 처음으로! 한 번 더 던져요."],
    ],
    p: [["+5", ["first one home", "가장 먼저 도착"]]],
  },
});

const YUT = [
  ["Mo", "모"],
  ["Do", "도"],
  ["Gae", "개"],
  ["Geol", "걸"],
  ["Yut", "윷"],
];
/* The yut board has 29 stations. 0 is the start and 1-19 run anticlockwise around the outside, with corners at 5, 10 and 15.
   21 22 (23) 24 25 is the diagonal from corner 5 to corner 15; 26 27 (23) 28 29 is the one from corner 10 home. 23 is the middle.
   20 is home, the same spot as the start. Only a piece that stopped exactly on 5, 10 or 23 chooses its way on its next move.
   YFORK: station -> [the long way, the shortcut], each as [first step, arrow, label] */
const YFORK = {
  5: [
    [6, "←", ["Outside path", "바깥길"]],
    [21, "↙", ["Shortcut", "지름길"]],
  ],
  10: [
    [11, "↓", ["Outside path", "바깥길"]],
    [26, "↘", ["Shortcut", "지름길"]],
  ],
  23: [
    [24, "↙", ["Long way", "돌아가는 길"]],
    [28, "↘", ["Straight home", "집으로"]],
  ],
};

const yNext = (p, was) =>
  p === 22 || p === 27
    ? 23
    : p === 23
      ? was === 27
        ? 28
        : 24
      : p === 25
        ? 15
        : p === 29 || p === 19
          ? YHOME
          : p + 1;
/* the stations a throw of n passes, ending at home at the latest */
function yRoute(p, n, way) {
  const o = [];
  let was = -1;
  while (o.length < n && p !== YHOME) {
    const q = !o.length && YFORK[p] ? YFORK[p][way][0] : yNext(p, was);
    was = p;
    p = q;
    o.push(p);
  }
  return o;
}

const yLeft = (p) => yRoute(p, 99, 1).length;

const yXY = (p) =>
  p > 25
    ? [((p - (p > 27 ? 24 : 25)) * 5) / 6, ((p - (p > 27 ? 24 : 25)) * 5) / 6]
    : p === 23
      ? [2.5, 2.5]
      : p > 20
        ? [5 - ((p - 20) * 5) / 6, ((p - 20) * 5) / 6]
        : p <= 5
          ? [5, 5 - p]
          : p <= 10
            ? [10 - p, 0]
            : p <= 15
              ? [0, p - 10]
              : [p - 15, 5];

const yAt = (p) => yXY(p).map((v) => 8 + v * 16.8);
/* both ways out of a fork: [answer, arrow, label, where it ends, who gets caught there] */
const yWays = (G, i, n) =>
  [1, 0].map((w) => {
    const f = YFORK[G.pos[i]][w],
      to = yRoute(G.pos[i], n, w).pop();
    return [w, f[1], f[2], to, to === YHOME ? [] : G.pl.filter((j) => j !== i && G.pos[j] === to)];
  });

const yWayH = ([, a, l, to, hit], name) =>
  B([a + " " + l[0], a + " " + l[1]]) +
  `<small class="al">${esc(pick(to === YHOME ? ["Home! You win!", "도착! 우승!"] : hit.length ? [`Catch ${hit.map(name).join(" & ")}!`, `${hit.map(name).join(", ")} 잡기!`] : [`then ${yLeft(to)} to go`, `${yLeft(to)}칸 남아요`]))}</small>`;

Object.assign(PLAY, {
  async yut(h, G, A) {
    const i = G.pl[G.turn],
      from = G.pos[i],
      pos = G.pos.slice(),
      path = G.st === "path";
    if (!path) {
      const fl = [0, 1, 2, 3].map(() => Math.random() < 0.5),
        k = fl.filter(Boolean).length;
      G.th = { i, fl, k, n: k || 5, hit: [], again: false };
    }
    const show = async () => {
      frame({ pos, by: i, tum: 1 });
      SND.whoosh();
      await nap(1100);
      if (!live()) return;
      SND.pop();
      frame({ pos, by: i });
      await nap(900);
    };
    /* standing on a fork: throw first, then the player picks the way, as on a real board */
    if (!path && YFORK[from]) {
      G.st = "path";
      h.r++;
      await show();
      return;
    }
    const n = G.th.n,
      rt = yRoute(from, n, A[i] === 0 ? 0 : 1),
      to = rt[rt.length - 1],
      home = to === YHOME,
      hit = home ? [] : G.pl.filter((j) => j !== i && G.pos[j] === to),
      again = !home && (n >= 4 || hit.length > 0);
    G.st = "throw";
    G.pos[i] = to;
    for (const j of hit) G.pos[j] = 0;
    G.th = { ...G.th, hit, again };
    if (home)
      finish(
        G.pl.map((j) => [j, j === i ? 0 : yLeft(G.pos[j]), j === i ? 5 : 0]),
        [`${nm(i)} is home first!`, `${nm(i)}, 가장 먼저 도착!`],
      );
    else {
      if (!again) G.turn = (G.turn + 1) % G.pl.length;
      h.r++;
    }
    if (!path) await show();
    for (const p of rt) {
      if (!live()) return;
      pos[i] = p;
      SND.tick();
      frame({ pos, by: i });
      await nap(280);
    }
    if (hit.length && live()) {
      SND.boing();
      for (const j of hit) pos[j] = 0;
      frame({ pos, by: i, got: 1 });
      await nap(1500);
    } else await nap(450);
  },
});

Object.assign(DRAW, {
  yut(h, G, f, over) {
    const pos = f.pos || G.pos,
      cur = f.by ?? G.pl[G.turn],
      T1 = G.th,
      end = over,
      ways = !end && f.by == null && G.st === "path" ? yWays(G, cur, T1.n) : [];
    const ln = (a, b) => {
        const [x, y] = yAt(a),
          [u, v] = yAt(b);
        return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}"/>`;
      },
      rl = (w) =>
        `<polyline class="r${w}" points="${[G.pos[cur], ...yRoute(G.pos[cur], T1.n, w)].map((p) => yAt(p).join(",")).join(" ")}"/>`;
    const svg = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ln(0, 5) + ln(5, 10) + ln(10, 15) + ln(15, 0) + ln(5, 15) + ln(10, 0) + ways.map((w) => rl(w[0])).join("")}</svg>`;
    const cells = Array.from({ length: 29 }, (_, k) => (k < 20 ? k : k + 1))
      .map((p) => {
        const [x, y] = yAt(p),
          on = G.pl.filter((i) => (p ? pos[i] === p : pos[i] === YHOME)),
          w = ways.find((w) => w[3] === (p || YHOME));
        return `<div class="yc${(p % 5 && p !== 23) || p === 25 ? "" : " hub"}${p ? "" : " home"}${w ? " to to" + w[0] : ""}" style="left:${x}%;top:${y}%">${on.map((i) => av(i, i === cur && !end ? "now" : "")).join("") || (p ? "" : "🏠")}${w ? `<b>${w[1]}</b>` : ""}</div>`;
      })
      .join("");
    const wait = G.pl.filter((i) => !pos[i]),
      wt = wait.length
        ? `<div class="ywt"><span>${B(["At the start", "출발 대기"])}</span>${wait.map((i) => av(i, i === cur && !end ? "now" : "")).join("")}</div>`
        : "";
    const sticks = T1
      ? `<div class="ysk${f.tum ? " tum" : ""}">${T1.fl.map((x, k) => `<i class="${x ? "fl" : ""}" style="--k:${k}"></i>`).join("")}</div>`
      : `<div class="ysk">${[1, 0, 1, 0].map((x, k) => `<i class="${x ? "fl" : ""}" style="--k:${k}"></i>`).join("")}</div>`;
    const res =
      T1 && !f.tum
        ? `<div class="yr">${B([`${YUT[T1.k][0]}! ${T1.n}`, `${YUT[T1.k][1]}! ${T1.n}칸`])}</div>`
        : "";
    const w = nm(cur),
      who = end
        ? msgH(h.msg)
        : f.got
          ? msgH([
              `Caught ${T1.hit.map(nm).join(" & ")}! Back to the start!`,
              `${T1.hit.map(nm).join(", ")} 잡았다! 처음으로!`,
            ])
          : f.by != null
            ? msgH([`${w} throws!`, `${w}, 던졌어요!`])
            : ways.length
              ? msgH([`${w}, which way?`, `${w}, 어느 길로 갈까요?`])
              : msgH(
                  T1 && T1.again
                    ? [`${w} throws again!`, `${w}, 한 번 더!`]
                    : [`${w}, throw the sticks!`, `${w}, 윷을 던지세요!`],
                );
    return (
      `<div class="yb"><div class="ybd">${svg}${cells}</div><div class="ymid">${end ? "" : sticks + res}${who}${ways.length ? `<div class="ych">${ways.map((w) => `<div class="c${w[0]}">${yWayH(w, nm)}</div>`).join("")}</div>` : ""}${f.by == null && !end ? pst(cur) : ""}${wt}</div></div>` +
      (end
        ? resTiles((v) => (typeof v !== "number" ? esc(v) : v ? B([`${v} to go`, `${v}칸 남음`]) : "🏁"))
        : "")
    );
  },
});

Object.assign(DEMO, {
  yut() {
    const b = (pos, fl, way) => {
      const ln = (a, b) => {
        const [x, y] = yAt(a),
          [u, v] = yAt(b);
        return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}"/>`;
      };
      return `<div class="dyut"><div class="ybd"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ln(0, 5) + ln(5, 10) + ln(10, 15) + ln(15, 0) + ln(5, 15) + ln(10, 0)}${way ? `<polyline class="r1" points="${way.map((p) => yAt(p).join(",")).join(" ")}"/>` : ""}</svg>${Array.from(
        { length: 29 },
        (_, k) => (k < 20 ? k : k + 1),
      )
        .map((p) => {
          const [x, y] = yAt(p),
            on = [0, 1].filter((i) => pos[i] === p);
          return `<div class="yc${(p % 5 && p !== 23) || p === 25 ? "" : " hub"}${p ? "" : " home"}" style="left:${x}%;top:${y}%">${on.map((i) => dav(i)).join("") || (p ? "" : "🏠")}</div>`;
        })
        .join("")}</div>
    <div class="ysk">${[0, 1, 2, 3].map((k) => `<i class="${k < fl ? "fl" : ""}" style="--k:${k}"></i>`).join("")}</div></div>`;
    };
    return [
      [0, ["🐶 throws 3 flat sticks: 3 steps!", "🐶 걸! 세 칸!"], b([2, 24], 3, [2, 3, 4, 5])],
      [
        1,
        ["Right on the corner! 🐶 can take the shortcut.", "모서리에 딱! 🐶 지름길로!"],
        b([5, 24], 4, [5, 21, 22, 23, 24]),
      ],
      [2, ["🐶 lands on 🐱. Back to the start!", "🐶가 🐱를 잡았어요! 🐱는 처음으로!"], b([24, 0], 4)],
      [2, ["🐶 is home first: 5 points!", "🐶 먼저 도착: 5점!"], b([0, 3], 4)],
    ];
  },
});
