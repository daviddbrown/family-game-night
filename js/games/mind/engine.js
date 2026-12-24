/* d: the game in one line. s: the three steps, shown before a round. p: what scores, as [points, for what] */
const LG = {};

const PLAY = {};

const DEMO = {};

const DRAW = {};
Object.assign(T, {
  g_live: ["Mind games", "두뇌 게임"],
  d_live: [
    "Five quick games: Go or Stop, a yut race, the glass bridge and more.",
    "고스톱, 윷놀이, 유리 다리, 홀짝까지! 쉽고 빠른 게임 다섯 개.",
  ],
  lv_pick: ["Pick a game", "게임을 고르세요"],
  lv_demo: ["Example", "예시"],
  lv_start: ["Start", "시작"],
  lv_rev: ["Reveal now", "지금 공개"],
  lv_flip: ["Flip now", "지금 뒤집기"],
  lv_next: ["Next step", "다음"],
  lv_again: ["Play again", "한 판 더"],
  lv_throw: ["Throw for {n}", "{n} 대신 던지기"],
  lv_short: ["Shortcut for {n}", "{n} 대신 지름길로"],
  lv_hide: ["Hide for {n}", "{n} 대신 숨기기"],
  lv_first: ["Start here", "여기부터"],
  go_kept: ["kept", "지킴"],
  odd_hider: ["Hider", "숨긴 사람"],
  c_live: ["A round is still going. Leave it?", "아직 진행 중이에요. 그만할까요?"],
  lv_undo: ["Undo last round", "지난 라운드 취소"],
  lv_in: ["locked in", "제출 완료"],
  lv_think: ["thinking…", "고민 중…"],
  lv_noph: ["no phone", "폰 없음"],
  lv_noans: ["Nobody has answered yet", "아직 아무도 답하지 않았어요"],
});

Object.assign(HOW, {
  live: [
    ["Tap a game, then press Start.", "게임을 고르고 '시작'을 누르세요."],
    [
      "Answer on your phone. The rule and the buttons are right there.",
      "폰에서 답하세요. 규칙과 버튼이 폰에 나와요.",
    ],
    [
      "When everyone has answered, it plays by itself. If someone is stuck, the host can press the button at the bottom.",
      "모두 답하면 자동으로 진행돼요. 누가 막히면 진행자가 아래 버튼을 누르세요.",
    ],
  ],
});

const H = () => S.H;
/* ---- the five games ----
   A round is a list of steps. In "ask" the players named by need() answer on their phones; when every connected one has,
   the step plays by itself. "show" is a short pause between steps and "over" is the end of the round, when points are added.
   h.G holds the game's own state. Anything still secret stays out of gPub(), which is what the phones get. */
const GOMAX = 8,
  YHOME = 20,
  GLEN = 5,
  RAIN = 11;

let held = null,
  lfx = null,
  autoT = 0,
  stepT = 0;
/* seats nobody has taken yet don't get a tile */
const folk = () => {
  const on = phoneSet();
  return S.players.map((_, i) => i).filter((i) => on.has(i) || !blankP(S.players[i]));
};

const onList = () => [...phoneSet()].sort((a, b) => a - b);

function need() {
  const h = H(),
    G = h.G;
  if (h.ph !== "ask" || !G) return [];
  if (h.g === "go") return G.inn;
  if (h.g === "yut") return [G.pl[G.turn]];
  if (h.g === "odd" && G.st === "hide") return [G.hid];
  return folk().filter((i) => h.g !== "odd" || i !== G.hid);
}

const okAns = (v) => {
  const h = H();
  if (h.g === "go") return v === "go" || v === "stop";
  if (h.g === "yut") return v === 1 || (v === 0 && h.G.st === "path");
  if (h.g === "odd" && h.G.st === "hide") return Number.isInteger(v) && v >= 1 && v <= 10;
  return v === 0 || v === 1;
};

function acts() {
  const A = answers(),
    o = {};
  for (const i of need()) if (i in A && okAns(A[i])) o[i] = A[i];
  return o;
}

