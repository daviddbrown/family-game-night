Object.assign(T, {
  rv_begin: ["Let the games begin!", "게임을 시작하겠습니다!"],
  rv_music: ["Click anywhere for the music", "화면을 누르면 음악이 나와요"],
  rv_noshow: ["Skip the show", "오프닝 건너뛰기"],
  rv_skip: ["Skip", "건너뛰기"],
  rv_keys: ["Space: next step", "스페이스: 다음 장면"],
  rv_shh: ["Something is in the box…", "상자 안에 뭔가 있어요…"],
  rv_inph: ["He's hiding in your phones!", "그린치가 여러분 폰에 숨었어요!"],
  rv_s1: ["Scan the code", "코드 스캔"],
  rv_s2: ["Tap your name", "내 이름 누르기"],
  rv_s3: ["Press I'm ready", "준비 완료 누르기"],
  rv_w0: ["Waiting for a phone", "폰을 기다려요"],
  rv_w1: ["Now press I'm ready", "준비 완료를 누르세요"],
  rv_w2: ["Ready!", "준비 완료!"],
  rv_w3: ["Joined!", "참가 완료!"],
  rv_nobody: ["Scan, type your name, and it pops up here", "스캔하고 이름을 적으면 여기에 나와요"],
  rv_catch: ["Catch him!", "잡으러 가자!"],
  rv_ready: ["I'M READY", "준비 완료!"],
  rv_ready2: ["Turn your sound UP, then press the button", "소리를 크게 켜고 버튼을 누르세요"],
  rv_set: ["Hear him giggle? Hold on tight!", "킥킥 소리 들려요? 폰을 꼭 쥐고 계세요!"],
  rv_mute: [
    "No giggle? Turn off silent mode, turn the sound up and tap here",
    "안 들려요? 무음 모드를 끄고 소리를 키운 다음 여기를 누르세요",
  ],
  rv_soon: ["The show is about to start!", "곧 쇼가 시작돼요!"],
  rv_look: ["Look at the TV", "TV를 보세요"],
  rv_mine: ["MINE! All mine!", "내 거야! 다 내 거!"],
  rv_letters: ["I'll take these letters too!", "이 글자도 내가 가져간다!"],
  rv_bye: ["You'll never catch me… OUT THERE!", "날 잡아 보시지… 화면 밖에서!"],
  rv_out: ["He got out.", "그린치가 밖으로 나갔어요."],
  rv_quiet: ["Shh… listen to your phones", "쉿… 폰에 귀를 기울이세요"],
  rv_hunt: ["He's in somebody's phone!", "누군가의 폰 속에 있어요!"],
  rv_in: ["He's in {n}'s phone! Tap him!", "{n}님 폰에 있어요! 빨리 눌러요!"],
  rv_ontv: ["He's got {n}'s present! Click him!", "{n}님 선물을 들고 있어요! 클릭!"],
  rv_got: ["{n} got a present back!", "{n}님이 선물을 되찾았어요!"],
  rv_nothere: ["Not in here… listen!", "여긴 없어요… 들어 보세요!"],
  rv_get: ["GET HIM!", "잡아라!"],
  rv_yes: ["You got it back!", "선물을 되찾았어요!"],
  rv_dark: ["Bah! I still have the GAME. And I love the dark!", "흥! 게임은 아직 내 거야. 난 어둠이 좋아!"],
  rv_light: ["Point your phones at the TV and HOLD!", "폰을 TV로 향하고 꾹 누르세요!"],
  rv_hold: ["HOLD", "꾹!"],
  rv_more: ["EVERYBODY! Don't let go!", "모두 다 같이! 손 떼지 마세요!"],
  rv_you: ["This is you", "바로 당신!"],
  rv_fine: ["Fine… can I play too?", "쳇… 나도 끼워 줄래?"],
  rv_play: ["LET'S PLAY!", "시작하자!"],
});
/* these take turns under the button while everyone sits down. The Grinch peeks out on the last one */
const RV_TIPS = [
  ["The show is about to start!", "곧 시작해요!"],
  ["Grab a snack and a good seat", "간식 챙기고 편한 자리에 앉으세요"],
  ["Keep your phone close. You'll need it!", "폰을 가까이 두세요. 곧 필요해요!"],
  ["Phones on the home Wi-Fi, sound turned up", "폰은 집 와이파이에, 소리는 크게!"],
  ["Is someone looking at the presents…?", "누가 선물을 노리고 있는 것 같은데…?"],
];

/* ---------- the opening ----------
   New game opens it. title: a welcome screen with its own song, up for as long as people need to sit down.
   Then the show, part 1. join: the QR code, once he has escaped. Then part 2, and on to the first game.
   The Grinch robs the game on the TV, smashes out through the glass and hides in the family's phones. Each phone
   catches him once and throws its present back to the TV; then every phone shines on him together.
   The TV runs the show and tells the phones the phase (rvInfo). Every step also ends on a timer or the Space key,
   so a lost phone can never stop it, and players without a phone catch him on the TV. */
