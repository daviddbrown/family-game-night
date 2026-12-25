Object.assign(T, {
  n_go: ["Next", "다음"],
  n_new: ["New game", "새 게임"],
});

/* ---------- pick the first game: where the opening show ends ---------- */
/* the theme song plays until a game opens, and starts over if they take their time */
const songOn = () => {
  if (!TH || TH.song === HOMESONG) SND.theme();
};

R.new = () => {
  songOn();
  $("view").innerHTML =
    `<div class="v homev wiz" style="max-width:none"><h1>${t("pick_first")}</h1><p class="wsub">${esc(tp("pick_hint"))}</p>${gamesGrid()}</div>`;
};
