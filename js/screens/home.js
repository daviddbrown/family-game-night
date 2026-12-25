Object.assign(T, {
  title: ["Family Game Night", "가족 게임의 밤"],
  sub: ["Tonight's prizes are on the line", "오늘 밤, 상품을 걸고 한판 승부!"],
  tot: ["Tonight's total", "오늘의 총점"],
  tot_sub: ["Points from every game add up here", "모든 게임의 점수가 여기에 더해져요"],
  pick_game: ["Pick a game", "게임 고르기"],
  pick_first: ["What should we play first?", "먼저 무슨 게임을 할까요?"],
  pick_hint: [
    "Tap a game to start. You can always come back with the Home button.",
    "게임을 누르면 시작해요. 언제든 '처음으로' 버튼으로 돌아올 수 있어요.",
  ],
  c_new: [
    "Start a new game? Scores go back to 0, and this game won't add to the win list. To count it, press Finish first.",
    "새 게임을 시작할까요? 점수가 0이 되고 이번 게임은 우승 기록에 안 들어가요. 기록하려면 먼저 '게임 끝내기'를 누르세요.",
  ],
});

/* ---------- home ---------- */
const ART = {
  pixel: `<svg viewBox="0 0 160 80"><rect x="44" y="4" width="72" height="72" rx="8" fill="#fff5ea"/>${[
    ["#2ed47a", "#3d8bff", "#3d8bff", "#2ed47a"],
    ["#3d8bff", "#ffc93c", "#ff4d5e", "#3d8bff"],
    ["#2ed47a", "#ff4d5e", "#ffc93c", "#2ed47a"],
    ["#16a35a", "#16a35a", "#16a35a", "#16a35a"],
  ]
    .map((r, y) =>
      r
        .map((c, x) => `<rect x="${50 + x * 15}" y="${10 + y * 15}" width="15" height="15" fill="${c}"/>`)
        .join(""),
    )
    .join(
      "",
    )}<circle cx="122" cy="16" r="13" fill="#ffc93c"/><text x="122" y="22" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="18" fill="#14070a">?</text></svg>`,
  ladder: `<svg viewBox="0 0 160 80"><g stroke="#fff5ea" stroke-width="4" stroke-linecap="round" opacity=".9"><path d="M30 8v64M65 8v64M100 8v64M135 8v64M30 22h35M65 40h35M100 28h35M30 56h35M100 60h35"/></g><path d="M65 8v14h-35v34h35v16" fill="none" stroke="#ffc93c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="65" cy="8" r="7" fill="#ffc93c"/></svg>`,
  wheel: `<svg viewBox="0 0 160 80"><g transform="translate(80 42)"><circle r="36" fill="#14070a"/>${[
    0, 1, 2, 3, 4, 5,
  ]
    .map((k) => {
      const a = (k * 60 * Math.PI) / 180,
        b = ((k + 1) * 60 * Math.PI) / 180;
      return `<path d="M0 0L${(33 * Math.sin(a)).toFixed(1)} ${(-33 * Math.cos(a)).toFixed(1)}A33 33 0 0 1 ${(33 * Math.sin(b)).toFixed(1)} ${(-33 * Math.cos(b)).toFixed(1)}Z" fill="${["#e8283c", "#ffc93c", "#2f6fe0", "#fff5ea", "#16a35a", "#ff8a3d"][k]}"/>`;
    })
    .join(
      "",
    )}<circle r="7" fill="#14070a" stroke="#fff" stroke-width="2"/></g><path d="M72 0h16l-8 14z" fill="#fff5ea"/></svg>`,
  trivia: `<svg viewBox="0 0 160 80"><rect x="34" y="4" width="92" height="34" rx="8" fill="#fff5ea"/><text x="80" y="31" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="28" fill="#a3162a">?</text>${OPC.map((c, k) => `<rect x="${k % 2 ? 84 : 30}" y="${k < 2 ? 44 : 62}" width="46" height="14" rx="4" fill="${c}"/>`).join("")}</svg>`,
  charades: `<svg viewBox="0 0 160 80"><circle cx="58" cy="16" r="9" fill="#ffc93c"/><path d="M58 26v24M58 32l-16-12M58 32l18-8M58 50l-12 22M58 50l12 22" stroke="#ffc93c" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="116" cy="42" r="24" fill="none" stroke="#fff5ea" stroke-width="5"/><path d="M116 42V26M116 42l10 6" stroke="#ff4d5e" stroke-width="5" stroke-linecap="round"/><path d="M110 12h12" stroke="#fff5ea" stroke-width="5" stroke-linecap="round"/></svg>`,
  live: `<svg viewBox="0 0 160 80"><rect x="18" y="6" width="34" height="62" rx="7" fill="#fff5ea"/><rect x="23" y="14" width="24" height="42" rx="3" fill="#e8283c"/><text x="35" y="42" text-anchor="middle" font-family="Black Han Sans,sans-serif" font-size="18" fill="#fff">7</text><rect x="62" y="10" width="80" height="50" rx="6" fill="#14070a" stroke="#ffc93c" stroke-width="3"/><g font-family="Black Han Sans,sans-serif" font-size="15" fill="#ffc93c" text-anchor="middle"><text x="82" y="40">?</text><text x="102" y="40">?</text><text x="122" y="40">?</text></g><path d="M90 66h24" stroke="#ffc93c" stroke-width="4" stroke-linecap="round"/></svg>`,
  podium: `<svg viewBox="0 0 160 80"><rect x="62" y="30" width="36" height="46" fill="#ffc93c"/><rect x="26" y="44" width="36" height="32" fill="#c9ced6"/><rect x="98" y="54" width="36" height="22" fill="#d9894a"/><path d="M80 4l5 10 11 1-8 7 2 11-10-6-10 6 2-11-8-7 11-1z" fill="#fff5ea"/></svg>`,
};

function gamesGrid() {
  const G = [
    ["ladder", "#3a0c16"],
    ["wheel", "#0d2147"],
    ["trivia", "#3a1606"],
    ["pixel", "#0b2e1c"],
    ["live", "#1d0b2c", 1],
    ["podium", "#2e2405", 1],
  ];
  return `<div class="games">${G.map(([k, g, w]) => `<button class="gc${w ? " wide" : ""}" data-go="${k}" style="--g:${g}"><div class="art">${ART[k]}</div><div class="tx"><h3>${t(k === "podium" ? "g_pod" : "g_" + k)}</h3><p>${esc(pick(T["d_" + (k === "podium" ? "pod" : k)]))}</p></div></button>`).join("")}</div>`;
}

const miniScores = () =>
  `<div class="mini">${S.players.map((_, i) => `<span class="m">${av(i)}${esc(nm(i))} <b>${S.scores[i]}</b>${winsOf(i) ? `<i class="wn">🏆${winsOf(i)}</i>` : ""}</span>`).join("")}</div>`;

/* the welcome song, turned down, goes round and round on Home and in Settings. A theme song still playing from
   the opening show finishes first */
const HOMESONG = { ...WELCOMESONG, v: 0.4 };

function homeSong() {
  if ((view === "home" || view === "setup") && S.sound && !TH && AC?.state === "running") theme(0, HOMESONG);
}
/* browsers keep a page silent until the first click or key. The short wait lets a click that opens a game do so first */
for (const n of ["click", "keydown"])
  addEventListener(n, () => {
    if ((view !== "home" && view !== "setup") || TH) return;
    ac()
      ?.resume()
      .then(
        () => setTimeout(homeSong, 150),
        () => {},
      );
  });

R.home = () => {
  homeSong();
  const prog = inProgress();
  $("view").innerHTML =
    `<div class="v homev"><section class="tonight${prog ? " on" : ""}"><div class="ch">${B(T.tot)}<small>${esc(tp("tot_sub"))}</small></div>${miniScores()}<div class="bar"><button id="hwins">🏆 ${t("wl")}</button><button id="hpl"${S.players.every(blankP) ? ' class="gold"' : ""}>👥 ${t("s_players")}</button><button id="hnew"${prog ? "" : ' class="pri"'}>▶ ${t("n_new")}</button>${prog ? `<button class="gold" id="hend">🏁 ${t("end")}</button>` : ""}</div></section>${gamesGrid()}</div>`;
  $("hwins").onclick = () => showWins();
  $("hpl").onclick = () => {
    stab = "players";
    go("setup");
  };
  /* the welcome screen, then the opening show. Scores go back to 0 when the show starts */
  $("hnew").onclick = () => {
    ac();
    const open = () => {
      rvOk = true;
      go("reveal");
    };
    if (pointsAtRisk()) ask("c_new", open, true);
    else open();
  };
  $("hend") && ($("hend").onclick = () => go("podium"));
};

$("view").addEventListener("click", (e) => {
  const b = e.target.closest("[data-go]");
  if (b) {
    ac();
    SND.whoosh();
    go(b.dataset.go);
  }
});
