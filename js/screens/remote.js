Object.assign(T, {
  rem: ["Phone remote", "폰 리모컨"],
  rem_sub: [
    "Pick who runs the night from their phone. They get the Start, Next and Play again buttons, can choose the next game, and still play as usual. The buttons on this screen keep working too.",
    "폰으로 진행할 사람을 고르세요. 그 폰에 시작, 다음, 다시 하기 버튼이 나오고 다음 게임도 고를 수 있어요. 게임도 그대로 하고, 이 화면의 버튼도 계속 쓸 수 있어요.",
  ],
  rem_off: ["Nobody", "없음"],
  rem_none: [
    "No phones are connected yet. Join first, then pick.",
    "아직 연결된 폰이 없어요. 먼저 참여하세요.",
  ],
  rem_to: ["{n} has the remote", "{n}님이 리모컨을 받았어요"],
  rem_got: ["You have the remote!", "리모컨을 받았어요!"],
  rem_you: ["You have the remote. Pick a game!", "리모컨을 받았어요. 게임을 고르세요!"],
  rem_more: ["More", "더 보기"],
  rem_less: ["Close", "닫기"],
  rem_auto: ["Auto-play this turn", "이번 차례 자동 진행"],
  rem_home: ["Choose another game", "다른 게임 고르기"],
  rem_step: ["Next step", "다음 장면"],
  rem_timer: ["Timer", "타이머"],
  rem_pass: ["Give the remote to", "리모컨 넘기기"],
});

/* ---------- phone remote ----------
   One player's phone (S.rem holds the player's id) also gets the host's buttons. The TV keeps a list of the buttons that
   work on its own screen right now and sends it along with everything else. A tap on the phone presses the same button on
   the TV, so the two can never disagree about what it does.
   A button is {a: what to press on the TV, k: its text (a key in T, or an [English, Korean] pair), n: name for {n},
   c: style, e: picture, on: already chosen}. "a" is a selector, or "!name:value" for something in REMF. */
const REMF = {
  give: (id) => remSet(id),
  step: () => rvStep(),
};

const remWho = () => (S.rem ? S.players.findIndex((p) => p.id === S.rem) : -1);

function remSet(id) {
  S.rem = id || null;
  save();
  const i = remWho();
  if (i >= 0) toast("🎮 " + P(T.rem_to.map((x) => x.replace("{n}", nm(i)))));
  pushPresence();
  if (view === "reveal") rvUpd();
}

const remOk = (b) => {
  if (b.a[0] === "!") return true;
  const el = document.querySelector(b.a);
  return !!el && !el.disabled && !el.closest("[hidden]");
};
/* a row of choices on the TV, like how many questions to play */
const remRow = (id, at, k, text) => ({
  k,
  c: [...document.querySelectorAll(`#${id} [data-${at}]`)].map((b) => ({
    a: `#${id} [data-${at}="${CSS.escape(b.dataset[at])}"]`,
    k: text(b.dataset[at]),
    on: b.getAttribute("aria-pressed") === "true",
  })),
});

const remAll = (n) => (n > 0 ? [String(n), String(n)] : ["All", "전부"]);

const REMG = { ladder: "🪜", wheel: "🎡", trivia: "❓", pixel: "🖼️", live: "🧠", podium: "🏆" };
/* what each screen offers. bar: the first one that works is the big button. alt: a second one beside it.
   more: under "More". sets: lists to choose from, and with o: 1 the list is open without asking */