function gPub() {
  const h = H(),
    G = h.G;
  if (!G) return null;
  if (h.g === "go") return { inn: G.inn, bank: G.bank, pot: goPot(G) };
  if (h.g === "yut") return { pl: G.pl, pos: G.pos, p: G.pl[G.turn], th: G.th, st: G.st };
  if (h.g === "glass") return { at: G.at, step: G.step, lp: G.lp };
  if (h.g === "odd") return { hid: G.hid, st: G.st, hr: G.hr, n: h.ph === "over" ? G.n : 0 };
  return { m: G.m };
}

function startRound() {
  const h = H(),
    on = onList(),
    min = h.g === "go" || h.g === "glass" ? 1 : 2;
  if (!h.g || revealing) return;
  ac();
  if (on.length < min) {
    toast(P([`Connect at least ${min} phone${min > 1 ? "s" : ""} first`, `폰을 ${min}대 이상 연결하세요`]));
    SND.tock();
    return;
  }
  celStop();
  clearTimeout(stepT);
  h.r++;
  h.ph = "ask";
  h.res = [];
  h.msg = ["", ""];
  h.last = null;
  if (h.g === "go") {
    const f = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    h.G = { inn: on, bank: {}, cards: [f.pop()], deck: shuffle([...f, RAIN, RAIN]) };
  }
  if (h.g === "yut") h.G = { pl: shuffle(on), turn: 0, pos: S.players.map(() => 0), th: null, st: "throw" };
  if (h.g === "glass") h.G = { step: 0, at: S.players.map(() => 0), lp: null };
  if (h.g === "odd") {
    const x = on.find((i) => i > (h.hi ?? -1)) ?? on[0];
    h.hi = x;
    h.G = { hid: x, st: "hide", hr: h.r, n: 0 };
  }
  if (h.g === "minority") {
    const ok = S.mins.filter(minOk),
      M = ok.length ? ok : DMIN,
      L = M.length > 1 ? M.filter((m) => JSON.stringify(m) !== JSON.stringify(h.m)) : M;
    h.m = L[(Math.random() * L.length) | 0];
    h.G = { m: h.m };
  }
  SND.whoosh();
  hostSync();
}
/* play the step once every connected player it waits for has answered */
function autoCheck() {
  const ready = () => {
    if (view !== "live" || revealing || H().ph !== "ask") return false;
    const A = acts(),
      on = phoneSet(),
      w = need().filter((i) => on.has(i) || i in A);
    return w.length > 0 && w.every((i) => i in A);
  };
  if (!ready()) {
    clearTimeout(autoT);
    autoT = 0;
    return;
  }
  if (!autoT)
    autoT = setTimeout(
      () => {
        autoT = 0;
        if (ready()) advance();
      },
      H().g === "yut" ? 80 : 1000,
    );
}

function advance() {
  const h = H(),
    G = h.G;
  if (revealing || h.ph !== "ask") return;
  const A = acts(),
    on = phoneSet();
  /* with nobody answering, the host can still move things along where a player has gone missing */
  if (
    !Object.keys(A).length &&
    !(
      h.g === "yut" ||
      (h.g === "odd" && G.st === "hide") ||
      ((h.g === "go" || h.g === "glass") && !need().some((i) => on.has(i)))
    )
  ) {
    toast(tp("lv_noans"));
    SND.tock();
    return;
  }
  clearTimeout(autoT);
  autoT = 0;
  held = JSON.parse(JSON.stringify(hostSt()));
  revealing = true;
  PLAY[h.g](h, G, A)
    .catch(() => {})
    .finally(() => {
      const mine = H() === h;
      revealing = false;
      held = null;
      lfx = null;
      hostSync();
      renderSB();
      if (!mine || view !== "live") return;
      if (h.ph === "over") {
        if (topOf(h.res).length) celebrate(h);
        else {
          SND.oops();
          setTimeout(() => {
            if (view === "live") humbug("none");
          }, 900);
          say(h.msg);
        }
      }
      autoCheck();
    });
}
/* ---- who won the round: whoever scored the most. Ties share it ---- */
const topOf = (res) => {
  const m = Math.max(0, ...res.map((x) => x[2]));
  return m ? res.filter((x) => x[2] === m).map((x) => x[0]) : [];
};

