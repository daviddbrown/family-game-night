Object.assign(T, {
  rv_open: ["The big opening", "오프닝 쇼"],
  rv_shh: ["Something is in the box…", "상자 안에 뭔가 있어요…"],
  rv_scan: ["Scan me. Ask no questions.", "일단 스캔하세요. 질문은 금지!"],
  rv_go: ["Open the present", "선물 열기"],
  rv_keys: ["Space moves the show along if anything gets stuck", "멈추면 스페이스 키로 넘어가요"],
  rv_ready: ["I'M READY", "준비 완료!"],
  rv_ready2: ["Turn your sound UP, then press the button", "소리를 크게 켜고 버튼을 누르세요"],
  rv_set: ["Hold on to your phone. Tell no one.", "폰을 꼭 쥐고 계세요. 비밀이에요."],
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

/* ---------- the opening show ----------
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
  rvReady = false,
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

R.reveal = () => {
  rvEnd();
  nstep = 1;
  document.body.classList.add("rvon");
  const both = S.lang === "both";
  $("view").innerHTML = `<div id="rv" class="lobby">
  <div class="rays"></div><div class="spot"></div>
  <h1 id="rvT" aria-label="${esc(tp("title"))}">${rvWord(main(T.title))}${both ? `<small>${rvWord(T.title[0])}</small>` : ""}</h1>
  <div id="rvGifts"></div>
  <div id="rvBeams"></div>
  <div id="rvBox"><div class="eyes"></div>${rvGift("#d8213a")}<div id="rvTags"></div></div>
  <aside id="rvJoin"><h2>${t("rv_scan")}</h2><div data-join>${joinHTML()}</div></aside>
  <div id="rvBug" hidden><div class="say"></div><button data-quiet aria-label="The Grinch"><span class="sack">${RV_SACK}</span><span class="b"></span></button></div>
  <div id="rvCrack" hidden></div>
  <div id="rvCard" hidden></div>
  <div id="rvCap" aria-live="polite">${t("rv_shh")}</div>
  <div id="rvMeter" hidden><i></i></div>
  <div id="rvFlash"></div>
  <div class="ctl"><span>${esc(tp("rv_keys"))}</span><button id="rvFull" aria-label="${esc(tp("full"))}">⛶</button><button id="rvX" aria-label="${esc(tp("home"))}">×</button></div>
  <button class="pri big xl" id="rvGo">🎁 ${t("rv_go")}</button></div>`;
  rv = {
    ph: "lobby",
    p: null,
    k: 0,
    run: Date.now() % 1e8,
    cast: [],
    role: {},
    ready: new Set(),
    tags: new Set(),
    tm: 0,
    nudge: null,
    hit: false,
  };
  $("rvX").onclick = () => go("home");
  $("rvFull").onclick = () => $("bFull").click();
  $("rvGo").onclick = rvStart;
  $("rvBug").querySelector("button").onclick = () => {
    if (rv?.ph === "hunt" && rv.p == null) rvCaught();
  };
  rv.idle = setInterval(() => {
    if (rv?.ph !== "lobby") return;
    rvBump($("rvBox"));
    if (!AC) return;
    if (Math.random() < 0.4) SND.giggle();
    else SND.rumble(0.5);
  }, 4200);
  rvUpd();
};

function rvEnd() {
  document.body.classList.remove("rvon");
  if (!rv) return;
  clearInterval(rv.tm);
  clearInterval(rv.idle);
  if (rv.ph !== "lobby" && view !== "new") themeStop();
  rv = null;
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

/* ---- lobby: a tag drops onto the present for every phone that joins, and lights up when they press ready ---- */
function rvUpd() {
  if (rv?.ph !== "lobby") return;
  const on = phoneSet();
  let k = 0;
  $("rvTags").innerHTML = S.players
    .map((p, i) => {
      if (!on.has(i)) return "";
      const isNew = !rv.tags.has(p.id);
      rv.tags.add(p.id);
      const a = k++;
      return `<span class="${isNew ? "new " : ""}${rv.ready.has(p.id) ? "ok" : ""}" style="--c:${col(i)};--r:${((a * 37) % 17) - 8}deg">${esc(nm(i))}${rv.ready.has(p.id) ? " ✓" : ""}</span>`;
    })
    .join("");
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
    if (rv.ph === "lobby") {
      SND.locked();
      rvBump($("rvBox"), 1.6);
    }
    rvUpd();
  } else if (a === "rvhit" && rv.ph === "hunt" && rv.p === i && rv.k === v) rvCaught();
}

const rvInfo = () =>
  rv ? { g: "reveal", ph: rv.ph, p: rv.p, k: rv.k, run: rv.run, role: rv.role } : { g: "home" };

addEventListener("keydown", (e) => {
  if (view !== "reveal" || !rv || rv.ph === "lobby" || rv.ph === "end" || e.repeat) return;
  if (e.key === " " || e.key === "ArrowRight") {
    e.preventDefault();
    if (rv.ph === "hunt" && !rv.hit) rvCaught();
    else rv.nudge?.();
  }
});

async function rvStart() {
  if (!rv || rv.ph !== "lobby") return;
  ac();
  clearInterval(rv.idle);
  const on = phoneSet();
  let cast = S.players.map((_, i) => i).filter((i) => on.has(i) || !blankP(S.players[i]));
  if (cast.length < 2) cast = S.players.map((_, i) => i);
  rv.cast = cast;
  shuffle(RV_ROLES.map((_, k) => k))
    .slice(0, cast.length)
    .forEach((r, k) => (rv.role[cast[k]] = r));
  const root = $("rv");
  root.classList.remove("lobby");
  $("rvGo").remove();
  $("rvJoin").remove();
  $("rvTags").innerHTML = "";
  $("rvGifts").innerHTML = cast
    .map(
      (i) =>
        `<div data-i="${i}" style="--c:${col(i)}"><span class="g">${rvGift(col(i))}</span><b>${esc(nm(i))}</b></div>`,
    )
    .join("");
  rvPhase("watch");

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
  for (const i of cast) {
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
  rvCap(T.rv_quiet);
  await rvWait(2200);

  /* 4. the hunt: phone to phone, with the players who have no phone in between */
  const now = phoneSet(),
    ph = shuffle(cast.filter((i) => now.has(i))),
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

  /* 8. even he wants to play */
  rvPhase("end");
  bug.getAnimations().forEach((a) => a.cancel());
  root.classList.add("end");
  rvBug(18, 130, 30, 0, "grump");
  rvBug(18, 80, 30, 700, "grump");
  await rvWait(800);
  rvSay(T.rv_fine);
  const b = document.createElement("button");
  b.className = "pri big xl";
  b.id = "rvGo";
  b.innerHTML = t("rv_play");
  b.onclick = () => go("new");
  root.append(b);
  b.focus({ preventScroll: true });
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
  slot.classList.remove("here", "gone");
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
  if (tv.ph === "lobby")
    return rvReady
      ? `<div class="wait" style="font-size:26px">🤫<br>${t("rv_set")}</div>`
      : `<p class="q">${t("rv_ready2")}</p><button class="pri big xl" data-rv="ok" style="width:100%;min-height:200px;font-size:48px">${t("rv_ready")}</button>`;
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
  if (b.dataset.rv === "ok") {
    rvReady = true;
    phoneAct("rvok", { v: 0 });
    renderPhone();
    return;
  }
  const st = hostState(),
    p = b.closest(".rvp");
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