function remView(me) {
  const on = phoneSet(),
    /* playing someone's turn for them is up front only when their phone is missing */
    auto = (a, p) =>
      p == null ? {} : on.has(p) ? { more: [{ a, k: "rem_auto" }] } : { bar: [{ a, k: "rem_auto" }] };
  if (view === "home" || view === "new") {
    const go = { a: "#hnew", k: "n_new", c: "pri" };
    return {
      bar: inProgress() ? [] : [go],
      more: inProgress() ? [{ a: "#hend", k: "end" }, go] : [],
      sets: [
        {
          k: "pick_game",
          o: 1,
          c: Object.keys(REMG).map((g) => ({ a: `#view [data-go="${g}"]`, k: TITLES[g], e: REMG[g] })),
        },
      ],
    };
  }
  if (view === "reveal") {
    if (!["title", "join", "end"].includes(rv?.ph))
      return { mini: 1, bar: [{ a: "!step", k: "rem_step" }], alt: [{ a: "#rvSkip", k: "rv_skip" }] };
    return {
      bar: [{ a: "#rvGo", k: $("rvGo")?.dataset.k, c: "pri" }],
      alt: [{ a: "#rvSkip", k: rv.ph === "title" ? "rv_noshow" : "rv_skip" }],
    };
  }
  if (view === "trivia") {
    const last = S.tc + 1 >= tTot();
    return {
      bar: [
        { a: "#tagain", k: "px_more", c: "pri" },
        { a: "#tshow", k: "t_show" },
        { a: "#tnext", k: last ? "g_done" : "t_next", c: "pri" },
      ],
      alt: [{ a: "#tgo", k: "t_go" }],
      more: [{ a: "#tprev", k: "t_prev" }],
      sets: [
        remRow("tmany", "n", "t_many", remAll),
        ...(tShown
          ? []
          : [remRow("tsec", "s", "rem_timer", (s) => (+s ? T.sec.map((x) => s + " " + x) : T.t_off))]),
      ],
    };
  }
  if (view === "pixel")
    return {
      bar: [
        { a: "#pxagain", k: "px_more", c: "pri" },
        { a: "#pxgo", k: "px_start", c: "pri" },
        { a: "#pxshow", k: "px_show" },
        { a: "#pxnext", k: S.pxc + 1 >= pxTot() ? "g_done" : "px_next", c: "pri" },
      ],
      alt: [{ a: "#pxpause", k: pxPaused ? "px_resume" : "px_pause" }],
      sets: [remRow("pxmany", "n", "px_many", remAll)],
    };
  if (view === "live") {
    if (revealing) return {};
    const h = H(),
      w = need()[0],
      /* one player's own move (a throw, hiding the marbles), or a step everyone answers */
      one = ["lv_throw", "lv_short", "lv_hide"].includes(liveKey()),
      b = { a: "#lmain", k: liveKey(), n: w == null ? "" : nm(w), c: h.ph === "ask" ? "" : "pri" };
    return {
      ...(one && on.has(w) ? { more: [b] } : { bar: [b], more: [{ a: "#lundo", k: "lv_undo" }] }),
      sets: [
        {
          k: "lv_pick",
          o: !h.g,
          c: LKEYS.map((g) => ({ a: `[data-lg="${g}"]`, k: LG[g].n, e: LG[g].e, on: g === h.g })),
        },
      ],
    };
  }
  if (view === "wheel")
    return {
      ...auto("#wspin", wSpin ? null : wWho()),
      sets: wSpin
        ? []
        : [
            remRow("wwho", "w", "w_next", (i) => [nm(+i), nm(+i)]),
            remRow("wsrc", "s", "w_src", (s) => T["w_" + s]),
            { c: [{ a: "#wback", k: "w_back" }] },
          ],
    };
  if (view === "podium") {
    if (podPh === "game" && tb) return auto("#tbauto", tb.alive[tb.turn]);
    return {
      bar: [
        { a: "#prev", k: "pod_rev", c: "gold" },
        { a: "#ptb", k: "tie_go", c: "pri" },
        { a: "#pnew", k: "pod_new", c: "pri" },
      ],
      alt: [{ a: "#psh", k: "tie_sh" }],
      more: [{ a: "#pwins", k: "wl" }],
    };
  }
  if (view === "ladder" && lstage === "pick")
    return {
      sets: [
        {
          k: "lp_title",
          o: 1,
          c: [
            { a: "#lcont", k: "lp_cont", e: "▶" },
            ...S.ladders.map((L) => ({
              a: `[data-lplay="${CSS.escape(L.id)}"]`,
              k: splitBi(L.name).map((x, j) => x || T.lp_untitled[j]),
            })),
          ],
        },
      ],
    };
  if (view === "ladder" && lstage === "play" && ladLive()) {
    /* the player who landed there has this button already */
    if (giftNow) return { bar: giftNow.i === me ? [] : [{ a: "#gnext", k: giftNow.btn, c: "pri" }] };
    if (ladBusy) return {};
    const tu = S.lad.pk ? { k: "pk", p: pkCur() } : ladTurn(),
      x = auto(S.lad.pk ? "#pkauto" : "#lturn", tu.p);
    return {
      bar: [
        ...(x.bar || []),
        { a: "#lpk", k: "l_pickgo", c: "gold" },
        { a: "#lnew2", k: "l_again", c: "pri" },
        { a: "#pknew", k: "l_again", c: "pri" },
      ],
      more: [
        ...(x.more || []),
        { a: "#lquick", k: "ls_quick" },
        { a: "#pkundo", k: "pk_undo" },
        { a: "#pkboard", k: "pk_board" },
        ...(tu.k === "end" ? [] : [{ a: "#lnew", k: "l_again" }]),
        { a: "#lpick", k: "l_other" },
        { a: "#pkother", k: "l_other" },
      ],
    };
  }
  return {};
}
/* everything the remote shows right now */
function remInfo() {
  const me = remWho();
  if (me < 0) return null;
  const x = { p: S.rem, b: [], m: [], g: [] };
  if (!$("mod").hidden) {
    /* a question or a card is up on the TV: answer that first */
    if (remOk({ a: "#cfy" })) x.q = $("modIn").dataset.q;
    x.b = [
      { a: "#cfn", k: "no" },
      { a: "#cfy", k: "yes", c: "pri" },
      ...["#hwok", "#jok", "#wlok", "#remok"].map((a) => ({ a, k: "got", c: "pri" })),
    ].filter(remOk);
  } else {
    const v = remView(me),
      bar = (v.bar || []).filter(remOk);
    x.b = [...(v.alt || []).filter(remOk).slice(0, 1), ...bar.slice(0, 1)];
    if (v.mini) x.mini = 1;
    else {
      x.m = [
        ...bar.slice(1),
        ...(v.more || []),
        ...(view === "new" || view === "reveal" ? [] : [{ a: "#bHome", k: "rem_home" }]),
        ...(view === "reveal"
          ? []
          : [
              { a: "#bHelp", k: "help" },
              { a: "#bJoin", k: "joinBtn" },
              { a: "#bEnd", k: "end" },
            ]),
      ].filter(remOk);
      const on = phoneSet();
      x.g = [
        ...(v.sets || []),
        {
          k: "rem_pass",
          c: [...on]
            .filter((i) => i !== me)
            .map((i) => ({ a: "!give:" + S.players[i].id, k: [nm(i), nm(i)] })),
        },
      ]
        .map((g) => ({ ...g, c: g.c.filter(remOk) }))
        .filter((g) => g.c.length);
    }
  }
  /* a stamp of this moment: a tap that arrives after things have moved on is ignored, so it can't skip a question */
  const h = S.H;
  let s = 0;
  for (const c of JSON.stringify([view, h.g, h.r, h.ph, x.q, x.b, tvInfo(), S.lad?.prog]))
    s = (s * 31 + c.charCodeAt(0)) | 0;
  x.s = s;
  return x;
}