const winMsg = (w, n) =>
  w.length > 1 && w.length === n
    ? ["Everyone wins!", "모두 승리!"]
    : w.length > 3
      ? [`${w.length} winners!`, `${w.length}명 승리!`]
      : w.length > 1
        ? [`${w.map(nm).join(" & ")} win!`, `${w.map(nm).join(", ")} 승리!`]
        : [`${nm(w[0])} wins!`, `${nm(w[0])} 승리!`];

function winWhy(h, w) {
  const G = h.G;
  if (h.g === "odd") {
    const by = (ok) => h.res.filter((x) => x[1] !== "h" && (x[1] === G.n % 2) === ok).map((x) => nm(x[0]));
    if (w.length === 1 && w[0] === G.hid) {
      const f = by(false);
      return [`Sneaky! Fooled ${f.join(" & ")}!`, `감쪽같이 ${f.join(", ")} 속이기 성공!`];
    }
    if (!w.includes(G.hid))
      return [`Nobody fools ${w.length > 1 ? "them" : nm(w[0])}!`, "속지 않았어요! 딱 맞혔어요!"];
  }
  if (h.g === "glass") {
    const k = G.at[w[0]];
    return [`${k} safe step${k > 1 ? "s" : ""}!`, `안전한 걸음 ${k}번!`];
  }
  if (h.g === "go" && G.hit) return ["Stopped just before the storm!", "비바람 직전에 딱 멈췄어요!"];
  return h.msg;
}

let celT = [];

const celStop = () => {
  celT.forEach(clearTimeout);
  celT = [];
  if ($("ban").className === "win") $("ban").hidden = true;
};
/* let everyone see the result for a moment, then throw the party */
function celebrate(h) {
  celStop();
  const w = topOf(h.res),
    r = h.r,
    n = h.res.length,
    m = winMsg(w, n),
    d = h.res.find((x) => x[0] === w[0])[2],
    ok = () => view === "live" && H() === h && h.r === r && h.ph === "over";
  const at = (ms, f) =>
      celT.push(
        setTimeout(() => {
          if (ok()) f();
        }, ms),
      ),
    wait = h.g === "odd" ? 1000 + h.G.n * 90 : 1100;
  SND.up();
  say([`${h.msg[0]} ${m[0]}`, `${h.msg[1]} ${m[1]}`]);
  at(wait, () => {
    banner(
      `<div class="wav${w.length > 2 ? " many" : ""}">${w.map((i, k) => av(i).replace('style="', `style="--k:${k};`)).join("")}</div>`,
      "",
      `<span class="wpt">+${d}</span><div class="wwhy">${B(winWhy(h, w))}</div>`,
      6000,
      "win",
    );
    $("banT").innerHTML = B(m);
    const len = Math.max(...m.map((x) => x.length));
    if (len > 16) $("banT").style.fontSize = `clamp(30px,${Math.max(3, 130 / len).toFixed(1)}vw,120px)`;
    SND.clap(3.5);
  });
  for (const x of [700, 1400, 2000, 2700, 3500])
    at(wait + x, () => {
      if ($("ban").hidden) return;
      burst();
      SND.boom();
    });
}
/* add the points. res rows are [player, what to show, points] */
function finish(res, msg) {
  const h = H();
  h.res = res;
  h.msg = msg;
  h.last = res.map((x) => [x[0], x[2]]);
  for (const [i, d] of h.last) S.scores[i] += d;
  S.over = false;
  h.ph = "over";
}

function nextStep() {
  const h = H();
  if (h.ph !== "show" || revealing) return;
  clearTimeout(stepT);
  h.ph = "ask";
  h.r++;
  h.G.lp = null;
  h.msg = ["", ""];
  hostSync();
}

let stepR = null;

function stepWait() {
  const h = H(),
    r = h.r;
  if (h.ph !== "show") {
    clearTimeout(stepT);
    stepR = null;
    return;
  }
  if (stepR === r) return;
  clearTimeout(stepT);
  stepR = r;
  stepT = setTimeout(() => {
    stepR = null;
    if (view === "live" && H() === h && h.r === r) nextStep();
  }, 3200);
}
/* each game settles the step first, then shows it, so leaving the page in the middle loses nothing */
const frame = (o) => {
    lfx = o;
    drawStage();
  },
  live = () => view === "live";

let revealing = false;

