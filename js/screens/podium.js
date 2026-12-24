Object.assign(T, {
  g_pod: ["Prize ceremony", "시상식"],
  d_pod: ["Reveal the final ranking.", "최종 순위를 발표해요."],
  pod_rev: ["Reveal the winners", "우승자 발표"],
  pod_again: ["Play again", "다시 하기"],
  pod_reset: ["Reset all scores", "점수 모두 초기화"],
  place: ["place", "등"],
  champ: ["Champion of the night", "오늘의 챔피언"],
  champs: ["Champions of the night", "오늘의 공동 챔피언"],
  champ0: ["Everyone ties at 0!", "모두 0점, 무승부!"],
  end_q: ["Finish the game and see who won?", "게임을 끝내고 우승자를 볼까요?"],
  pod_new: ["Start a new game", "새 게임 시작"],
});

Object.assign(HOW, {
  podium: [
    ["Press Reveal the winners.", "'우승자 발표'를 누르세요."],
    ["Places appear from last to first.", "꼴찌부터 1등까지 차례로 공개돼요."],
    [
      "If first place is a tie, play the quick tie breaker or share the crown.",
      "1등이 동점이면 짧은 결승전을 하거나 공동 우승을 하세요.",
    ],
    ["Then start a new game, or go Home.", "그다음 새 게임을 시작하거나 처음으로 가요."],
  ],
});

/* ---------- podium ---------- */
/* podPh: ready -> run -> (tie -> game) -> done. podTB holds the tied players in finishing order once the tie breaker is over */
let podPh = "ready",
  podTB = null,
  podTok = 0,
  tb = null;

function podReset() {
  podPh = "ready";
  podTB = null;
  podTok++;
  tb = null;
}

const podTied = () => {
  const m = Math.max(...S.scores);
  return S.scores.map((s, i) => (s === m ? i : -1)).filter((i) => i >= 0);
};

const podNames = (a) => a.map(nm).join(" & ");

function podWin(ws) {
  podPh = "done";
  S.night = false;
  S.over = true;
  const one = ws.length === 1,
    flat = !one && ws.length === N() && !S.scores.some((x) => x),
    tok = podTok;
  countWin(flat ? [] : ws);
  save();
  banner(
    t(flat ? "champ0" : one ? "champ" : "champs"),
    flat ? "🤝" : podNames(ws),
    flat ? "" : `${S.scores[ws[0]]} ${esc(pick(T.pts))}`,
    6500,
  );
  if (!one && !flat) $("banT").style.fontSize = "clamp(34px,5.5vw,100px)";
  if (!flat)
    say(
      one
        ? [`The champion of the night is ${nm(ws[0])}!`, `오늘의 챔피언은 ${nm(ws[0])}!`]
        : [
            `The champions of the night are ${ws.map(nm).join(" and ")}!`,
            `오늘의 공동 챔피언은 ${ws.map(nm).join(", ")}!`,
          ],
    );
  /* the big finish of the theme song */
  setTimeout(() => {
    if (view === "podium" && podPh === "done" && tok === podTok) theme(16);
  }, 2300);
}

R.podium = () => {
  if (podPh === "game" && tb) {
    tbDraw();
    return;
  }
  if (podPh === "run") {
    podPh = "ready";
    podTok++;
  }
  const rank = (i) =>
    1 + S.scores.filter((s) => s > S.scores[i]).length + (podTB?.includes(i) ? podTB.indexOf(i) : 0);
  const order = S.players.map((_, i) => i).sort((a, b) => rank(a) - rank(b)),
    open = podPh !== "ready",
    tied = podTied();
  const arr = order.slice(0, Math.min(N(), 5));
  const vis = [3, 1, 0, 2, 4].filter((k) => k < arr.length).map((k) => arr[k]);
  $("view").innerHTML = `<div class="v board"><div class="pod" id="pod">${vis
    .map((i) => {
      const r = rank(i),
        hgt = r === 1 ? 44 : r === 2 ? 34 : r === 3 ? 26 : 18;
      return `<div class="col${open ? "" : " hid"}" data-r="${r}" style="--c:${r === 1 ? "#ffc93c" : r === 2 ? "#cfd5de" : r === 3 ? "#d9894a" : col(i)};--h:${podPh === "tie" ? hgt * 0.72 : hgt}vh">${av(i)}<div class="nm">${esc(nm(i))}</div><div class="blk"><b>${r}</b><span>${S.scores[i]} ${esc(pick(T.pts))}</span></div></div>`;
    })
    .join("")}</div>
  ${
    N() > 5
      ? `<p class="hint" id="prest" ${open ? "" : "hidden"}>${order
          .slice(5)
          .map((i) => `${rank(i)}. ${esc(nm(i))} (${S.scores[i]})`)
          .join(" · ")}</p>`
      : ""
  }
  ${podPh === "tie" ? `<div class="tbm" style="text-align:center">🤝 ${esc(tp("tie_k"))}</div>` : ""}
  <div class="bar" id="pbar">${podPh === "ready" ? `<button class="gold big xl" id="prev">${t("pod_rev")}</button>` : podPh === "tie" ? `<button class="pri big xl" id="ptb">${t("tie_go")}</button><button class="big" id="psh">${t("tie_sh")}</button>` : `<button class="pri big" id="pnew">${t("pod_new")}</button><button class="gold big" id="pwins">🏆 ${t("wl")}</button><button class="big" data-go="home">${t("home")}</button>`}</div></div>`;
  $("pwins") && ($("pwins").onclick = () => showWins());
  $("pnew") &&
    ($("pnew").onclick = () => {
      nstep = 1;
      go("new");
    });
  $("psh") &&
    ($("psh").onclick = () => {
      ac();
      podWin(tied);
      R.podium();
    });
  $("ptb") &&
    ($("ptb").onclick = () => {
      ac();
      SND.start();
      tbStart(tied);
    });
  $("prev") &&
    ($("prev").onclick = async () => {
      ac();
      themeStop();
      $("prev").disabled = true;
      podPh = "run";
      const tok = ++podTok;
      const cols = [...document.querySelectorAll(".col")].sort((a, b) => b.dataset.r - a.dataset.r);
      /* everyone who shares a place is revealed together */
      for (const r of [...new Set(cols.map((c) => +c.dataset.r))]) {
        SND.drum(r === 1 ? 2 : 0.8);
        await new Promise((z) => setTimeout(z, r === 1 ? 2100 : 900));
        if (view !== "podium" || tok !== podTok) return;
        cols.filter((c) => +c.dataset.r === r).forEach((c) => c.classList.remove("hid"));
        if (r > 1) SND.ding();
      }
      if ($("prest")) $("prest").hidden = false;
      if (tied.length > 1) {
        podPh = "tie";
        SND.fan();
        confetti(80);
        say(["It's a tie for first place!", "공동 1등이에요!"]);
      } else podWin(tied);
      await new Promise((z) => setTimeout(z, 1300));
      if (view === "podium" && tok === podTok) R.podium();
    });
};
