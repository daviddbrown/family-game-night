Object.assign(T, {
  g_play: ["Play on your phone", "폰으로 참여"],
  p_new: ["Not on the list? Type your name", "이름이 없나요? 여기에 적으세요"],
  p_new0: ["Type your name", "이름을 적으세요"],
  p_nameph: ["Your name", "내 이름"],
  p_full: [
    "To join with a new name, wait until this ladder or ceremony is over (8 players at most).",
    "새 이름으로 참가하려면 지금 사다리나 시상식이 끝날 때까지 기다리세요 (최대 8명).",
  ],
  p_in: ["You're in! The host is choosing a game.", "참가 완료! 진행자가 게임을 고르는 중이에요."],
  p_who: ["Tap your name", "내 이름을 누르세요"],
  p_wtv: ["Waiting for the TV to start…", "TV에서 시작하길 기다리는 중…"],
  p_wr: ["Waiting for the next round…", "다음 라운드를 기다리는 중…"],
  p_lock: ["Sent! You can change it until the reveal.", "제출 완료! 공개 전까지 바꿀 수 있어요."],
  p_off: [
    "Can't connect. Make sure you're signed in to Claude and the page was shared with you.",
    "연결할 수 없어요. Claude에 로그인했는지, 이 페이지를 공유받았는지 확인하세요.",
  ],
  p_sw: ["Not you?", "내가 아니에요?"],
  p_code: ["Enter the room code on the TV", "TV에 보이는 방 코드를 입력하세요"],
  p_join: ["Join", "참가"],
  p_nohost: [
    "Can't find the TV. Check the code and that the game is open on the TV.",
    "TV를 찾을 수 없어요. 코드를 확인하고 TV에 게임이 열려 있는지 확인하세요.",
  ],
  p_neterr: ["Connection problem. Trying again…", "연결 문제가 있어요. 다시 시도하는 중…"],
  p_chg: ["Change code", "코드 바꾸기"],
  tv_look: ["📺 Look at the TV!", "📺 TV를 보세요!"],
  tv_now: ["Now playing", "지금 하는 게임"],
  tv_turn: ["{n}'s turn", "{n}님 차례"],
  tv_your: ["Your turn!", "내 차례!"],
  p_tv: ["On the TV? Show the QR code instead", "TV 화면인가요? QR 코드 보기"],
  p_badcode: ["The code is 4 letters", "코드는 영어 글자 4개예요"],
});

/* phone view */
function hostState() {
  let best = null;
  for (const pe of peers) {
    const pr = pe.presence || {};
    if (
      pr.role === "host" &&
      pr.st &&
      typeof pr.st === "object" &&
      (!best || (+pr.st.t || 0) > (+best.t || 0))
    )
      best = pr.st;
  }
  return best;
}