function remAct(i, a) {
  const x = remInfo();
  if (!x || i !== remWho() || a.s !== x.s) return;
  const all = [...x.b, ...x.m, ...x.g.flatMap((g) => g.c)];
  if (!all.some((b) => b.a === a.k)) return;
  const f = /^!(\w+):?(.*)$/.exec(a.k);
  if (f) REMF[f[1]](f[2]);
  else document.querySelector(a.k).click();
}
/* on the TV: choose who gets it */
function remPick() {
  const on = phoneSet(),
    me = remWho(),
    who = S.players.map((_, i) => i).filter((i) => on.has(i) || i === me);
  return who.length
    ? who
        .map(
          (i) =>
            `<button data-rem="${esc(S.players[i].id)}" style="--c:${col(i)}" aria-pressed="${i === me}">${av(i)}<span>${esc(nm(i))}</span></button>`,
        )
        .join("") + `<button data-rem="" aria-pressed="${me < 0}">${t("rem_off")}</button>`
    : `<p class="hint">${t("rem_none")}</p>`;
}

function showRem() {
  if (view === "pixel") pxPause(true);
  $("modIn").innerHTML =
    `<div class="hw"><h2>🎮 ${t("rem")}</h2><p class="hint" style="margin:0">${t("rem_sub")}</p><div id="remp"></div><button class="pri big" id="remok">${t("got")}</button></div>`;
  $("mod").hidden = false;
  paint($("remp"), remPick());
  $("remp").onclick = (e) => {
    const b = e.target.closest("[data-rem]");
    if (!b) return;
    remSet(b.dataset.rem);
    paint($("remp"), remPick());
  };
  $("remok").onclick = modHide;
  $("remok").focus();
}