const RV_ROLES = [
  [
    ["The Secret Weapon", "비밀 병기"],
    ["Nobody sees it coming", "아무도 예상 못 해요"],
  ],
  [
    ["The Smiling Shark", "웃는 상어"],
    ["Smiles first. Wins second.", "먼저 웃고, 그다음 이겨요"],
  ],
  [
    ["The Comeback Champ", "역전의 명수"],
    ["Never count them out", "끝날 때까지 끝난 게 아니에요"],
  ],
  [
    ["The Lucky Charm", "행운의 부적"],
    ["Even the dice agree", "주사위도 편을 들어요"],
  ],
  [
    ["The Rule Expert", "규칙 박사"],
    ["Has read everything. Twice.", "규칙을 두 번 다 읽었어요"],
  ],
  [
    ["The Unstoppable", "무적의 도전자"],
    ["Do not stand in the way", "앞을 막지 마세요"],
  ],
  [
    ["The Snack Boss", "간식 대장"],
    ["Powered by cookies", "쿠키로 움직여요"],
  ],
  [
    ["The Wild Card", "예측 불가"],
    ["Anything could happen", "무슨 일이 일어날지 몰라요"],
  ],
];

let rv = null,
  rvReady = 0,
  rvOk = false,
  rvKey = "",
  rvTaps = 0;

const rvGift = (c) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="42" width="76" height="52" rx="5" fill="${esc(c)}"/><path d="M12 42h76v12H12z" fill="#000" opacity=".2"/><rect x="43" y="42" width="14" height="52" fill="#fff1dc"/><g class="lid"><rect x="6" y="28" width="88" height="19" rx="5" fill="${esc(c)}"/><rect x="43" y="28" width="14" height="19" fill="#fff1dc"/><path d="M50 28C40 4 16 8 24 21c4 6 16 7 26 7zM50 28c10-24 34-20 26-7-4 6-16 7-26 7z" fill="#ffc93c" stroke="#b77d0b" stroke-width="2"/></g></svg>`;

const RV_SACK = `<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M36 26C8 44 0 78 14 98c10 12 62 12 72 0 14-20 6-54-22-72z" fill="#d8213a" stroke="#33204f" stroke-width="5"/><path d="M30 8c12 8 28 8 40 0l-6 20H36z" fill="#fff1dc" stroke="#33204f" stroke-width="5" stroke-linejoin="round"/><path d="M34 28h32" stroke="#ffc93c" stroke-width="8" stroke-linecap="round"/><path d="M50 50l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#ffc93c"/></svg>`;

const rvCrack = () => {
  const L = [];
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * 6.283 + Math.random() * 0.2;
    let r = 3,
      d = `M${50 + Math.cos(a) * r} ${50 + Math.sin(a) * r}`;
    while (r < 95) {
      r += 8 + Math.random() * 14;
      const b = a + (Math.random() - 0.5) * 0.25;
      d += `L${(50 + Math.cos(b) * r).toFixed(1)} ${(50 + Math.sin(b) * r).toFixed(1)}`;
    }
    L.push(d);
  }
  for (const r of [9, 19, 33])
    L.push(
      Array.from({ length: 15 }, (_, k) => {
        const a = (k / 14) * 6.283,
          q = r * (0.85 + Math.random() * 0.3);
        return `${k ? "L" : "M"}${(50 + Math.cos(a) * q).toFixed(1)} ${(50 + Math.sin(a) * q).toFixed(1)}`;
      }).join(""),
    );
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${L.join("")}"/></svg>`;
};

const rvFill = (k, i) => T[k].map((x) => x.replace("{n}", nm(i)));

const rvWord = (p) =>
  p
    .split(" ")
    .map((w) => `<span>${[...w].map((c) => `<i>${esc(c)}</i>`).join("")}</span>`)
    .join(" ");