R.play = () => {
  $("view").innerHTML = `<div class="v"><div class="ph" id="pv"></div></div>`;
  $("pv").onclick = phoneClick;
  renderPhone();
};
/* el._h is the page as last drawn: an update that changes nothing on this phone is not redrawn */
function renderPhone() {
  const el = $("pv");
  if (!el) return;
  const st = hostState(),
    was = el._h;
  el._h = null;
  el.style.zoom = "";
  remDraw(PEERMODE && (!joinCode || netState !== "on") ? null : st);
  if (PEERMODE && !joinCode) {
    el.innerHTML = `<p class="q">${t("p_code")}</p><input type="text" id="pcode" maxlength="4" autocapitalize="characters" autocomplete="off" style="font-family:var(--d);font-size:48px;text-align:center;letter-spacing:.3em;text-transform:uppercase;min-height:80px"><button class="pri big" id="pgo">${t("p_join")}</button><button class="ghost" data-go="live" style="margin-top:10px">📺 ${t("p_tv")}</button>`;
    $("pcode").focus();
    return;
  }
  if (PEERMODE && (!st || netState !== "on")) {
    el.innerHTML = `<div class="wait">${netState === "nohost" ? t("p_nohost") : netState === "err" ? t("p_neterr") : t("p_wtv")}</div><div class="bar"><button id="pcodechg">${t("p_chg")}</button></div>`;
    return;
  }
  if (!room) {
    el.innerHTML = `<p class="q">${t("g_play")}</p><div class="wait" style="font-size:20px">${roomTried ? esc(tp("p_off")) : "…"}</div>`;
    return;
  }
  if (!st || !Array.isArray(st.pl)) {
    el.innerHTML = `<div class="wait">${t("p_wtv")}</div>`;
    return;
  }
  const pl = st.pl.slice(0, 8);
  const k0 = pl.findIndex((p) => p && p.id === myId);
  myIdx = k0 < 0 ? null : k0;
  if (myIdx == null) {
    /* keep the name box alive while the list around it changes */
    if (!$("whoL")) {
      el.innerHTML = `<p class="q" id="whoQ">${t("p_who")}</p><div class="who" id="whoL"></div><div id="whoN"><p class="q"></p><div class="nm1"><input type="text" id="pname" maxlength="24" autocomplete="off" placeholder="${esc(tp("p_nameph"))}"><button class="pri big" id="pnew1">${t("p_join")}</button></div></div><p class="wait" id="whoF" style="font-size:18px;padding:6px 0">${esc(tp("p_full"))}</p>${PEERMODE ? `<div class="bar"><button id="pcodechg">${t("p_chg")}</button></div>` : ""}`;
    }
    $("whoN").hidden = !st.add;
    $("whoF").hidden = !!st.add;
    const named = pl.filter((p) => !/^(Player|참가자) \d+$/.test(p.n));
    $("whoQ").hidden = !named.length;
    $("whoN").className = named.length ? "more" : "";
    paint($("whoN").firstElementChild, t(named.length ? "p_new" : "p_new0"));
    const h = named
      .map(
        (p) =>
          `<button data-me="${esc(p.id)}" class="${p.on ? "tk" : ""}" style="--c:${esc(p.c)}"><span class="av" style="--c:${esc(p.c)}">${ini(p.n)}</span>${esc(p.n)}${p.on ? " ✓" : ""}</button>`,
      )
      .join("");
    if ($("whoL")._h !== h) {
      $("whoL")._h = h;
      $("whoL").innerHTML = h;
    }
    return;
  }
  phoneSounds(st);
  const me = pl[myIdx],
    g = LG[st.g] ? st.g : null,
    sc = Array.isArray(st.sc) ? +st.sc[myIdx] || 0 : 0;
  let h = `<div class="me" style="--c:${esc(me.c)}"><span class="av" style="--c:${esc(me.c)}">${ini(me.n)}</span><b>${esc(me.n)}</b><span class="d">${sc}</span><span>${esc(pick(T.pts))}</span></div>`;
  if (st.v && st.v !== "live") {
    h += tvPhone(st);
    h += `<div class="bar"><button id="psw">${t("p_sw")}</button></div>`;
    if (h !== was) el.innerHTML = h;
    el._h = h;
    phFit();
    return;
  }
  if (!g || st.ph === "idle")
    h += `<div class="wait">${g ? LG[g].e + " " + B(LG[g].n) + "<br>" : ""}${t("p_wr")}</div>${g ? stepsH(g) : ""}`;
  else if (st.ph === "ask") {
    const mine = myAns && myAns.r === st.r ? myAns.v : null;
    h += `<div class="d" style="color:var(--gold);font-size:24px">${LG[g].e} ${B(LG[g].n)}</div>${padHTML(st, myIdx, mine)}<div class="prule">${B(LG[g].d)}${ptsH(g)}</div>`;
  } else if (st.ph === "show") {
    const lp = st.G?.lp,
      a = lp?.A?.[myIdx];
    h +=
      a == null
        ? `<div class="wait">${t("tv_look")}</div>`
        : `<div class="res" style="font-size:56px;color:${a === lp.safe ? "var(--ok)" : "var(--mute)"}">${B(a === lp.safe ? ["Safe!", "안전!"] : ["Crack!", "와장창!"])}</div><p class="q">${B([`Safe steps: ${+st.G.at?.[myIdx] || 0}`, `안전한 걸음: ${+st.G.at?.[myIdx] || 0}`])}</p>`;
  } else {
    const r = Array.isArray(st.res) ? st.res.find((x) => Array.isArray(x) && x[0] === myIdx) : null,
      d = r ? +r[2] || 0 : 0;
    const pw = r && topOf(st.res).includes(myIdx);
    h += `${pw ? `<div class="q" style="color:var(--gold);font-size:clamp(38px,11vw,60px)">🏆 ${B(["You win!", "승리!"])}</div>` : ""}<div class="res" style="color:${d > 0 ? "var(--ok)" : "var(--mute)"}">${r ? (d > 0 ? "+" + d : "0") : "–"}</div><p class="q" style="font-size:24px">${Array.isArray(st.msg) ? B(st.msg) : ""}</p><div class="wait" style="padding:10px 0;font-size:20px">${t("p_wr")}</div>`;
  }
  h += `<div class="bar"><button id="psw">${t("p_sw")}</button></div>`;
  if (h !== was) el.innerHTML = h;
  el._h = h;
  phFit();
}
/* every answer has to be on the screen at once, or the lower ones lose time. Too long for this phone? Then all of it gets
   a little smaller. The remote's strip counts too */