function undoRound() {
  const h = H();
  if (!h.last || revealing) return;
  celStop();
  for (const [i, d] of h.last) if (i < N()) S.scores[i] -= d;
  h.last = null;
  h.ph = "idle";
  h.G = null;
  h.res = [];
  h.msg = ["", ""];
  SND.tock();
  hostSync();
  renderSB();
}

function pickLive(k) {
  const h = H(),
    set = () => {
      clearTimeout(stepT);
      if (revealing) return;
      celStop();
      Object.assign(H(), { g: k, ph: "idle", G: null, res: [], last: null, msg: ["", ""] });
      SND.pop();
      hostSync();
    };
  if (revealing) return;
  if (h.ph === "ask" || h.ph === "show") {
    if (h.g !== k) ask("c_live", set);
  } else set();
}

R.live = () => {
  $("view").innerHTML =
    `<div class="v board"><div class="gpick" id="gpick"></div><div class="lwrap" id="lwrap"><div class="stage" id="stage"></div><aside class="panel join" data-join></aside></div>
  <div class="bar" id="lbar"><button id="lundo">${t("lv_undo")}</button><span class="sp"></span><button class="big" id="lmain"></button></div></div>`;
  const pk = (e) => {
    const b = e.target.closest("[data-lg]");
    if (b) pickLive(b.dataset.lg);
  };
  $("gpick").onclick = pk;
  $("stage").onclick = pk;
  $("lmain").onclick = () => {
    const p = H().ph;
    if (p === "ask") advance();
    else if (p === "show") nextStep();
    else startRound();
  };
  $("lundo").onclick = undoRound;
  renderLive();
};

function renderLive() {
  if (view !== "live" || !$("stage")) return;
  const h = H();
  if (revealing) {
    drawStage();
    return;
  }
  paint(
    $("gpick"),
    h.g
      ? LKEYS.map(
          (k) =>
            `<button data-lg="${k}" aria-pressed="${h.g === k}"><span aria-hidden="true">${LG[k].e}</span> ${B(LG[k].n)}</button>`,
        ).join("")
      : "",
  );
  $("lwrap").classList.toggle("solo", h.ph !== "idle");
  $("lbar").hidden = !h.g;
  drawStage();
  for (const el of $("view").querySelectorAll("[data-join]")) paint(el, joinHTML());
  stepWait();
  autoCheck();
}

function liveBtn() {
  const b = $("lmain"),
    h = H();
  if (!b || !h.g) return;
  if (revealing) {
    b.disabled = true;
    $("lundo").hidden = true;
    return;
  }
  const w = need()[0],
    who = (x) => x.map((s) => s.replace("{n}", nm(w)));
  paint(
    b,
    B(
      h.ph === "ask"
        ? h.g === "yut"
          ? who(h.G.st === "path" ? T.lv_short : T.lv_throw)
          : h.g === "odd" && h.G.st === "hide"
            ? who(T.lv_hide)
            : h.g === "go"
              ? T.lv_flip
              : T.lv_rev
        : h.ph === "show"
          ? T.lv_next
          : h.ph === "over"
            ? T.lv_again
            : T.lv_start,
    ),
  );
  b.classList.toggle("gold", h.ph !== "ask");
  b.disabled = false;
  $("lundo").hidden = !h.last;
}
/* one tile per player: [player, big text, small text, extra class] */
const tilesH = (a) =>
  `<div class="tiles">${a.map(([i, v, s, c]) => `<div class="tile ${c || ""}" style="--c:${col(i)}">${av(i)}<div class="tn">${c === "top" ? "🏆 " : ""}${esc(nm(i))}</div><div class="tv sm">${v}</div>${s ? `<small>${s}</small>` : ""}</div>`).join("")}</div>`;

const askTiles = (ids) => {
  const A = acts(),
    on = phoneSet();
  return tilesH(
    ids.map((i) => [
      i,
      i in A ? "✓" : on.has(i) ? "…" : "📵",
      esc(pick(i in A ? T.lv_in : on.has(i) ? T.lv_think : T.lv_noph)),
      i in A ? "in" : "",
    ]),
  );
};

