const HOW = {};
/* ---------- router ---------- */
const VIEWS = [
  "home",
  "new",
  "reveal",
  "ladder",
  "wheel",
  "trivia",
  "pixel",
  "live",
  "podium",
  "setup",
  "play",
];

const TITLES = {
  new: "n_new",
  ladder: "g_ladder",
  wheel: "g_wheel",
  trivia: "g_trivia",
  pixel: "g_pixel",
  live: "g_live",
  podium: "g_pod",
  setup: "g_setup",
  play: "g_play",
};
/* modal helpers: one clear question, two big answers */
const modHide = () => {
  $("mod").hidden = true;
};
/* safe: for things that can't be undone, Enter means No */
function ask(qk, onYes, safe) {
  const mi = $("modIn");
  mi.dataset.q = qk;
  mi.innerHTML = `<div class="cf"><p class="q">${t(qk)}</p><div class="bar"><button class="big" id="cfn">${t("no")}</button><button class="pri big" id="cfy">${t("yes")}</button></div></div>`;
  $("mod").hidden = false;
  $("cfn").onclick = modHide;
  $("cfy").onclick = () => {
    modHide();
    onYes();
    if (performance.now() - sndT > 80) SND.yes();
  };
  $(safe ? "cfn" : "cfy").focus();
}

function help(v) {
  const st = HOW[v];
  if (!st) return;
  if (v === "pixel") pxPause(true);
  const mi = $("modIn");
  mi.innerHTML = `<div class="hw"><h2>${t(TITLES[v])}</h2><ol>${st.map((s, k) => `<li><b>${k + 1}</b><span>${B(s)}</span></li>`).join("")}</ol><button class="pri big" id="hwok" style="width:100%">${t("got")}</button></div>`;
  $("mod").hidden = false;
  $("hwok").onclick = modHide;
  $("hwok").focus();
}

const inProgress = () => S.night || (!S.over && S.scores.some((x) => x));
/* would starting a new game throw away points that aren't in the win list yet? */
const pointsAtRisk = () => inProgress() && S.scores.some((x) => x);
/* forget which answers were marked, so an old mark can't take points off a new score */
function clearMarks() {
  tNew();
  pxAw = new Map();
  pxLv = 0;
  if (pxPh !== "ready") {
    pxPh = "ready";
    pxR++;
    pxOpt = [];
  }
}

const freshH = () => Object.assign(defS().H, { r: (S.H?.r || 0) + 1 });

function newNight() {
  clearMarks();
  pxMix();
  pxNew();
  tGameNew();
  S.scores = S.scores.map(() => 0);
  S.lad = null;
  S.wout = [];
  S.H = freshH();
  S.night = true;
  S.over = false;
  S.won = null;
  save();
}
/* the full reset: scores, the game in progress and the win list. Players, prizes and questions stay */
function zeroAll() {
  celStop();
  newNight();
  S.night = false;
  S.wins = [];
  save();
  toast(tp("zeroed"));
  go("home");
}
/* a fresh start: also forgets the players and how far each game got. Everything typed in under Settings stays, and so do language, sound and theme */
function freshStart() {
  celStop();
  const d = defS();
  S.players = d.players.map((p) => ({ ...p, id: newId() }));
  S.scores = d.scores;
  newNight();
  S.night = false;
  S.wins = [];
  S.seen = {};
  S.qord = [];
  S.qi = 0;
  S.word = [];
  S.wi = 0;
  S.pxord = [];
  S.pxi = 0;
  S.pxsn = false;
  wTurn = 0;
  save();
  toast(tp("freshed"));
  go("home");
}

function dropPlayer(i) {
  S.players.splice(i, 1);
  S.scores.splice(i, 1);
  S.lad = null;
  S.H = freshH();
  clearMarks();
  save();
}

let view = "home";

function go(v) {
  if (location.hash !== "#" + v) location.hash = v;
  else route();
}

function route() {
  const pv = view;
  let h = location.hash.slice(1);
  const jm = /^play-([A-Za-z]{4})$/.exec(h);
  if (jm) {
    joinCode = jm[1].toUpperCase();
    h = "play";
  }
  view = VIEWS.includes(h) ? h : "home";
  if (view !== "play" && (PEERMODE || !["home", "setup"].includes(view))) {
    wasHost = true;
    try {
      sessionStorage.setItem("fgn26host", "1");
    } catch (e) {}
  }
  if (PEERMODE) {
    if (view !== "play") netHost();
    else if (view === "play" && joinCode) netJoin(joinCode);
  }
  stopTimers();
  undoHide();
  if (view === "podium" && pv !== "podium") podReset();
  else if (view !== "podium") podTok++;
  document.body.classList.toggle("phone", view === "play");
  if (pv === "reveal" && view !== "reveal") rvEnd();
  if (pv !== view) {
    menuOpen(false);
    humHide();
    $("ban").hidden = true;
    $("gnext")?.closest("#gift") && giftClose();
    if (!["home", "new", "setup"].includes(view)) themeStop();
  }
  if (view === "ladder" && pv !== "ladder") lstage = ladNext || "pick";
  ladNext = null;
  const titles = TITLES;
  $("gtitle").innerHTML = titles[view]
    ? S.lang === "both"
      ? esc(T[titles[view]][1]) + "<small>" + esc(T[titles[view]][0]) + "</small>"
      : esc(tp(titles[view]))
    : "";
  $("logo").hidden = view !== "home";
  $("bHome").hidden = view === "home" || (view === "play" && !!joinCode);
  $("bHelp").hidden = !HOW[view];
  $("bEnd").hidden = !SBV.has(view);
  modHide();
  R[view]();
  renderSB();
  joinTag();
  pushPresence();
  scrollTo(0, 0);
  if (HOW[view] && view !== "podium" && !S.seen[view]) {
    S.seen[view] = 1;
    save();
    help(view);
  }
}

const R = {};

function stopTimers() {
  clearInterval(pxT);
  clearTimeout(tRev);
  tRev = 0;
  tSnap = tShown ? tSnap : null;
  if (pxPh === "run") pxPh = "ready";
  clearInterval(tTimer);
  tTimer = 0;
  clearInterval(cTimer);
  cTimer = 0;
  if (ladAnim) {
    cancelAnimationFrame(ladAnim);
    ladAnim = null;
    ladBusy = false;
  }
}