function phFit() {
  const el = $("pv");
  el.style.zoom = "";
  const b = [...el.querySelectorAll("[data-ta],[data-pa],[data-act],[data-v]")].pop();
  if (!b || b.closest(".rvp")) return;
  const top = el.getBoundingClientRect().top,
    room = innerHeight - remStrip() - (top + scrollY) - 8,
    k = room / (b.getBoundingClientRect().bottom - top);
  if (k < 1) el.style.zoom = Math.max(0.65, k).toFixed(3);
}

for (const [on, ev] of [
  [window, "resize"],
  [document.fonts, "loadingdone"],
])
  on?.addEventListener(ev, () => {
    if (view === "play" && $("pv")) phFit();
  });
/* the phone cheers or groans once per result */
let phHeard = null;

function phoneSounds(st) {
  let key = "",
    d = 0;
  const tv = st.tv || {};
  if (st.v === "pixel" && tv.ph === "shown" && myAns?.r === "px" + tv.r) {
    key = "px" + tv.r;
    d = myAns.v === tv.ok ? 1 : -1;
  } else if (st.v === "trivia" && tv.ph === "shown" && myAns?.r === "tq" + tv.r) {
    key = "tq" + tv.r;
    d = myAns.v === tv.ok ? 1 : -1;
  } else if (!st.v || st.v === "live") {
    if (st.ph === "show" && st.G?.lp?.A?.[myIdx] != null) {
      key = "gl" + st.r;
      d = st.G.lp.A[myIdx] === st.G.lp.safe ? 1 : 0;
    }
    const r =
      st.ph === "over" && Array.isArray(st.res)
        ? st.res.find((x) => Array.isArray(x) && x[0] === myIdx)
        : null;
    if (r) {
      key = "lv" + st.g + st.r;
      d = +r[2] || 0;
    }
  }
  const first = phHeard === null;
  if (key === phHeard) return;
  phHeard = key;
  if (first || !key || !AC) return;
  if (d > 0) {
    SND.ding();
    if (key.startsWith("lv") && topOf(st.res).includes(myIdx)) {
      SND.fan();
      confetti(130);
    } else confetti(60);
  } else if (d < 0) {
    SND.oops();
    setTimeout(() => SND.grump(), 900);
  } else SND.tock();
}

const phBug = () => `<div class="phbug">${bugSvg("laugh")}</div>`;

