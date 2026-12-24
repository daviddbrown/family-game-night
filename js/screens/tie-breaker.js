Object.assign(T, {
  tie_k: ["It's a tie for first!", "공동 1등이에요!"],
  tie_go: ["Play the tie breaker", "결승전으로 정하기"],
  tie_sh: ["Share the crown", "공동 우승"],
  tb_t: ["Don't wake Santa!", "산타를 깨우지 마세요!"],
  tb_tc: ["Don't wake Grandpa!", "할아버지를 깨우지 마세요!"],
  tb_s: [
    "Take turns opening a present on your phone. Wake him up and you're out. Last one left wins!",
    "차례대로 폰에서 선물을 여세요. 깨우면 탈락! 마지막까지 남으면 우승!",
  ],
  tb_turn: ["{n}, pick a present!", "{n}, 선물을 고르세요!"],
  tb_ok: ["Phew… still asleep!", "휴… 아직 자요!"],
  tb_bad: ["HE'S AWAKE! {n} is out!", "깼다! {n} 탈락!"],
});

/* ---------- tie breaker: tied players take turns opening presents; one of them wakes Santa and that player is out ---------- */
const TBOK = ["🍪", "🍬", "🧦", "🧸", "🍫", "🔔", "🧣", "🍭", "🕯️", "🥛"];

function tbStart(players) {
  podPh = "game";
  tb = { all: players.slice(), alive: shuffle(players), out: [], turn: 0 };
  tbRound();
}
/* the number of presents is a multiple of the players left, so everyone has the same chance of waking him */
function tbRound() {
  const n = tb.alive.length,
    c = n * Math.max(1, Math.round(8 / n));
  tb.box = Array.from({ length: c }, () => null);
  tb.bad = (Math.random() * c) | 0;
  tb.st = "ask";
  tb.sus = -1;
  tbDraw();
}

function tbDraw() {
  const n = tb.box.length,
    p = tb.alive[tb.turn],
    fest = FEST(),
    up = tb.st === "bad",
    who = (x) => x.map((w) => w.replace("{n}", nm(p))),
    ti = T[fest ? "tb_t" : "tb_tc"];
  $("view").innerHTML =
    `<div class="v board tb${tb.seen ? " still" : ""}"><h1>${esc(main(ti))}${S.lang === "both" ? `<small>${esc(ti[0])}</small>` : ""}</h1><p class="hint" style="margin:0">${esc(tp("tb_s"))}</p>
  <div class="tbp">${tb.all.map((i) => `<span class="p${tb.out.includes(i) ? " out" : i === p ? " now" : ""}">${av(i)}${esc(nm(i))}</span>`).join("")}</div>
  <div class="tbs ${up ? "up" : tb.st === "ok" ? "stir" : ""}"><span class="f">${fest ? "🎅" : "👴"}</span><span class="z">${up ? "❗❗" : "💤"}</span></div>
  <div class="tbm" aria-live="polite">${esc(P(up ? who(T.tb_bad) : tb.st === "ok" ? T.tb_ok : who(T.tb_turn)))}</div>
  <div class="tbg" inert style="--c:${n > 8 ? Math.ceil(n / 2) : Math.min(n, n === 8 ? 4 : n)}">${tb.box.map((b, k) => `<button data-tb="${k}" class="${b ? "op" : ""}${b && k === tb.bad ? " bad" : ""}${tb.sus === k ? " sus" : ""}" ${b || tb.st !== "ask" ? "disabled" : ""} aria-label="${k + 1}">${b || "🎁"}</button>`).join("")}</div>${tb.st === "ask" ? `<div class="bar">${pst(p)}<button id="tbauto">⏭ ${t("auto_b")}</button></div>` : ""}</div>`;
  tb.seen = 1;
  $("tbauto") &&
    ($("tbauto").onclick = () => {
      if (tb?.st === "ask") tbPick(shuffle(tb.box.map((b, k) => (b ? -1 : k)).filter((k) => k >= 0))[0]);
    });
  pushPresence();
}

async function tbPick(k) {
  if (tb.box[k]) return;
  const G = tb,
    tok = podTok,
    nap = (ms) => new Promise((z) => setTimeout(z, ms)),
    live = () => tb === G && view === "podium" && tok === podTok;
  ac();
  G.st = "sus";
  G.sus = k;
  tbDraw();
  SND.drum(0.7);
  await nap(800);
  if (!live()) return;
  G.sus = -1;
  if (k !== G.bad) {
    G.st = "ok";
    G.box[k] = TBOK[(Math.random() * TBOK.length) | 0];
    SND.ding();
    tbDraw();
    await nap(1100);
    if (!live()) return;
    G.turn = (G.turn + 1) % G.alive.length;
    G.st = "ask";
    tbDraw();
    return;
  }
  const p = G.alive[G.turn];
  G.st = "bad";
  G.box[k] = "⏰";
  SND.oops();
  SND.buzz();
  tbDraw();
  say([`${nm(p)} is out!`, `${nm(p)} 탈락!`]);
  await nap(2600);
  if (!live()) return;
  G.out.unshift(p);
  G.alive.splice(G.turn, 1);
  if (G.turn >= G.alive.length) G.turn = 0;
  if (G.alive.length > 1) {
    tbRound();
    return;
  }
  podTB = [G.alive[0], ...G.out];
  tb = null;
  podWin([podTB[0]]);
  R.podium();
}
