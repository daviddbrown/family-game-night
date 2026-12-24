Object.assign(T, {
  g_trivia: ["Trivia", "퀴즈"],
  d_trivia: ["Game-show questions with a countdown.", "카운트다운과 함께 퀴즈 대결!"],
  q: ["Question", "문제"],
  t_go: ["Start timer", "타이머 시작"],
  t_show: ["Reveal answer", "정답 공개"],
  t_next: ["Next question", "다음 문제"],
  t_prev: ["Back", "이전"],
  t_up: ["Time's up!", "시간 끝!"],
  t_off: ["No timer", "타이머 없음"],
  t_none: ["No questions yet. Add some in Setup.", "문제가 없어요. 설정에서 추가하세요."],
});

Object.assign(HOW, {
  trivia: [
    ["Read the question out loud.", "문제를 소리 내어 읽어 주세요."],
    [
      "Everyone answers on their phone, then the host presses Reveal answer. With a timer, it reveals by itself.",
      "모두 폰으로 답하면 진행자가 '정답 공개'를 눌러요. 타이머를 쓰면 자동으로 공개돼요.",
    ],
    ["Right answers get 1 point automatically.", "맞힌 사람은 자동으로 1점을 받아요."],
  ],
});

/* ---------- trivia ---------- */
let tShown = false,
  tR = Math.floor(Date.now() / 1000) % 1e8,
  tSnap = null,
  tRev = 0,
  tAw = new Set(),
  tLeft = 0,
  tTimer = 0;

const tNew = () => {
  tShown = false;
  tR++;
  tSnap = null;
  tAw = new Set();
};

const tAns = () => phoneAns("tq" + tR, (v) => ci(v, 0, 3));
/* questions without any text yet are skipped */
const goodQ = (q) => !!(q && (String(q.q[0] || "") + String(q.q[1] || "")).trim());

function tq() {
  const ok = S.qs.map((_, i) => i).filter((i) => goodQ(S.qs[i]));
  if (!ok.length) return null;
  if (!Array.isArray(S.qord) || S.qord.length !== ok.length || S.qord.some((x) => !ok.includes(x))) {
    S.qord = shuffle(ok);
    S.qi = 0;
    tNew();
  }
  S.qi = ci(S.qi, 0, ok.length - 1);
  return S.qs[S.qord[S.qi]];
}

R.trivia = () => {
  const q = tq();
  if (!q) {
    $("view").innerHTML =
      `<div class="v board"><p class="hint" style="font-size:24px;margin-top:10vh">${esc(tp("t_none"))}</p><div class="bar"><button class="pri big" data-go="setup">${t("g_setup")}</button></div></div>`;
    return;
  }
  const a = ci(q.a, 0, 3);
  $("view").innerHTML =
    `<div class="v board"><div class="qhead"><span>${esc(tp("q"))} <b>${S.qi + 1}</b> / ${S.qord.length}</span><span class="chips" id="tsec">${[0, 10, 20, 30].map((s) => `<button data-s="${s}" aria-pressed="${S.tsec === s}">${s ? s + " " + esc(pick(T.sec)) : esc(pick(T.t_off))}</button>`).join("")}</span></div>
  <div class="qcard"><p class="q">${B(q.q)}</p></div><div class="tbar" ${S.tsec ? "" : "hidden"}><i id="tbar"></i></div>
  <div class="opts" inert>${(q.o || [])
    .slice(0, 4)
    .map(
      (o, i) =>
        `<button class="opt${tShown ? (i === a ? " yes" : " no") : ""}" style="--oc:${OPC[i]}" data-o="${i}"><b>${"ABCD"[i]}</b><span>${B(o)}</span></button>`,
    )
    .join("")}</div>
  ${tShown ? "" : `<div class="inrow" id="tin"></div>`}<div class="award" id="taw" ${tShown ? "" : "hidden"}><span style="font-weight:700;color:var(--mute)">${esc(tp("fix_pts"))}</span>${S.players.map((_, i) => `<button class="aw" style="--c:${col(i)}" data-p="${i}" aria-pressed="${tAw.has(i)}">${av(i)}${esc(nm(i))}</button>`).join("")}</div>
  <div class="bar"><button id="tprev" ${S.qi ? "" : "disabled"}>${t("t_prev")}</button><span class="sp"></span>${S.tsec && !tShown ? `<button id="tgo">${t("t_go")}</button>` : ""}<button class="gold big" id="tshow" ${tShown ? "hidden" : ""}>${t("t_show")}</button><button class="pri big" id="tnext">${t("t_next")}</button></div></div>`;
  $("tsec").onclick = (e) => {
    const b = e.target.closest("[data-s]");
    if (!b) return;
    S.tsec = +b.dataset.s;
    save();
    stopTimers();
    R.trivia();
  };
  $("tshow").onclick = () => tReveal();
  $("tgo") && ($("tgo").onclick = tStart);
  inUpd();
  pushPresence();
  $("tnext").onclick = () => {
    S.qi++;
    if (S.qi >= S.qord.length) {
      S.qi = 0;
      S.qord = shuffle(S.qord);
    }
    stopTimers();
    tNew();
    humHide();
    save();
    SND.whoosh();
    R.trivia();
  };
  $("tprev").onclick = () => {
    S.qi = Math.max(0, S.qi - 1);
    stopTimers();
    tNew();
    humHide();
    save();
    R.trivia();
  };
  $("taw").onclick = (e) => {
    const b = e.target.closest("[data-p]");
    if (!b) return;
    const i = +b.dataset.p;
    if (tAw.has(i)) {
      tAw.delete(i);
      SND.tock();
      addPts(i, -1, true);
    } else {
      tAw.add(i);
      addPts(i, 1);
    }
    b.setAttribute("aria-pressed", tAw.has(i));
  };
};

function tStart() {
  ac();
  stopTimers();
  tLeft = S.tsec;
  const total = S.tsec;
  $("tgo").disabled = true;
  const bar = $("tbar");
  tTimer = setInterval(() => {
    tLeft -= 0.25;
    if (bar) bar.style.transform = `scaleX(${Math.max(0, tLeft / total)})`;
    if (Math.abs(tLeft - Math.round(tLeft)) < 0.01 && tLeft > 0) tLeft <= 5 ? SND.tock() : SND.tick();
    if (tLeft <= 0) {
      stopTimers();
      SND.buzz();
      toast(tp("t_up"));
      tReveal();
    }
  }, 250);
}
/* answers close when the drum roll starts, then right ones score by themselves */
function tReveal() {
  if (tShown || tRev) return;
  const q = tq();
  if (!q) return;
  stopTimers();
  ac();
  SND.drum(1.1);
  const bt = $("tshow");
  if (bt) bt.disabled = true;
  if ($("tgo")) $("tgo").disabled = true;
  tSnap = tAns();
  tRev = setTimeout(() => {
    tRev = 0;
    if (view !== "trivia") return;
    const a = ci(q.a, 0, 3),
      A = Object.entries(tSnap || {}),
      win = A.filter(([, v]) => v === a)
        .map(([i]) => +i)
        .filter((i) => i < N());
    tShown = true;
    for (const i of win) {
      tAw.add(i);
      addPts(i, 1, true);
    }
    SND.ding();
    if (win.length) {
      SND.fan();
      confetti(70);
    } else if (A.length) humbug("wrong", null, { quiet: true });
    const ot = q.o[a] || ["", ""];
    say([`The answer is ${"ABCD"[a]}: ${ot[0] || ot[1]}`, `정답은 ${"ABCD"[a]}, ${ot[1] || ot[0]}!`]);
    R.trivia();
  }, 1150);
  pushPresence();
}