function tvPhone(st) {
  const tv = st.tv || {},
    pn = (k) => st.pl?.[k]?.n || "?",
    ttl = TITLES[tv.g]
      ? `<div class="d" style="color:var(--gold);font-size:22px">${B(T[TITLES[tv.g]])}</div>`
      : "";
  const look = `<div class="wait" style="font-size:26px">${t("tv_look")}</div>`,
    turn = `<div class="res" style="font-size:44px;color:var(--gold)">${t("tv_your")}</div>`,
    others = `<p class="q">${esc(P(T.tv_turn.map((x) => x.replace("{n}", pn(tv.p)))))}</p>`;
  if (["home", "new", "setup"].includes(tv.g))
    return `<div class="wait" style="font-size:26px">🎉<br>${t(st.rem?.p === myId ? "rem_you" : "p_in")}</div>`;
  if (tv.g === "reveal") return rvPhone(st, tv);
  if (tv.g === "wheel") {
    if (tv.busy) return ttl + look;
    return tv.p === myIdx
      ? `${ttl}${turn}<button class="pri big xl" data-act="spin" style="width:100%;min-height:140px;font-size:48px">${t("w_spin")}</button>`
      : ttl + look + others;
  }
  if (tv.g === "tb") {
    if (tv.p !== myIdx || tv.ph !== "ask") return look + (tv.ph === "ask" ? others : "");
    return `${turn}<p class="q">${B(T.tb_turn.map((x) => x.replace("{n}", pn(tv.p))))}</p><div class="phtb">${(tv.box || []).map((b, j) => `<button data-act="tb" data-v="${j}" ${b ? "disabled" : ""} aria-label="${j + 1}">${b ? esc(b) : "🎁"}</button>`).join("")}</div>`;
  }
  if (tv.g === "trivia" && tv.o) {
    const mine = myAns && myAns.r === "tq" + tv.r ? myAns.v : null,
      sh = tv.ph === "shown";
    return `${ttl}<p class="q" style="font-size:24px">${B(tv.q)}</p><div class="phopts">${tv.o.map((o, j) => `<button data-ta="${j}" class="${sh ? (j === tv.ok ? "yes" : "no") : mine === j ? "on" : ""}" ${tv.ph !== "ask" ? "disabled" : ""}><b>${"ABCD"[j]}</b> <span>${B(o)}</span></button>`).join("")}</div>${sh ? (mine == null ? "" : `<p class="q">${mine === tv.ok ? "🎉 " + t("px_right") : t("px_wrong")}</p>${mine === tv.ok ? "" : phBug()}`) : mine != null ? `<p class="ok">${esc(tp("p_lock"))}</p>` : ""}`;
  }
  if (tv.g === "ladder") {
    if (tv.pop && tv.pop.i === myIdx)
      return `${ttl}<p class="q">${t("tv_landed")}</p><div class="res" style="font-size:38px;line-height:1.15">${B(tv.pop.title || ["", ""])}</div><button class="pri big" data-act="cont">▶ ${t(["ls_swapbtn", "g_cont"].includes(tv.pop.btn) ? tv.pop.btn : "g_next")}</button>`;
    if (tv.p === myIdx && !tv.pop && tv.k !== "end") {
      let h = ttl + turn;
      if (tv.k === "pick")
        h += `<p class="q">${B(T.pk_turn.map((x) => x.replace("{n}", pn(tv.p))))}</p><div class="phopts">${(tv.opts || []).map((o) => `<button data-act="pick" data-v="${+o.k}">🎁 <span>${B(o.t)}</span></button>`).join("")}</div>`;
      if (tv.k === "lane")
        h += `<p class="q">${t("tv_lane")}</p><div class="who">${(tv.free || []).map((c) => `<button data-act="lane" data-v="${c}">${esc(P(T.ls_lanew.map((w) => w + " " + (c + 1))))}</button>`).join("")}</div>`;
      if (tv.k === "add")
        h += `<p class="q">${t("tv_add")}</p><div class="who">${Array.from({ length: tv.nc || 0 }, (_, j) => `<button data-act="add" data-v="${j}" style="font-family:var(--d);font-size:34px">${j + 1}</button>`).join("")}</div><button data-act="skip">${t("ls_skip")}</button>`;
      if (tv.k === "swap")
        h += `<p class="q">${B(T.ls_swap.map((x) => x.replace("{n}", pn(tv.p))))}</p><div class="who">${(tv.sw || []).map((j) => `<button data-act="swap" data-v="${+j}" style="--c:${esc(st.pl[j]?.c)}"><span class="av" style="--c:${esc(st.pl[j]?.c)}">${ini(pn(j))}</span>${esc(pn(j))}</button>`).join("")}</div>`;
      if (tv.k === "go")
        h += `<button class="pri big xl" data-act="go" style="width:100%;min-height:120px;font-size:44px">▶ ${t("ls_gobtn")}</button>`;
      return h;
    }
    return `${ttl}${look}${tv.p != null && tv.k !== "end" ? others : ""}`;
  }
  if (tv.g === "pixel") {
    const mine = myAns && myAns.r === "px" + tv.r ? myAns.v : null;
    if (tv.ph === "run" || tv.ph === "shown") {
      let h = `${ttl}<p class="q">${tv.ph === "shown" ? (mine == null ? "" : mine === tv.ok ? "🎉 " + t("px_right") : t("px_wrong") + phBug()) : mine != null ? t("px_locked") : t("px_ans")}</p><div class="phopts six">`;
      h += (tv.opts || [])
        .map(
          (o, j) =>
            `<button data-pa="${j}" class="${tv.ph === "shown" ? (j === tv.ok ? "yes" : "no") : mine === j ? "on" : ""}" ${mine != null || tv.ph === "shown" ? "disabled" : ""}><b>${"ABCDEF"[j]}</b><span>${B(o)}</span></button>`,
        )
        .join("");
      return h + "</div>";
    }
    return `${ttl}${look}${tv.ph === "done" ? "" : `<p class="q">${t("px_ready")}</p>`}`;
  }
  return `${ttl}${look}`;
}