const pts = (d) => `<b class="td">${d > 0 ? "+" + d : "0"}</b>`,
  resTiles = (f) => {
    const w = topOf(H().res);
    return tilesH(
      H().res.map(([i, v, d]) => [
        i,
        f ? f(v, i) : pts(d),
        f ? pts(d) : "",
        w.includes(i) ? "top" : d > 0 ? "win" : "lost",
      ]),
    );
  };

const SIDE = [
    ["Left", "왼쪽"],
    ["Right", "오른쪽"],
  ],
  OE = [
    ["Even", "짝"],
    ["Odd", "홀"],
  ],
  GS = { go: ["Go!", "고!"], stop: ["Stop", "스톱"] };

function drawStage() {
  const el = $("stage");
  if (!el || view !== "live") return;
  const h = H();
  liveBtn();
  if (!h.g) {
    paint(
      el,
      `<div class="pr">${t("lv_pick")}</div><div class="lcg">${LKEYS.map((k) => `<button class="lgc" data-lg="${k}"><span class="em">${LG[k].e}</span><span class="nm">${B(LG[k].n)}${k === "minority" ? `<span class="pill on">${esc(tp("lv_first"))}</span>` : ""}</span><span class="ru">${B(LG[k].d)}</span></button>`).join("")}</div>`,
    );
    return;
  }

  if (h.ph === "idle" || !h.G) {
    paint(
      el,
      `<div class="gn">${LG[h.g].e} ${B(LG[h.g].n)}</div><div class="how">${stepsH(h.g)}<div class="demo" id="demo"></div></div>`,
    );
    demoRun(h.g);
    return;
  }
  paint(el, DRAW[h.g](h, h.G, lfx || {}, h.ph === "over" && !lfx));
}

const msgH = (m) => `<div class="ms">${B(m)}</div>`,
  rule = () => `<div class="ds">${ptsH(H().g)}</div>`;

const ptsH = (g) =>
  `<div class="lpts">${LG[g].p.map(([v, l]) => `<span class="${v === "0" ? "z" : ""}"><b>${v}</b><i>${B(l)}</i></span>`).join("")}</div>`;

const stepsH = (g) =>
  `<div class="lhow"><ol>${LG[g].s.map((x, k) => `<li><b>${k + 1}</b><span>${B(x)}</span></li>`).join("")}</ol>${ptsH(g)}</div>`;
/* The example that loops beside the steps before a round starts. Made-up animal players, so nobody takes it for a real score.
   Each frame is [which step it shows, caption, picture] */
const DP = [
  ["🐶", "#ff4d5e"],
  ["🐱", "#3d8bff"],
  ["🐰", "#ffc93c"],
  ["🦊", "#2ed47a"],
];

const dav = (i, tag = "") =>
  `<span class="dv"><span class="av" style="--c:${DP[i][1]}">${DP[i][0]}</span>${tag === "" ? "" : `<em class="${tag[0] === "+" ? "w" : ""}">${tag}</em>`}</span>`;

let demoT = 0,
  demoG = "",
  demoK = 0;