/* a snowy night for the welcome screen */
const RV_NIGHT = (() => {
  const pine = (x, y, k) =>
      `<path transform="translate(${x} ${y}) scale(${k})" d="M0-70 20-38H11L30-10H-30L-11-38H-20z" fill="#0c3a2c"/><path transform="translate(${x} ${y}) scale(${k})" d="M0-70 20-38 0-46-20-38zM11-38 30-10 0-20-30-10-11-38 0-30z" fill="#dbeaff" opacity=".85"/>`,
    stars = Array.from(
      { length: 60 },
      (_, k) =>
        `<circle cx="${(k * 197) % 1600}" cy="${(k * 83) % 430}" r="${1 + (k % 3) * 0.8}" opacity="${0.3 + (k % 5) * 0.14}"/>`,
    ).join("");
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="rvsky" x2="0" y2="1"><stop stop-color="#0a1238"/><stop offset=".6" stop-color="#2b2f73"/><stop offset="1" stop-color="#6d4b92"/></linearGradient><radialGradient id="rvmoon"><stop stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs>
  <path fill="url(#rvsky)" d="M0 0h1600v900H0z"/><g fill="#fff">${stars}</g><circle cx="1390" cy="170" r="190" fill="url(#rvmoon)"/><circle cx="1390" cy="170" r="62" fill="#fff3cf"/>
  <path d="M0 610q220-120 460-30t520-40 620 30v330H0z" fill="#4a5aa8"/>${[60, 150, 230, 1290, 1390, 1530].map((x, k) => pine(x, 610 + (k % 3) * 14, 0.9 + (k % 2) * 0.4)).join("")}
  <path d="M0 700q300-90 700-30t900-30v260H0z" fill="#9fb4ea"/>${[40, 330, 1220, 1480].map((x, k) => pine(x, 730 + (k % 2) * 16, 1.5 + (k % 2) * 0.5)).join("")}
  <path d="M0 770q400-60 800-22t800-22v174H0z" fill="#eef4ff"/><path d="M0 830q500-40 900-8t700-20v98H0z" fill="#d5e2fb"/></svg>`;
})();
/* who is in the show: everyone with a name or a phone. With nobody named yet, everyone */
const rvCast = () => {
  const on = phoneSet(),
    all = S.players.map((_, i) => i),
    c = all.filter((i) => on.has(i) || !blankP(S.players[i]));
  return c.length < 2 ? all : c;
};

function rvGifts(gone) {
  paint(
    $("rvGifts"),
    rv.cast
      .map(
        (i, k) =>
          `<div data-i="${i}" class="${gone ? "gone empty" : ""}${nm(i).length > 9 ? " long" : ""}" style="--c:${col(i)};--k:${k}"><span class="g">${rvGift(col(i))}</span><b>${blankP(S.players[i]) ? "&nbsp;" : esc(nm(i))}</b></div>`,
      )
      .join(""),
  );
}

R.reveal = () => {
  rvEnd();
  document.body.classList.add("rvon");
  $("view").innerHTML = `<div id="rv">
  <div class="rays"></div>${FEST() ? `<div class="night">${RV_NIGHT}</div>` : ""}<div class="spot"></div>
  <h1 id="rvT" class="${main(T.title).length > 12 ? "long" : ""}" aria-label="${esc(tp("title"))}">${rvWord(main(T.title))}${S.lang === "both" ? `<small>${rvWord(T.title[0])}</small>` : ""}</h1>
  <div id="rvGifts"></div>
  <div id="rvTip" aria-live="off"></div>
  <div id="rvBeams"></div>
  <div id="rvBox"><div class="eyes"></div>${rvGift("#d8213a")}</div>
  <div id="rvCrack" hidden></div>
  <section id="rvJoin" hidden><h2></h2><ol class="steps"></ol><div class="two"><div class="scan" data-join></div><ul></ul></div></section>
  <div id="rvBug" hidden><div class="say"></div><button data-quiet aria-label="The Grinch"><span class="sack">${RV_SACK}</span><span class="b"></span></button></div>
  <div id="rvCard" hidden></div>
  <div id="rvCap" aria-live="polite"></div>
  <div id="rvMeter" hidden><i></i></div>
  <div id="rvFlash"></div>
  <div id="rvMus">🔊 ${t("rv_music")}</div>
  <div class="ctl"><span>${esc(tp("rv_keys"))}</span><button id="rvSkip"></button><button id="rvSnd" aria-label="${esc(tp("sound"))}"></button><button id="rvFull" aria-label="${esc(tp("full"))}">⛶</button><button id="rvX" aria-label="${esc(tp("home"))}">×</button></div></div>`;
  $("rvT")
    .querySelectorAll("i")
    .forEach((el, k) => el.style.setProperty("--k", k));
  rv = {
    ph: "title",
    p: null,
    k: 0,
    run: (Date.now() % 1e8) + 1,
    cast: rvCast(),
    role: {},
    ready: new Set(),
    tm: 0,
    nudge: null,
    hit: false,
  };
  $("rvX").onclick = () => go("home");
  $("rvFull").onclick = () => $("bFull").click();
  $("rvSkip").onclick = rvSkip;
  $("rvSnd").onclick = () => {
    $("bSound").click();
    rvSndIcon();
  };
  $("rvBug").querySelector("button").onclick = () => {
    if (rv?.ph === "hunt" && rv.p == null) rvCaught();
  };
  stayAwake();
  rvSndIcon();
  rvStill();
  rvScene("title");
  rvGifts();
  rvButton("rv_begin", rvBegin);
  $("rvGo").focus({ preventScroll: true });
  let n = 0;
  const tip = () => {
    const k = n++ % RV_TIPS.length,
      el = document.createElement("b");
    el.innerHTML = B(RV_TIPS[k]);
    $("rvTip").replaceChildren(el);
    if (k === RV_TIPS.length - 1) rvPeek();
  };
  tip();
  rv.idle = setInterval(tip, 6000);
  rvSong();
};

function rvEnd() {
  document.body.classList.remove("rvon", "rvtitle");
  clearTimeout(rvStT);
  if (view !== "reveal") rvOk = false;
  if (!rv) return;
  clearInterval(rv.tm);
  clearInterval(rv.idle);
  if (view !== "new" || TH?.song !== MAINSONG) themeStop();
  rv = null;
}
/* the welcome song, or his sneaky tune while he hides and people join. Also called when the sound is switched on */
function rvSong() {
  const s = rv?.ph === "title" || (rv?.ph === "join" && rv.plain) ? WELCOMESONG : HIDESONG;
  if ((rv?.ph === "title" || rv?.ph === "join") && TH?.song !== s) theme(0, s);
}
/* browsers keep a page silent until the first click or key. Coming from New game there has been one already */
const rvSndIcon = () => {
  if ($("rvSnd")) $("rvSnd").textContent = S.sound ? "🔊" : "🔇";
  $("rv")?.classList.toggle("hush", !!S.sound && AC?.state !== "running");
};

for (const n of ["pointerdown", "keydown"])
  addEventListener(n, () => {
    if (view !== "reveal" || !rv) return;
    ac()
      ?.resume()
      .then(rvSndIcon, () => {});
    rvSong();
  });
/* the mouse and the small buttons in the corner disappear when nobody moves the mouse */
let rvStT = 0;

function rvStill() {
  clearTimeout(rvStT);
  $("rv")?.classList.remove("still");
  rvStT = setTimeout(() => $("rv")?.classList.add("still"), 3500);
}

addEventListener("pointermove", () => {
  if (rv && view === "reveal") rvStill();
});
/* a laptop drops the "stay awake" request whenever another window is on top */
document.addEventListener("visibilitychange", () => {
  if (view === "reveal" && !document.hidden) stayAwake();
});

/* two eyes come up behind one of the presents and sink again */
function rvPeek() {
  const g = $("rvGifts").querySelectorAll(".g"),
    el = document.createElement("div");
  $("rvPeek")?.remove();
  el.id = "rvPeek";
  el.innerHTML = '<div class="eyes"></div>';
  g[(Math.random() * g.length) | 0].append(el);
  const up = { transform: "translateY(-95%)" },
    down = { transform: "none" };
  rvAnim(el, [down, { ...up, offset: 0.12 }, { ...up, offset: 0.85 }, down], { duration: 4600 }).onfinish =
    () => el.remove();
  if (AC?.state === "running") SND.giggle(0.7);
}

function rvButton(k, f) {
  $("rvGo")?.remove();
  const b = document.createElement("button");
  b.className = "pri big xl";
  b.id = "rvGo";
  b.dataset.k = k;
  b.innerHTML = t(k);
  b.onclick = f;
  $("rv").append(b);
}
/* a clean stage: whatever was going on before, only what "cls" shows is there now */
function rvScene(cls, ph = cls) {
  clearInterval(rv.tm);
  clearInterval(rv.idle);
  rv.nudge = null;
  $("rv").className = cls + ($("rv").classList.contains("hush") ? " hush" : "");
  document.body.classList.toggle("rvtitle", ph === "title");
  $("rvGo")?.remove();
  for (const k of ["rvBug", "rvCrack", "rvCard", "rvMeter", "rvJoin"]) $(k).hidden = true;
  for (const el of [$("rvBug"), ...$("rvT").querySelectorAll("i"), ...$("rvGifts").querySelectorAll(".g")])
    el.getAnimations().forEach((a) => a instanceof CSSAnimation || a.cancel());
  $("rvBug").querySelector(".say").innerHTML = "";
  $("rvBeams").innerHTML = "";
  $("rvTip").innerHTML = "";
  $("rvPeek")?.remove();
  rvCap(null);
  $("rvSkip").innerHTML = "⏭ " + esc(pick(T[ph === "title" ? "rv_noshow" : "rv_skip"]));
  $("rvSkip").hidden = rv.plain || ph === "end";
  $("rvX").hidden = !["title", "join", "end"].includes(ph);
  rvPhase(ph);
}
/* stop the running part of the show. What it was waiting for never comes, because rv is a new object now */
function rvCut() {
  clearInterval(rv.tm);
  clearInterval(rv.idle);
  rv = { ...rv };
}
/* scores go back to 0 here, not on the button before, so looking at the welcome screen costs nothing */
function rvBegin() {
  const start = (f) => () => {
    if (rv?.ph !== "title") return;
    newNight();
    f();
  };
  return pointsAtRisk() && !rvOk ? ask("c_new", start(rvShow), true) : start(rvShow)();
}

function rvSkip() {
  const ph = rv.ph;
  if (ph === "title") {
    const f = () => {
      newNight();
      rvCut();
      rv.cast = rvCast();
      /* everybody already on their phones? Then there is nothing to wait for */
      if (rv.cast.every((i) => phoneSet().has(i))) return go("new");
      rv.plain = true;
      rvLobby();
    };
    return pointsAtRisk() && !rvOk ? ask("c_new", f, true) : f();
  }
  rvCut();
  themeStop(0.2);
  if (rv.part === 1) rvLobby();
  else rvFinish(true);
}

function rvPhase(ph, p = null) {
  rv.ph = ph;
  rv.p = p;
  pushPresence();
}
/* a wait ends on its timer, when "until" comes true, or on the Space key. If the show was closed it never ends,
   which stops the rest of the show */
function rvWait(ms, until) {
  const x = rv,
    t0 = performance.now();
  return new Promise((ok) => {
    const end = () => {
      clearInterval(x.tm);
      x.nudge = null;
      if (rv === x) ok();
    };
    clearInterval(x.tm);
    x.nudge = end;
    x.tm = setInterval(() => {
      if (performance.now() - t0 >= ms || (until && until())) end();
    }, 40);
  });
}

const rvCap = (p, cls = "") => {
  const el = $("rvCap");
  el.className = cls;
  paint(el, p ? `<b>${B(p)}</b>` : "");
};

const rvAnim = (el, k, o) => el.animate(k, { fill: "both", easing: "ease-in-out", ...o });

function rvBump(el, n = 1) {
  if (!el || RM.matches) return;
  el.animate(
    [0, -7, 6, -5, 4, 0].map((d) => ({
      transform: `translate(${d * n}px,${-Math.abs(d) * n}px) rotate(${d * 0.6 * n}deg)`,
    })),
    { duration: 420, composite: "add" },
  );
}

const rvMid = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};
/* the Grinch on the TV: x and y in percent of the screen, w in vh */
function rvBug(x, y, w, ms = 0, mood = "laugh") {
  const el = $("rvBug");
  el.hidden = false;
  el.style.transition = ms ? `left ${ms}ms, top ${ms}ms, width ${ms}ms` : "none";
  if (ms) el.offsetWidth;
  el.style.left = x + "%";
  el.style.top = y + "%";
  el.style.width = w + "vh";
  paint(el.querySelector(".b"), bugSvg(mood));
}

const rvSay = (p) => {
  const el = $("rvBug").querySelector(".say");
  el.innerHTML = p ? B(p) : "";
  if (p) SND.mumble(8);
};

function rvFlash(c = "#fff", ms = 900) {
  $("rvFlash").style.background = c;
  rvAnim($("rvFlash"), [{ opacity: RM.matches ? 0.3 : 1 }, { opacity: 0 }], {
    duration: ms,
    easing: "ease-out",
  });
}
/* pull something into the Grinch's sack, or (back) throw it out again to where it belongs */
function rvSuck(el, delay = 0, back = false) {
  el.getAnimations().forEach((a) => a.cancel());
  const [x, y] = rvMid(el),
    [bx, by] = back ? [innerWidth / 2, innerHeight * 0.45] : rvMid($("rvBug")),
    away = {
      transform: `translate(${bx - x}px,${by - y}px) rotate(${Math.random() * 720 - 360}deg) scale(0)`,
      opacity: 0,
    },
    here = { transform: "none", opacity: 1 };
  return rvAnim(el, back ? [away, here] : [here, away], {
    duration: back ? 900 : 480,
    delay,
    easing: back ? "cubic-bezier(.2,1.5,.4,1)" : "cubic-bezier(.6,-.3,.8,.6)",
  });
}

const rvSlot = (i) => $("rvGifts").querySelector(`[data-i="${i}"]`);

/* ---- join: he is out, and the code goes up. The host decides when everybody is in ---- */
function rvLobby() {
  rvScene(rv.plain ? "title join" : "off join", "join");
  rv.part = "join";
  $("rvJoin").hidden = false;
  $("rvJoin").querySelector("h2").innerHTML = t(rv.plain ? "j_title" : "rv_inph");
  $("rvJoin").querySelector(".steps").innerHTML = ["rv_s1", "rv_s2", "rv_s3"]
    .slice(0, rv.plain ? 2 : 3)
    .map((k) => `<li>${t(k)}</li>`)
    .join("");
  $("rvJoin").querySelector(".scan").innerHTML = joinHTML();
  $("rvJoin").querySelector("ul").onclick = (e) => {
    const r = e.target.closest("[data-rem]");
    if (r) remSet(r.dataset.rem === S.rem ? null : r.dataset.rem);
    const b = e.target.closest("[data-out]");
    if (!b || N() <= 2) return;
    dropPlayer(+b.dataset.out);
    SND.leave();
    rvUpd();
  };
  if (!rv.plain) {
    if (!$("rvCrack").innerHTML) $("rvCrack").innerHTML = rvCrack();
    $("rvCrack").hidden = false;
    rv.idle = setInterval(() => AC?.state === "running" && SND.giggle(), 16000);
  }
  rvButton(rv.plain ? "rv_play" : "rv_catch", rv.plain ? () => (rvBlanks(), go("new")) : rvHunt);
  rv.all = false;
  rvUpd();
  rvSong();
}
/* called whenever a phone comes, goes or gets ready */
function rvUpd() {
  if (rv?.ph === "title") {
    rv.cast = rvCast();
    rvGifts();
  }
  if (rv?.ph !== "join") return;
  const on = phoneSet(),
    who = S.players.map((_, i) => i).filter((i) => on.has(i) || !blankP(S.players[i])),
    st = (i) => (!on.has(i) ? 0 : rv.plain ? 3 : rv.ready.has(S.players[i].id) ? 2 : 1),
    ul = $("rvJoin").querySelector("ul");
  /* row by row, so only the one that changed moves */
  while (ul.children.length > Math.max(1, who.length)) ul.lastChild.remove();
  while (ul.children.length < Math.max(1, who.length)) ul.append(document.createElement("li"));
  if (!who.length) {
    ul.firstChild.className = "none";
    paint(ul.firstChild, t("rv_nobody"));
  }
  who.forEach((i, k) => {
    const li = ul.children[k],
      s = st(i);
    if (li.className !== "s" + s) li.className = "s" + s;
    li.style.setProperty("--c", col(i));
    paint(
      li,
      `<span class="g">${rvGift(col(i))}</span><div><b>${esc(nm(i))}</b><span>${B(T["rv_w" + s])}</span></div>${s ? `<button class="rm" data-rem="${esc(S.players[i].id)}" aria-pressed="${S.players[i].id === S.rem}" aria-label="${esc(tp("rem"))}" title="${esc(tp("rem"))}">🎮</button>` : ""}${s || N() <= 2 ? "" : `<button data-out="${i}" aria-label="${esc(tp("del"))}">×</button>`}`,
    );
  });
  ul.classList.toggle("many", who.length > 5);
  const ok = who.filter((i) => st(i) > 1).length,
    all = ok > 1 && ok === who.length;
  $("rvGo").classList.toggle("wait", !ok);
  $("rvGo").classList.toggle("go", all);
  if (all && !rv.all) {
    SND.allin();
    burst(60);
    burst(60);
  }
  rv.all = all;
}
/* leftover "Player 4" rows that nobody claimed don't play */
function rvBlanks() {
  const on = phoneSet(),
    gone = S.players.map((p, i) => (blankP(p) && !on.has(i) ? i : -1)).filter((i) => i >= 0);
  if (N() - gone.length >= 2) for (const i of gone.reverse()) dropPlayer(i);
}

function rvCaught() {
  if (rv && !rv.hit) {
    rv.hit = true;
    SND.ow();
  }
}
/* what a phone asks for */
function rvAct(i, a, v) {
  if (!rv) return;
  if (a === "rvok") {
    rv.ready.add(S.players[i].id);
    if (rv.ph === "join") SND.locked();
    rvUpd();
  } else if (a === "rvhit" && rv.ph === "hunt" && rv.p === i && rv.k === v) rvCaught();
}

const rvInfo = () =>
  rv && !rv.plain ? { g: "reveal", ph: rv.ph, p: rv.p, k: rv.k, run: rv.run, role: rv.role } : { g: "new" };

/* one step further, if anything gets stuck */
function rvStep() {
  if (rv.ph === "hunt" && !rv.hit) rvCaught();
  else rv.nudge?.();
}

addEventListener("keydown", (e) => {
  if (view !== "reveal" || !rv || ["title", "join", "end"].includes(rv.ph) || e.repeat) return;
  if (e.key === " " || e.key === "ArrowRight") {
    e.preventDefault();
    rvStep();
  }
});

async function rvShow() {
  const root = $("rv");
  rv.part = 1;
  /* the button punches in, the song stops and the lights go out */
  rv.cast = rvCast();
  themeStop(0.25);
  SND.start();
  rvFlash("#ffc93c", 700);
  $("rvGo").disabled = true;
  rvAnim($("rvGo"), [{ scale: 1 }, { scale: 1.25, offset: 0.3 }, { scale: 0 }], { duration: 500 });
  rvPhase("watch");
  await rvWait(900);
  rvScene("", "watch");
  rvGifts();
  rvStill();
  await rvWait(700);
  root.classList.add("boxed");
  rvAnim($("rvBox"), [{ transform: "translateY(-110vh) rotate(-14deg)" }, { transform: "none" }], {
    duration: 520,
    easing: "ease-in",
  });
  await rvWait(520);
  kick(0);
  SND.boom();
  rvBump(root, 1.5);
  await rvWait(900);
  rvCap(T.rv_shh);
  for (const n of [1, 1.6]) {
    SND.rumble(0.6);
    rvBump($("rvBox"), n);
    await rvWait(1100);
  }

  /* 1. the present opens, and for a moment it is a perfectly normal game */
  for (const n of [3, 2, 1]) {
    rvCap([String(n), String(n)], "count");
    kick(0);
    SND.tick();
    rvBump($("rvBox"), 4 - n + 1);
    await rvWait(850);
  }
  rvCap(null);
  root.classList.add("open", "bright");
  rvFlash();
  SND.fan();
  theme(1);
  confetti(200);
  await rvWait(4600);

  /* 2. the robbery */
  themeStop(0.05);
  osc(2600, 0.4, { type: "sawtooth", v: 0.14, slide: 160, att: 0.002, lp: 4000, rv: 0.1 });
  noise(0.4, { v: 0.4, type: "bandpass", f: 4000, fEnd: 300, q: 2 });
  root.classList.remove("bright");
  await rvWait(1100);
  rvBug(50, 130, 34);
  rvBug(50, 62, 34, 450);
  SND.boing();
  rvSay(T.rv_mine);
  await rvWait(1900);
  theme(TUNE.length);
  rvSay(null);
  for (const i of rv.cast) {
    const g = rvSlot(i),
      gx = (rvMid(g)[0] / innerWidth) * 100;
    rvBug(gx, 72, 28, 330);
    await rvWait(360);
    rvSuck(g.querySelector(".g"));
    g.classList.add("gone");
    SND.pop();
    await rvWait(230);
  }
  rvBug(50, 66, 36, 400);
  rvSay(T.rv_letters);
  await rvWait(900);
  const letters = [...$("rvT").querySelectorAll("i")];
  shuffle(letters).forEach((el, k) => {
    rvSuck(el, k * 55);
    osc(500 + k * 45, 0.12, { type: "triangle", v: 0.12, at: k * 0.055 + 0.35, slide: 1200 });
  });
  await rvWait(letters.length * 55 + 900);
  themeStop(0.3);
  rvSay(T.rv_bye);
  SND.giggle(0.9);
  await rvWait(2300);

  /* 3. he runs straight at the glass, and out */
  rvSay(null);
  SND.scurry(0.8);
  rvBug(50, 58, 20, 500);
  await rvWait(650);
  SND.whistle();
  rvBug(50, 50, 330, 420);
  await rvWait(400);
  $("rvBug").hidden = true;
  root.classList.add("off");
  $("rvCrack").innerHTML = rvCrack();
  $("rvCrack").hidden = false;
  rvFlash("#fff", 350);
  kick(0);
  crash(0, 0.4);
  for (let k = 0; k < 16; k++) bell(2200 + Math.random() * 3800, Math.random() * 0.9, 0.06, 0.6);
  rvBump(root, 4);
  rvPhase("lost");
  await rvWait(2600);
  rvCap(T.rv_out);
  await rvWait(2300);
  rvLobby();
}

async function rvHunt() {
  const root = $("rv");
  themeStop(0.4);
  SND.start();
  rvBlanks();
  const cast = (rv.cast = rvCast()),
    now = phoneSet();
  rv.role = {};
  shuffle(RV_ROLES.map((_, k) => k))
    .slice(0, cast.length)
    .forEach((r, k) => (rv.role[cast[k]] = r));
  rvScene("off open", "lost");
  rv.part = 2;
  rvGifts(true);
  $("rvCrack").hidden = false;
  rvStill();
  await rvWait(900);
  rvCap(T.rv_quiet);
  await rvWait(2400);

  /* 4. the hunt: phone to phone, with the players who have no phone in between */
  const ph = shuffle(cast.filter((i) => now.has(i))),
    tv = cast.filter((i) => !now.has(i)),
    last = ph.length > 1 ? [ph.pop()] : [];
  root.classList.add("hunt");
  for (const i of [...ph, ...tv, ...last]) await rvHop(i);
  await rvWait(700);

  /* 5. he comes back for the finale, and the phones become searchlights */
  rvPhase("watch");
  rvCap(null);
  root.classList.remove("hunt");
  rvBug(50, 140, 52, 0, "grump");
  rvBug(50, 56, 52, 700, "grump");
  SND.rumble(1);
  await rvWait(800);
  rvSay(T.rv_dark);
  SND.grump();
  await rvWait(3000);
  rvSay(null);
  await rvShine();

  /* 6. everything comes back. The theme's intro is timed so the title lands on its big hit */
  rvPhase("boom");
  $("rvMeter").hidden = true;
  $("rvBeams").innerHTML = "";
  rvCap(null);
  rvFlash("#fff", 1600);
  SND.boom();
  root.classList.remove("off");
  root.classList.add("bright");
  $("rvCrack").hidden = true;
  const bug = $("rvBug");
  rvAnim(
    bug,
    [
      { transform: "translate(-50%,-50%)" },
      { transform: "translate(60vw,-120vh) rotate(1400deg) scale(.3)" },
    ],
    { duration: 1300, easing: "ease-in" },
  );
  SND.whistle();
  theme();
  const letters = [...$("rvT").querySelectorAll("i")];
  letters.forEach((el, k) => rvSuck(el, 500 + (k / letters.length) * 3400, true));
  confetti(200);
  rv.idle = setInterval(() => rv && burst(), 800);
  await rvWait(5200);
  clearInterval(rv.idle);
  rvBump($("rvT"), 3);
  rvFlash("#ffc93c", 700);
  confetti(260);
  await rvWait(1700);

  /* 7. one bar of music for each player */
  root.classList.add("cards");
  for (const i of cast) {
    rvPhase("card", i);
    const [r, s] = RV_ROLES[rv.role[i]];
    $("rvCard").hidden = false;
    $("rvCard").innerHTML =
      `<div style="--c:${col(i)}"><div class="n">${esc(nm(i))}</div><div class="r">${B(r)}</div><div class="s">${B(s)}</div></div>`;
    burst(50);
    await rvWait(TH_BAR * (cast.length > 5 ? 1 : 2) * 1000);
  }
  $("rvCard").hidden = true;
  root.classList.remove("cards");

  rvFinish();
}

/* 8. even he wants to play */
async function rvFinish(cut) {
  rvScene("open bright end", "end");
  if (cut) {
    rvBlanks();
    theme(16);
    rvFlash("#ffc93c", 700);
    confetti(200);
  }
  rvBug(18, 130, 30, 0, "grump");
  rvBug(18, 80, 30, 700, "grump");
  rvButton("rv_play", () => go("new"));
  $("rvGo").focus({ preventScroll: true });
  await rvWait(800);
  rvSay(T.rv_fine);
}

async function rvHop(i) {
  const phone = phoneSet().has(i),
    slot = rvSlot(i);
  rv.k++;
  rv.hit = false;
  /* p stays empty for a catch on the TV, so no phone thinks he is there */
  rvPhase("hunt", phone ? i : null);
  const caught = () => rv.hit;
  if (phone) {
    rvCap(T.rv_hunt);
    SND.scurry(0.7);
    await rvWait(2400, caught);
    if (!rv.hit) {
      rvCap(rvFill("rv_in", i), "alert");
      slot.classList.add("here");
      await rvWait(11000, caught);
    }
  } else {
    rvCap(rvFill("rv_ontv", i), "alert");
    slot.classList.add("here");
    for (let k = 0; k < 5 && !rv.hit; k++) {
      rvBug(15 + Math.random() * 70, 28 + Math.random() * 25, 24, k ? 350 : 0);
      SND.giggle();
      await rvWait(1900, caught);
    }
    $("rvBug").hidden = true;
  }
  /* his time is up or he was hit: either way he drops the present */
  slot.classList.remove("here", "gone", "empty");
  const g = slot.querySelector(".g");
  g.getAnimations().forEach((a) => a.cancel());
  const [x] = rvMid(g);
  rvAnim(
    g,
    [
      { transform: `translate(${innerWidth / 2 - x}px,70vh) scale(3) rotate(-300deg)` },
      { transform: "translate(0,-22vh) scale(1.7) rotate(20deg)", offset: 0.7 },
      { transform: "none" },
    ],
    { duration: 900, easing: "ease-out" },
  );
  SND.whoosh();
  rvCap(rvFill("rv_got", i));
  await rvWait(800);
  SND.ding();
  burst(40);
  await rvWait(900);
}
/* every connected phone is a beam of light. It takes all of them; after a while whoever is left is enough */
async function rvShine() {
  rvPhase("hold");
  rvCap(T.rv_light, "alert");
  $("rvMeter").hidden = false;
  const bar = $("rvMeter").firstElementChild,
    key = "rvh" + rv.run,
    cast = rv.cast,
    x = rv,
    t0 = performance.now();
  $("rvBeams").innerHTML = cast
    .map((i, k) => {
      const px = (k + 0.5) / cast.length,
        dx = (0.5 - px) * innerWidth,
        dy = innerHeight * 0.52;
      return `<i data-b="${i}" style="--c:${col(i)};left:${px * 100}%;height:${Math.hypot(dx, dy) * 1.15}px;transform:translateX(-50%) rotate(${Math.atan2(dx, dy)}rad)"></i>`;
    })
    .join("");
  let q = 0,
    was = t0,
    step = 0,
    shake = 0;
  await rvWait(45000, () => {
    if (rv !== x) return true;
    const now = performance.now(),
      dt = (now - was) / 1000,
      on = cast.filter((i) => phoneSet().has(i)),
      a = phoneAns(key, (v) => v),
      auto = !on.length,
      lit = auto ? cast : on.filter((i) => a[i] === 1),
      all = lit.length >= on.length;
    was = now;
    q += lit.length ? (dt / 4.5) * (lit.length / (on.length || cast.length)) : -dt / 6;
    q = Math.max(0, Math.min(q, all || now - t0 > 22000 ? 1 : 0.8));
    if (q >= 0.79 && !all) rvCap(T.rv_more, "alert");
    bar.style.width = q * 100 + "%";
    for (const el of $("rvBeams").children) el.classList.toggle("on", lit.includes(+el.dataset.b));
    if (lit.length && now - step > 190) {
      step = now;
      osc(180 + 700 * q, 0.2, { type: "triangle", v: 0.1 + 0.1 * q, slide: 230 + 800 * q });
    }
    if (q > 0.05 && now - shake > 430) {
      shake = now;
      rvBump($("rvBug"), 0.5 + q * 3);
    }
    return q >= 1;
  });
}

/* ---------- the phone's side ---------- */
function rvPhone(st, tv) {
  const me = tv.p === myIdx,
    c = esc(st.pl[myIdx]?.c),
    k = [tv.run, tv.ph, tv.k, tv.p].join("/");
  if (k !== rvKey) {
    rvKey = k;
    rvTaps = 0;
    rvLight(false);
    if (AC) rvPhoneSound(tv, me);
  }
  const wrap = (cls, h) => `<div class="rvp ${cls}" style="--c:${c}">${h}</div>`;
  if (tv.ph === "title") return `<div class="wait" style="font-size:26px">🎁<br>${t("rv_soon")}</div>`;
  if (tv.ph === "join")
    return rvReady === tv.run
      ? `<div class="wait" style="font-size:26px;padding-bottom:10px">🤫<br>${t("rv_set")}</div><button data-rv="hear" data-quiet>🔊 ${t("rv_mute")}</button>`
      : `<p class="q">${t("rv_ready2")}</p><button class="pri big xl" data-rv="ok" data-quiet style="width:100%;min-height:200px;font-size:48px">${t("rv_ready")}</button>`;
  if (tv.ph === "hunt")
    return me
      ? wrap(
          "here",
          `<div class="t">${t("rv_get")}</div><button class="bug" data-rv="bug" data-quiet aria-label="The Grinch"><span>${bugSvg("laugh")}</span></button><div class="gift">${rvGift(c)}</div><div class="won">${t("rv_yes")}</div>`,
        )
      : wrap("dark", `<div class="eyes"></div><p>${t("rv_nothere")}</p>`);
  if (tv.ph === "hold")
    return wrap(
      "hold",
      `<button class="lamp" data-rvhold data-quiet>${t("rv_hold")}</button><p>${t("rv_light")}</p>`,
    );
  if (tv.ph === "boom") return wrap("boom", `<div class="gift">${rvGift(c)}</div>`);
  if (tv.ph === "card") {
    const r = RV_ROLES[tv.role?.[myIdx]];
    return me && r
      ? wrap("card", `<p>${t("rv_you")}</p><div class="t">${esc(st.pl[myIdx].n)}</div><p>${B(r[0])}</p>`)
      : wrap("dim", `<p>${t("rv_look")}</p>`);
  }
  if (tv.ph === "end") return `<div class="wait" style="font-size:26px">🎉<br>${t("rv_play")}</div>`;
  if (tv.ph === "lost") return wrap("dark lost", "");
  return wrap("dark", `<p>📺 ${t("rv_look")}</p>`);
}

function rvPhoneSound(tv, me) {
  if (tv.ph === "hunt" && me) {
    SND.boing();
    SND.giggle(0.4);
    SND.giggle(1.4);
    SND.scurry(3);
    navigator.vibrate?.([200, 80, 200, 80, 400]);
  } else if (tv.ph === "boom") {
    SND.fan();
    confetti(160);
    navigator.vibrate?.(600);
  } else if (tv.ph === "card" && me) SND.ding();
}

function rvTap(b) {
  const st = hostState(),
    p = b.closest(".rvp");
  if (b.dataset.rv !== "bug") {
    /* the giggle is the sound check */
    SND.giggle(0.25);
    if (b.dataset.rv === "hear") return;
    rvReady = st?.tv?.run;
    phoneAct("rvok", { v: 0 });
    renderPhone();
    return;
  }
  if (st?.tv?.ph !== "hunt" || rvTaps >= 3) return;
  rvTaps++;
  SND.ow();
  navigator.vibrate?.(60);
  if (rvTaps < 3) {
    /* always a clear jump away from the finger */
    const y = [22, 70, 34][rvTaps] + Math.random() * 8;
    b.style.left = (rvTaps % 2 ? 26 : 72) + "%";
    b.style.top = y + "%";
    return;
  }
  p.classList.add("got");
  SND.whoosh();
  phoneAct("rvhit", { v: st.tv.k });
}
/* press and hold: sent as this phone's answer, so letting go shows on the TV too */
let rvLit = false;

function rvLight(on) {
  if (on === rvLit) return;
  const st = hostState();
  rvLit = on;
  document.querySelector(".rvp.hold")?.classList.toggle("on", on);
  if (st?.tv?.ph !== "hold") return;
  myAns = { r: "rvh" + st.tv.run, v: on ? 1 : 0 };
  pushPresence();
  if (on) {
    ac();
    navigator.vibrate?.(80);
  }
}

addEventListener("pointerdown", (e) => {
  if (e.target.closest?.("[data-rvhold]")) rvLight(true);
});
for (const n of ["pointerup", "pointercancel", "blur"]) addEventListener(n, () => rvLight(false));
addEventListener("contextmenu", (e) => {
  if (e.target.closest?.(".rvp")) e.preventDefault();
});