function phoneAct(a, x) {
  myAct = { id: Date.now() + "_" + Math.random().toString(36).slice(2, 7), a, ...x };
  SND.pop();
  pushPresence();
  clearTimeout(actTm);
  actTm = setTimeout(() => {
    myAct = null;
    pushPresence();
  }, 5000);
}
/* a phone that falls asleep drops out of the game, so ask it to stay on */
let wakeL = null;

function stayAwake() {
  if (wakeL && !wakeL.released) return;
  navigator.wakeLock?.request("screen").then(
    (w) => {
      wakeL = w;
    },
    () => {},
  );
}

function phoneClick(e) {
  const b = e.target.closest("button");
  if (!b) return;
  ac();
  stayAwake();
  if (b.dataset.rv) {
    rvTap(b);
    return;
  }
  if (b.dataset.act) {
    phoneAct(b.dataset.act, { v: +(b.dataset.v || 0) });
    b.disabled = true;
    $("pv")._h = null;
    return;
  }
  if (b.id === "pnew1") {
    const n = $("pname").value.trim();
    if (!n) {
      $("pname").focus();
      return;
    }
    setMe(newId());
    phoneAct("join", { n });
    return;
  }
  if (b.dataset.ta != null) {
    const st = hostState();
    if (st?.tv?.g !== "trivia" || st.tv.ph !== "ask") return;
    myAns = { r: "tq" + st.tv.r, v: +b.dataset.ta };
    SND.coin();
    pushPresence();
    renderPhone();
    return;
  }
  if (b.dataset.pa != null) {
    const st = hostState();
    if (!st?.tv || st.tv.ph !== "run") return;
    myAns = { r: "px" + st.tv.r, v: +b.dataset.pa };
    SND.coin();
    pushPresence();
    renderPhone();
    return;
  }
  if (b.id === "pgo") {
    const v = ($("pcode").value || "").trim().toUpperCase();
    if (/^[A-Z]{4}$/.test(v)) {
      SND.join();
      location.hash = "play-" + v;
    } else {
      toast(tp("p_badcode"));
      SND.tock();
      $("pcode").focus();
    }
    return;
  }
  if (b.id === "pcodechg") {
    if (NET) NET.close();
    NET = null;
    room = null;
    joinCode = "";
    location.hash = "play";
    renderPhone();
    return;
  }
  if (b.dataset.me != null) {
    setMe(b.dataset.me);
    SND.pop();
    pushPresence();
    renderPhone();
    return;
  }
  if (b.id === "psw") {
    setMe(null);
    myIdx = null;
    myAct = null;
    pushPresence();
    renderPhone();
    return;
  }
  const st = hostState();
  if (!st || st.ph !== "ask" || (st.v && st.v !== "live")) return;
  padClick(e, (v) => {
    myAns = { r: st.r, v };
    SND.coin();
    pushPresence();
    renderPhone();
  });
}
