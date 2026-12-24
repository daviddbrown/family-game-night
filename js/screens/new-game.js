Object.assign(T, {
  n_title: ["Who's playing tonight?", "오늘 누가 하나요?"],
  n_sub: [
    "Everyone scans the code and types their name. You can edit names here too.",
    "모두 코드를 스캔하고 이름을 적으세요. 여기서 이름을 고칠 수도 있어요.",
  ],
  n_go: ["Next", "다음"],
  n_new: ["New game", "새 게임"],
  sp_big: ["GAME TIME!", "게임 시작!"],
});

/* ---------- new game: step 1 who's playing, step 2 pick a game ---------- */
let nstep = 1,
  nwIn = false,
  nwAdd = -1;
/* the theme song plays from the entrance until a game opens, and starts over if they take their time */
const songOn = () => {
  if (!TH) SND.theme();
};
/* big entrance: title drops in, then the player rows fly on while the theme starts */
function splash() {
  songOn();
  if (!TH) SND.start();
  if (RM.matches) return 0;
  const el = document.createElement("div");
  el.id = "splash";
  const w = main(T.sp_big);
  el.innerHTML = `<div class="in"><div class="em">${FEST() ? "🎄🎁🎅" : "🎲🏆🎉"}</div><div class="big">${[...w].map((c, k) => `<i style="--k:${k}">${esc(c)}</i>`).join("")}</div>${S.lang === "both" ? `<div class="sm">${esc(T.sp_big[0])}</div>` : ""}</div>`;
  const done = () => el.remove();
  el.onclick = done;
  el.onanimationend = (e) => {
    if (e.target === el && e.animationName === "spOut") done();
  };
  document.body.append(el);
  setTimeout(() => {
    if (el.isConnected) confetti(160);
  }, 1150);
  return 2.6;
}

R.new = () => {
  const dots = `<div class="dots"><i class="${nstep === 1 ? "on" : ""}"></i><i class="${nstep === 2 ? "on" : ""}"></i></div>`;
  if (nstep === 2) {
    $("view").innerHTML =
      `<div class="v wiz" style="max-width:1400px">${dots}<h1>${t("pick_first")}</h1><p class="wsub">${esc(tp("pick_hint"))}</p>${gamesGrid()}<button class="ghost big stepback" id="nback">← ${t("n_title")}</button></div>`;
    $("nback").onclick = () => {
      nstep = 1;
      R.new();
    };
    return;
  }
  const ent = nwIn;
  nwIn = false;
  const wait = ent ? splash() : 0;
  if (!ent) songOn();
  $("view").innerHTML =
    `<div class="v wiz dance" style="max-width:1300px">${dots}<h1>${t("n_title")}</h1><p class="wsub">${esc(tp("n_sub"))}</p>
  <div class="lobby"><div><div class="plist" id="plist">${S.players.map((p, i) => `<div class="nrow${ent || i === nwAdd ? " fly" : ""}" style="--c:${col(i)};--k:${ent ? i : 0};--w:${wait}s;--fx:${i % 2 ? "" : "-"}110vw"><button class="av" data-col="${i}" style="--c:${col(i)};--k:${i}" aria-label="colour">${ini(nm(i))}</button><input type="text" id="pn${i}" data-pn="${i}" maxlength="24" value="${esc(/^Player \d+$/.test(p.n) ? "" : p.n)}" placeholder="${esc(nm(i))}">${pst(i, 1)}<button class="x" data-delp="${i}" ${N() <= 2 ? "disabled" : ""} aria-label="${esc(tp("del"))}">×</button></div>`).join("")}</div>
  <div class="bar" style="margin-top:12px"><button class="gold" id="naddp" ${N() >= 8 ? "disabled" : ""}>+ ${t("s_addp")}</button></div>
  <div class="bar gobar"><button class="pri big xl" id="ngo">${t("n_go")}</button></div></div><aside class="panel join" data-join>${joinHTML()}</aside></div></div>`;
  nwAdd = -1;
  const pl = $("plist");
  pl.oninput = (e) => {
    const x = e.target;
    if (x.dataset.pn != null) {
      S.players[+x.dataset.pn].n = x.value;
      save();
      const a = x.parentNode.querySelector(".av");
      if (a) a.innerHTML = ini(nm(+x.dataset.pn));
    }
  };
  pl.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.col != null) {
      const p = S.players[+b.dataset.col];
      p.c = PAL[(PAL.indexOf(p.c) + 1) % PAL.length];
      save();
      SND.sparkle();
      R.new();
      return;
    }
    if (b.dataset.delp != null && N() > 2) {
      const i = +b.dataset.delp;
      dropPlayer(i);
      SND.leave();
      R.new();
    }
  };
  pl.onchange = (e) => {
    const x = e.target;
    if (x.dataset.pn != null && x.value.trim()) SND.name();
  };
  pl.onkeydown = (e) => {
    const x = e.target;
    if (e.key === "Enter" && x.dataset.pn != null) {
      e.preventDefault();
      const nx = $("pn" + (+x.dataset.pn + 1));
      if (nx) nx.focus();
      else x.blur();
    }
  };
  $("naddp").onclick = () => {
    if (N() >= 8) return;
    const used = S.players.map((p) => p.c);
    S.players.push({ n: "", c: PAL.find((c) => !used.includes(c)) || PAL[0], id: newId() });
    S.scores.push(0);
    S.lad = null;
    save();
    ac();
    SND.join();
    nwAdd = N() - 1;
    R.new();
    $("pn" + (N() - 1))?.focus();
  };
  $("ngo").onclick = () => {
    /* leftover “Player 4” rows nobody claimed don't play */ const on = phoneSet(),
      gone = S.players.map((p, i) => (blankP(p) && !on.has(i) ? i : -1)).filter((i) => i >= 0);
    if (N() - gone.length >= 2) for (const i of gone.reverse()) dropPlayer(i);
    newNight();
    nstep = 2;
    ac();
    SND.start();
    R.new();
  };
};