/* carries on where it was when the page repaints, and stops by itself once the example is gone */
function demoRun(g) {
  const el = $("demo");
  if (!el) return;
  if (el._on) return;
  el._on = true;
  clearTimeout(demoT);
  if (demoG !== g) {
    demoG = g;
    demoK = 0;
  }
  const step = () => {
    if (!el.isConnected || view !== "live") return;
    const fs = DEMO[g](),
      [s, cap, pic] = fs[(demoK %= fs.length)];
    el.innerHTML = `<div class="dh"><span class="pill">${esc(tp("lv_demo"))}</span><span class="dd">${fs.map((_, k) => `<i class="${k === demoK ? "on" : ""}"></i>`).join("")}</span></div><div class="dpic" aria-hidden="true">${pic}</div><p class="dcap">${B(cap)}</p>`;
    el.parentElement.querySelectorAll("li").forEach((li, k) => li.classList.toggle("on", k === s));
    demoK++;
    demoT = setTimeout(step, 3600);
  };
  step();
}
/* what a phone shows while a step is being played: two big buttons, or whose turn it is */
function padHTML(st, i, mine) {
  const g = st.g,
    G = st.G || {},
    n = (k) => st.pl?.[k]?.n || "?",
    q = (p) => `<p class="q">${B(p)}</p>`,
    wt = (p) => `<div class="wait">${B(p)}</div>`,
    kept = mine != null ? `<p class="ok">${esc(tp("p_lock"))}</p>` : "";
  const two = (a) =>
    `<div class="pad2 two">${a.map(([v, l, c]) => `<button data-v="${v}" class="${c || ""}${mine === v ? " sel" : ""}">${B(l)}</button>`).join("")}</div>${kept}`;
  if (g === "go") {
    if (G.bank && G.bank[i] != null)
      return (
        `<div class="res" style="color:var(--ok)">+${+G.bank[i]}</div>` +
        wt(["You kept your points. Watch the TV!", "점수를 지켰어요! TV를 보세요!"])
      );
    if (!(G.inn || []).includes(i)) return wt(["You're in the next round", "다음 라운드부터 참가해요"]);
    return (
      q([`The pot is ${+G.pot}`, `지금 ${+G.pot}점`]) +
      two([
        ["go", GS.go, "cgo"],
        ["stop", GS.stop, "cst"],
      ])
    );
  }
  if (g === "yut") {
    if (!(G.pl || []).includes(i)) return wt(["You're in the next race", "다음 경주부터 참가해요"]);
    const lf = yLeft(+G.pos?.[i] || 0),
      at = `<p class="q" style="font-size:22px">${B([`${lf} steps to home`, `도착까지 ${lf}칸`])}</p>`;
    if (G.p !== i) return wt([`${n(G.p)}'s turn`, `${n(G.p)} 차례`]) + at;
    if (G.st === "path" && G.th && YFORK[G.pos[i]])
      return (
        q([`${YUT[G.th.k][0]}! ${G.th.n}. Which way?`, `${YUT[G.th.k][1]}! ${G.th.n}칸. 어느 길로 갈까요?`]) +
        `<div class="pad2 two">${yWays(G, i, G.th.n)
          .map(
            (w) => `<button data-v="${w[0]}" class="${mine === w[0] ? "sel" : ""}">${yWayH(w, n)}</button>`,
          )
          .join("")}</div>${kept}`
      );
    return (
      `<div class="res" style="font-size:44px;color:var(--gold)">${t("tv_your")}</div><button class="pri big xl" data-v="1" style="width:100%;min-height:170px;font-size:52px" ${mine != null ? "disabled" : ""}>${B(["Throw!", "던지기!"])}</button>` +
      at
    );
  }
  if (g === "glass")
    return (
      q([`Step ${+G.step + 1} of ${GLEN}`, `${+G.step + 1} / ${GLEN}`]) +
      `<div class="lr">${two([
        [0, SIDE[0]],
        [1, SIDE[1]],
      ])}</div>`
    );
  if (g === "odd") {
    if (G.st === "hide")
      return G.hid === i
        ? q(["How many marbles will you hide?", "구슬을 몇 개 숨길까요?"]) +
            `<div class="pad">${Array.from({ length: 10 }, (_, k) => `<button data-v="${k + 1}" class="${mine === k + 1 ? "sel" : ""}">${k + 1}</button>`).join("")}</div>`
        : wt([`${n(G.hid)} is hiding the marbles`, `${n(G.hid)}, 구슬 숨기는 중`]);
    if (G.hid === i) {
      const v = myAns && myAns.r === G.hr ? +myAns.v : 0;
      return (
        (v ? `<div class="secret">${B([`You hid ${v}`, `${v}개 숨겼어요`])}</div>` : "") +
        wt(["Keep a straight face!", "표정 관리하세요!"])
      );
    }
    return (
      q([`Is ${n(G.hid)} hiding odd or even?`, `${n(G.hid)}의 구슬은 홀? 짝?`]) +
      two([
        [1, OE[1]],
        [0, OE[0]],
      ])
    );
  }
  if (g === "minority" && G.m)
    return (
      q(["Which side will fewer people pick?", "어느 쪽을 더 적게 고를까?"]) + two(G.m.map((o, k) => [k, o]))
    );
  return "";
}

function padClick(e, submit) {
  const b = e.target.closest("button");
  if (b?.dataset.v != null) {
    const v = /^\d+$/.test(b.dataset.v) ? +b.dataset.v : b.dataset.v;
    submit(v);
  }
}