$("bRem").onclick = showRem;
/* buttons come and go on the TV in many places, so look a few times a second and tell the phone when something changed */
let remWas = "";

setInterval(() => {
  if (!wasHost || view === "play") return;
  if ($("remp")) paint($("remp"), remPick());
  if (!S.rem) return;
  const k = JSON.stringify(remInfo());
  if (k === remWas) return;
  remWas = k;
  pushPresence();
}, 250);

/* ---------- the phone's side ---------- */
let remX = null,
  remOpen = false,
  remAt = 0,
  remWait = 0;

const remText = (b) =>
  (b.e ? `<i>${esc(b.e)}</i> ` : "") +
  `<span>${B((Array.isArray(b.k) ? b.k : T[b.k] || ["", ""]).map((x) => String(x).replace("{n}", b.n || "")))}</span>`;

const remBtn = (b) =>
  `<button data-k="${esc(b.a)}" class="${["pri", "gold"].includes(b.c) ? b.c : ""}${b.on ? " on" : ""}">${remText(b)}</button>`;
/* draws the strip at the bottom of this phone, if it has the remote. st: what the TV last said, or null */
function remDraw(st) {
  const x = st?.rem?.p === myId && st.pl?.some((p) => p?.id === myId) ? st.rem : null;
  let el = $("rem");
  if (!x) {
    if (el) el.hidden = true;
    document.body.style.removeProperty("--rem");
    remX = null;
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.id = "rem";
    el.onclick = remTap;
    document.body.append(el);
  }
  if (!remX && phHeard !== null) {
    toast(tp("rem_got"));
    if (AC) SND.ding();
  }
  if (remX?.s !== x.s) {
    if (remX) remAt = performance.now();
    remWait = 0;
    if (x.q || !x.mini !== !remX?.mini) remOpen = false;
  }
  remX = x;
  const sets = x.g.filter((g) => remOpen || g.o),
    set = (g) =>
      `${g.k ? `<p>${t(g.k)}</p>` : ""}<div class="rg${g.c.length === 4 && !g.c[0].e ? " four" : ""}">${g.c.map(remBtn).join("")}</div>`,
    more = x.mini || (!x.q && (x.m.length || x.g.some((g) => !g.o)));
  el.hidden = false;
  el.className = (x.mini ? "mini" : "") + (remWait ? " wait" : "");
  paint(
    el,
    `${
      sets.length || (remOpen && !x.mini)
        ? `<div class="rs">${sets.map(set).join("")}${remOpen && x.m.length ? `<div class="rg">${x.m.map((b) => remBtn({ ...b, c: "" })).join("")}</div>` : ""}</div>`
        : ""
    }${x.q ? `<div class="rs"><p>${t(x.q)}</p></div>` : ""}<div class="rb">${more ? `<button class="mo" aria-expanded="${remOpen}">🎮<small>${esc(pick(T[remOpen ? "rem_less" : "rem_more"]))}</small></button>` : ""}${(x.mini && !remOpen ? [] : x.b).map(remBtn).join("")}</div>`,
  );
  document.body.style.setProperty("--rem", x.mini ? "0px" : el.offsetHeight + "px");
}

/* how much of the screen the closed strip takes up */
const remStrip = () => {
  const el = $("rem");
  if (!remX || remX.mini) return 0;
  return el.offsetHeight - el.querySelector(".rb").offsetTop + 8;
};

function remTap(e) {
  const b = e.target.closest("button");
  if (!b) return;
  ac();
  stayAwake();
  if (b.dataset.k == null) {
    remOpen = !remOpen;
    renderPhone();
    return;
  }
  /* the buttons just changed under the finger, or the last tap is still on its way */
  if (remWait || performance.now() - remAt < 450) return;
  remOpen = remOpen && !!remX.mini;
  phoneAct("rem", { k: b.dataset.k, s: remX.s });
  const w = (remWait = performance.now());
  setTimeout(() => {
    if (remWait !== w) return;
    remWait = 0;
    renderPhone();
  }, 1500);
  renderPhone();
}
