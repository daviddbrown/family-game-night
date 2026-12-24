Object.assign(T, {
  wl: ["Win list", "우승 기록"],
  wl_sub: [
    "Every win of the whole visit. New games don't reset it.",
    "가족이 함께한 모든 우승이에요. 새 게임을 해도 지워지지 않아요.",
  ],
  wl_none: [
    "No wins yet. Finish a game to add the first one!",
    "아직 우승이 없어요. 게임을 끝내면 첫 우승이 기록돼요!",
  ],
  wl_fix: ["Fix the numbers", "숫자 고치기"],
  wl_ok: ["Done fixing", "고치기 끝"],
});

/* ---------- win list: one win per finished game, kept by name, never reset by a new game ---------- */
const winName = (i) => S.players[i].n.trim() || "Player " + (i + 1);

const winRow = (n) => S.wins.find((w) => w.n.toLowerCase() === n.toLowerCase());

const winsOf = (i) => winRow(winName(i))?.w || 0;

function addWin(n, c, d) {
  let w = winRow(n);
  if (!w) {
    if (d < 0) return;
    S.wins.push((w = { n, c, w: 0 }));
  }
  w.w = Math.max(0, w.w + d);
  if (d > 0) w.c = c;
}
/* revealing the same game again (after fixing a score, say) replaces its winner instead of adding another win */
function countWin(ws) {
  for (const n of S.won || []) addWin(n, PAL[0], -1);
  S.won = ws.map(winName);
  ws.forEach((i) => addWin(winName(i), col(i), 1));
}

function showWins(fix = false) {
  const rows = S.wins.filter((w) => w.w > 0).map((w) => ({ ...w }));
  S.players.forEach((p, i) => {
    const n = winName(i),
      r = rows.find((w) => w.n.toLowerCase() === n.toLowerCase());
    if (r) r.c = col(i);
    else if (!blankP(p) || fix) rows.push({ n, c: col(i), w: 0 });
  });
  rows.sort((a, b) => b.w - a.w);
  const any = rows.some((r) => r.w);
  $("modIn").innerHTML =
    `<div class="hw wl"><h2>🏆 ${t("wl")}</h2><p class="hint" style="margin:0">${B(T[any ? "wl_sub" : "wl_none"])}</p><ol>${rows.map((r, k) => `<li><b>${r.w ? 1 + rows.filter((x) => x.w > r.w).length : "–"}</b><span class="av" style="--c:${r.c}">${ini(r.n)}</span><span class="nm">${esc(r.n)}</span>${fix ? `<button data-w="-1" data-k="${k}" aria-label="minus" ${r.w ? "" : "disabled"}>−</button>` : ""}<strong>${r.w}</strong>${fix ? `<button data-w="1" data-k="${k}" aria-label="plus">+</button>` : ""}</li>`).join("")}</ol><div class="bar">${fix ? `<button class="big" id="wlzero">${t("s_zero")}</button>` : ""}<button class="big" id="wlfix">${t(fix ? "wl_ok" : "wl_fix")}</button><button class="pri big" id="wlok">${t("got")}</button></div></div>`;
  $("mod").hidden = false;
  $("wlok").onclick = () => {
    modHide();
    if (view === "home") R.home();
  };
  $("wlfix").onclick = () => showWins(!fix);
  $("wlzero") && ($("wlzero").onclick = () => ask("c_zero", zeroAll, true));
  if (!fix) $("wlok").focus();
  $("modIn")
    .querySelectorAll("[data-w]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          const r = rows[+b.dataset.k];
          addWin(r.n, r.c, +b.dataset.w);
          save();
          SND.tock();
          showWins(true);
        }),
    );
}
