Object.assign(T, {
  px_full: ["This device is out of space for photos", "사진 저장 공간이 부족해요"],
  g_pixel: ["Picture reveal", "그림 맞히기"],
  d_pixel: [
    "A hidden picture appears bit by bit. Guess it first!",
    "숨은 그림이 조금씩 나타나요. 먼저 맞혀요!",
  ],
  px_start: ["Start the reveal", "공개 시작"],
  px_show: ["Show answer", "정답 보기"],
  px_next: ["Next picture", "다음 그림"],
  px_worth: ["Worth {n} pts", "{n}점짜리"],
  px_pic: ["Picture", "그림"],
  px_many: ["How many pictures?", "그림 몇 개로 할까요?"],
  px_all: ["All {n}", "전부 ({n})"],
  px_end: ["That's all {n} pictures!", "그림 {n}개 끝!"],
  px_won: ["{n} won this game!", "{n}님 우승!"],
  px_more: ["Play again", "다시 하기"],
  px_first: ["{n} got it first!", "{n}님이 가장 먼저 맞혔어요!"],
  px_also: ["Also right:", "또 맞힌 사람:"],
  px_none: ["Nobody got it this time", "이번엔 아무도 못 맞혔어요"],
  px_pause: ["Pause", "일시정지"],
  px_resume: ["Keep going", "계속하기"],
  px_hid: ["Hidden picture", "숨은 그림"],
  px_is: ["The answer is {n}", "정답은 {n}"],
  px_ready: ["Get ready… Press Start!", "준비… 시작을 누르세요!"],
  px_phone: ["answered", "명 답함"],
  px_ans: ["Pick your answer!", "정답을 고르세요!"],
  px_locked: ["Answer locked in", "답을 냈어요"],
  px_right: ["Correct!", "정답!"],
  px_wrong: ["Not this time", "아쉬워요"],
});

Object.assign(HOW, {
  pixel: [
    [
      "Choose how many pictures to play. Each one is hidden under small tiles that clear away bit by bit. Press Pause if you need more time.",
      "그림을 몇 개로 할지 고르세요. 작은 조각 밑에 그림이 숨어 있어요. 조각이 조금씩 사라져요. 시간이 더 필요하면 일시정지를 누르세요.",
    ],
    [
      "Tap your guess on your phone. You only get one! When everyone has answered, the round ends and shows who won.",
      "폰에서 정답을 고르세요. 기회는 한 번뿐! 모두 답하면 라운드가 끝나고 누가 이겼는지 나와요.",
    ],
    [
      "The sooner you get it, the more points! Points are added automatically.",
      "빨리 맞힐수록 점수가 커요! 점수는 자동으로 더해져요.",
    ],
  ],
});

/* ---------- picture reveal ---------- */
const PXD = [
  ["🐘", "Elephant", "코끼리"],
  ["🍕", "Pizza", "피자"],
  ["🎄", "Christmas tree", "크리스마스 트리"],
  ["⛄", "Snowman", "눈사람"],
  ["🚗", "Car", "자동차"],
  ["🐶", "Dog", "강아지"],
  ["🍉", "Watermelon", "수박"],
  ["🎸", "Guitar", "기타"],
  ["🦒", "Giraffe", "기린"],
  ["🍔", "Hamburger", "햄버거"],
  ["🌻", "Sunflower", "해바라기"],
  ["🚀", "Rocket", "로켓"],
  ["🐧", "Penguin", "펭귄"],
  ["🍩", "Donut", "도넛"],
  ["🎅", "Santa", "산타"],
  ["🦊", "Fox", "여우"],
  ["🍓", "Strawberry", "딸기"],
  ["⚽", "Soccer ball", "축구공"],
  ["🐢", "Turtle", "거북이"],
  ["🍜", "Ramen", "라면"],
  ["🦄", "Unicorn", "유니콘"],
  ["🏰", "Castle", "성"],
  ["🐙", "Octopus", "문어"],
  ["🍙", "Rice ball", "주먹밥"],
  ["🎁", "Present", "선물"],
  ["🧸", "Teddy bear", "곰인형"],
  ["🐯", "Tiger", "호랑이"],
  ["🍦", "Ice cream", "아이스크림"],
  ["🚲", "Bicycle", "자전거"],
  ["🦀", "Crab", "게"],
  ["🐼", "Panda", "판다"],
  ["🍌", "Banana", "바나나"],
  ["🎂", "Birthday cake", "생일 케이크"],
  ["✈️", "Airplane", "비행기"],
  ["🦋", "Butterfly", "나비"],
  ["🍎", "Apple", "사과"],
  ["🐳", "Whale", "고래"],
  ["🌈", "Rainbow", "무지개"],
  ["🦁", "Lion", "사자"],
  ["🍗", "Fried chicken", "치킨"],
  ["🐰", "Rabbit", "토끼"],
  ["🐸", "Frog", "개구리"],
  ["🐵", "Monkey", "원숭이"],
  ["🐷", "Pig", "돼지"],
  ["🦉", "Owl", "부엉이"],
  ["🐝", "Bee", "꿀벌"],
  ["🦈", "Shark", "상어"],
  ["🐊", "Crocodile", "악어"],
  ["🦓", "Zebra", "얼룩말"],
  ["🐫", "Camel", "낙타"],
  ["🦩", "Flamingo", "홍학"],
  ["🐍", "Snake", "뱀"],
  ["🐌", "Snail", "달팽이"],
  ["🦖", "Dinosaur", "공룡"],
  ["🍇", "Grapes", "포도"],
  ["🍍", "Pineapple", "파인애플"],
  ["🥕", "Carrot", "당근"],
  ["🌽", "Corn", "옥수수"],
  ["🍄", "Mushroom", "버섯"],
  ["🍟", "French fries", "감자튀김"],
  ["🍿", "Popcorn", "팝콘"],
  ["🍣", "Sushi", "초밥"],
  ["🥟", "Dumpling", "만두"],
  ["🌵", "Cactus", "선인장"],
  ["🚒", "Fire truck", "소방차"],
  ["🚂", "Train", "기차"],
  ["🚁", "Helicopter", "헬리콥터"],
  ["⛵", "Sailboat", "돛단배"],
  ["🎈", "Balloon", "풍선"],
  ["☂️", "Umbrella", "우산"],
  ["👑", "Crown", "왕관"],
  ["🎹", "Piano", "피아노"],
  ["🥁", "Drum", "북"],
  ["🏀", "Basketball", "농구공"],
  ["🤖", "Robot", "로봇"],
  ["👻", "Ghost", "유령"],
  ["🔑", "Key", "열쇠"],
  ["⏰", "Alarm clock", "알람 시계"],
  ["👓", "Glasses", "안경"],
  ["🎃", "Pumpkin", "호박"],
];

let PIX = [];

try {
  PIX = JSON.parse(localStorage.getItem("fgn26pix") || "[]");
  if (!Array.isArray(PIX)) PIX = [];
} catch (e) {
  PIX = [];
}

function pxSavePix() {
  try {
    localStorage.setItem("fgn26pix", JSON.stringify(PIX));
    return true;
  } catch (e) {
    toast(tp("px_full"));
    return false;
  }
}

function pxLoadFile(f) {
  return new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const M = 540,
          sc = Math.min(1, M / Math.max(im.width, im.height)),
          c = document.createElement("canvas");
        c.width = Math.round(im.width * sc);
        c.height = Math.round(im.height * sc);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        ok(c.toDataURL("image/jpeg", 0.82));
      };
      im.onerror = no;
      im.src = r.result;
    };
    r.onerror = no;
    r.readAsDataURL(f);
  });
}

function pxDeck() {
  const d = PIX.filter((x) => x.img).map((x) => ({ img: x.img, t: splitBi(x.n || "?") }));
  if (S.pxBuilt !== false || !d.length) for (const [e, en, ko] of PXD) d.push({ e, t: [en, ko] });
  return d;
}
/* the reveal lasts PXN steps of PXMS; the step number sets how many points a guess is worth */
const PXN = 10,
  PXMS = 1200,
  PXCOLS = 40;
/* in each step tiles clear for the first part, then the picture holds still for a moment */
const PXGO = 0.55,
  pxStepT = (ms) => {
    const n = Math.floor(ms / PXMS);
    return (n + Math.min(1, (ms / PXMS - n) / PXGO)) * PXMS;
  };
/* a new game or a reopened page mixes the pictures not seen yet into a new random order */
function pxMix() {
  if (!Array.isArray(S.pxord)) return;
  if (S.pxsn) {
    S.pxi = (S.pxi || 0) + 1;
    S.pxc++;
  }
  S.pxsn = false;
  const at = S.pxi || 0;
  S.pxord = S.pxord.slice(0, at).concat(shuffle(S.pxord.slice(at)));
}
/* one game is S.pxn pictures (0 = all of them); S.pxc counts the ones already played, S.pxg the points won in it by player id */
const pxTot = (n = pxDeck().length) => (S.pxn > 0 ? Math.min(S.pxn, n) : n);

const pxDone = () => pxPh === "ready" && S.pxc >= pxTot();

const pxNew = () => {
  S.pxc = 0;
  S.pxg = {};
};

const pxGive = (i, d, q) => {
  const id = S.players[i]?.id;
  if (id) S.pxg[id] = (S.pxg[id] || 0) + d;
  addPts(i, d, q);
};
/* too few unseen pictures left for this game: play those first, then the oldest again, so nothing repeats within one game */
function pxFit() {
  const old = S.pxord.slice(0, S.pxi),
    last = old[old.length - 1],
    mine = S.pxc ? old.splice(-S.pxc) : [],
    next = shuffle(S.pxord.slice(S.pxi)).concat(shuffle(old));
  if (next.length > 1 && next[0] === last) next.push(next.shift());
  S.pxord = mine.concat(next);
  S.pxi = mine.length;
}

let pxPh = "ready",
  pxLv = 0,
  pxT = 0,
  pxR = Math.floor(Date.now() / 1000) % 1e8,
  pxOpt = [],
  pxAw = new Map(),
  pxStamp = {},
  pxWorth = 3,
  pxSrc = null,
  pxG = null,
  pxT0 = 0,
  pxHeld = 0,
  pxPaused = false,
  pxEnd = 0,
  pxRaf = 0,
  pxFor = -1,
  pxSeq = [],
  pxRes = null,
  pxSeen = new Set(),
  pxAllT = 0;

const pxPts = (lv) => (lv <= 3 ? 3 : lv <= 6 ? 2 : 1);

function pxCur() {
  const D = pxDeck();
  if (!Array.isArray(S.pxord) || S.pxord.length !== D.length) {
    S.pxord = shuffle(D.map((_, i) => i));
    S.pxi = 0;
    S.pxsn = false;
    if (pxPh !== "ready") {
      clearInterval(pxT);
      pxPh = "ready";
      pxLv = 0;
      pxR++;
      pxAw = new Map();
      pxOpt = [];
    }
  }
  S.pxi = ci(S.pxi || 0, 0, D.length);
  if (pxPh === "ready" && D.length - S.pxi < pxTot(D.length) - S.pxc) pxFit();
  return { D, k: S.pxord[Math.min(S.pxi, D.length - 1)] };
}

function pxOptsFor(D, k) {
  if (pxFor === pxR + "_" + k && pxOpt.length) return pxOpt;
  const same = D.map((_, i) => i).filter((i) => i !== k && !!D[i].img === !!D[k].img);
  const other = D.map((_, i) => i).filter((i) => i !== k && !same.includes(i));
  const tl = (o) => pxT_(D, o)[0].toLowerCase(),
    pool = shuffle(same)
      .concat(shuffle(other))
      .concat(shuffle(PXD.map((_, j) => "x" + j)))
      .filter((o, j, a) => a.findIndex((x) => tl(x) === tl(o)) === j && tl(o) !== tl(k));
  pxOpt = shuffle([k, ...pool.slice(0, 5)]);
  pxFor = pxR + "_" + k;
  return pxOpt;
}

const pxT_ = (D, o) => (typeof o === "string" ? PXD[+o.slice(1)].slice(1, 3) : D[o].t);
/* load the picture once, then keep it for re-renders */
function pxSource(it, cb) {
  const key = it.img || it.e;
  if (pxSrc?.key === key) {
    cb();
    return;
  }
  pxSrc = null;
  if (it.img) {
    const im = new Image();
    im.onload = () => {
      pxSrc = { key, im };
      cb();
    };
    im.onerror = () => {
      pxSrc = { key, e: "🖼️", hue: 200 };
      cb();
    };
    im.src = it.img;
    return;
  }
  pxSrc = { key, e: it.e, hue: [...it.t[0]].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 360 };
  cb();
}

const mkC = (w, h) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};
/* shrink in halves so every tile gets a true average colour */
function pxShrink(c, w, h) {
  while (c.width > w * 2 && c.height > h * 2) {
    const d = mkC(c.width / 2, c.height / 2);
    d.getContext("2d").drawImage(c, 0, 0, d.width, d.height);
    c = d;
  }
  const d = mkC(w, h);
  d.getContext("2d").drawImage(c, 0, 0, d.width, d.height);
  return d;
}
/* fit the picture's frame into the space beside the answers, then cut it into tiles */
function pxLayout() {
  const cv = $("pxc"),
    m = $("pxmain");
  if (!cv || !m || !pxSrc) return;
  const im = pxSrc.im,
    ar = im ? im.width / im.height : 1,
    mw = m.clientWidth - 8,
    mh = m.clientHeight - 8;
  if (mw <= 0 || mh <= 0) return;
  const cols = ar >= 1 ? PXCOLS : Math.max(1, Math.round(PXCOLS * ar)),
    rows = ar >= 1 ? Math.max(1, Math.round(PXCOLS / ar)) : PXCOLS,
    cs = Math.min(mw / cols, mh / rows),
    dpr = Math.min(2, devicePixelRatio || 1),
    ts = Math.max(1, Math.round(cs * dpr));
  cv.style.width = cols * cs + 8 + "px";
  cv.style.height = rows * cs + 8 + "px";
  const full = mkC(cols * ts, rows * ts),
    g = full.getContext("2d"),
    W = full.width,
    H = full.height;
  if (im) g.drawImage(im, 0, 0, W, H);
  else {
    g.fillStyle = `hsl(${pxSrc.hue},45%,80%)`;
    g.fillRect(0, 0, W, H);
    const z = W * 0.76;
    g.font = `${z}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(pxSrc.e, W / 2, H / 2 + z * 0.06);
  }
  cv.width = W;
  cv.height = H;
  pxG = {
    full,
    cols,
    rows,
    ts,
    px: pxShrink(full, cols, rows).getContext("2d").getImageData(0, 0, cols, rows).data,
    small: mkC(cols, rows),
  };
  pxDraw();
}

const pxHash = (a, b) => {
  let h = Math.imul(a + 1, 374761393) ^ Math.imul(b + 7, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const pxElapsed = () => (pxPh === "run" && !pxPaused ? performance.now() - pxT0 : pxHeld);
/* covered tiles stay one still, quiet colour; each clears once and never flickers */
function pxDraw() {
  cancelAnimationFrame(pxRaf);
  const cv = $("pxc");
  if (!cv || !pxG) return;
  /* the picture holds still for part of every step: nothing to redraw then */
  if (pxPh === "run") {
    const at = pxStepT(pxElapsed());
    if (pxG.at === at) {
      if (!pxPaused) pxRaf = requestAnimationFrame(pxDraw);
      return;
    }
    pxG.at = at;
  }
  const g = cv.getContext("2d"),
    G = pxG,
    W = cv.width,
    H = cv.height;
  const fade = pxPh === "shown" ? (RM.matches ? 1 : Math.min(1, (performance.now() - pxEnd) / 700)) : 0;
  if (fade < 1) {
    const at = pxPh === "ready" ? -1 : pxStepT(pxElapsed()),
      sg = G.small.getContext("2d"),
      im = sg.createImageData(G.cols, G.rows),
      o = im.data,
      all = PXN * PXMS;
    for (let i = 0, n = G.cols * G.rows; i < n; i++) {
      const j = i * 4,
        v = pxHash(i, 3) * 10 - 5,
        c = [44 + v, 74 + v, 60 + v];
      /* each tile has its own moment to clear: few at first, then more and more */
      const due = Math.pow(pxHash(i, pxR * 53 + 11), 1 / 1.5) * all * 0.97,
        s = at < 0 ? 0 : Math.max(0, Math.min(1, (at - due) / (RM.matches ? 1 : 350)));
      for (let q = 0; q < 3; q++) o[j + q] = c[q] + (G.px[j + q] - c[q]) * s;
      o[j + 3] = 255;
    }
    sg.putImageData(im, 0, 0);
    g.globalAlpha = 1;
    g.imageSmoothingEnabled = false;
    g.drawImage(G.small, 0, 0, W, H);
  }
  if (fade > 0) {
    g.globalAlpha = fade;
    g.imageSmoothingEnabled = true;
    g.drawImage(G.full, 0, 0);
    g.globalAlpha = 1;
  }
  if ((pxPh === "run" && !pxPaused) || (pxPh === "shown" && fade < 1)) pxRaf = requestAnimationFrame(pxDraw);
}
/* the live region sits outside #view, so redrawing the page doesn't swallow the message */
const pxSay = (x) => {
  $("srl").textContent = x;
};

const pxWorthT = () => P(T.px_worth.map((x) => x.replace("{n}", pxWorth)));

const pxName = (k, o) =>
  P(T[k].map((x, j) => x.replace("{n}", pxT_(pxDeck(), o)[j] || pxT_(pxDeck(), o)[0])));

const pxRO = new ResizeObserver(() => {
  if (view === "pixel") pxLayout();
});
/* who won the round */
const pxResH = () => {
  if (!pxRes) return "";
  if (!pxRes.length) return `<div class="pxwin none">${t("px_none")}</div>`;
  const [[i, pt], ...more] = pxRes;
  return `<div class="pxwin" style="--c:${col(i)}">${av(i)}<span>🏆 ${B(T.px_first.map((x) => x.replace("{n}", nm(i))))}</span><b>+${pt}</b></div>${more.length ? `<p class="pxalso">${esc(tp("px_also"))} ${more.map(([j, q]) => `<span>${esc(nm(j))} <b>+${q}</b></span>`).join(" · ")}</p>` : ""}`;
};

R.pixel = () => {
  if (pxDone()) {
    pxRO.disconnect();
    pxG = null;
    $("view").innerHTML = pxEndH();
    $("pxagain").onclick = () => {
      pxNew();
      save();
      SND.whoosh();
      R.pixel();
      $("pxgo")?.focus();
    };
    pushPresence();
    return;
  }
  const { D, k } = pxCur(),
    it = D[k],
    opts = pxOptsFor(D, k),
    shown = pxPh === "shown",
    run = pxPh === "run";
  pxWorth = shown ? pxWorth : pxPts(pxPh === "ready" ? 0 : pxLv);
  $("view").innerHTML =
    `<div class="v board pxw"><div class="pxtop"><span>${esc(P(T.px_pic))} <b>${S.pxc + 1}</b> / ${pxTot(D.length)}<span id="pxin"></span></span>${shown ? "" : `<span class="pxworth" id="pxw">${esc(pxWorthT())}</span>`}</div>
  <div class="pxgrid"><div class="pxmain" id="pxmain"><canvas id="pxc" role="img" aria-label="${esc(shown ? P(pxT_(D, k)) : P(T.px_hid))}"></canvas>${
    pxPh === "ready"
      ? `<div class="pxmid"><button class="pri big xl" id="pxgo">▶ ${t("px_start")}</button>${
          S.pxc
            ? ""
            : `<div class="pxmany" id="pxmany" role="group" aria-labelledby="pxmq"><p id="pxmq">${t("px_many")}</p><div class="chips">${[
                5, 10, 15, 20, 30,
              ]
                .filter((n) => n < D.length)
                .concat(0)
                .map(
                  (n) =>
                    `<button data-n="${n}" aria-pressed="${pxTot(D.length) === (n || D.length)}">${n || esc(P(T.px_all.map((x) => x.replace("{n}", D.length))))}</button>`,
                )
                .join("")}</div></div>`
        }</div>`
      : ""
  }</div>
  <div class="pxside">${
    shown
      ? `<div class="pxans" id="pxans" tabindex="-1"><b>${"ABCDEF"[opts.indexOf(k)]}</b><span>${B(pxT_(D, k))}</span></div>${pxResH()}
  <div class="award" id="pxaw" role="group" aria-labelledby="pxwho"><span id="pxwho" style="font-weight:700">${esc(tp("fix_pts"))}</span>${S.players.map((_, i) => `<button class="aw" style="--c:${col(i)}" data-p="${i}" aria-pressed="${pxAw.has(i)}">${av(i)}${esc(nm(i))}</button>`).join("")}</div>
  <div class="pxctl"><button class="pri" id="pxnext"><span>${t(S.pxc + 1 >= pxTot(D.length) ? "g_done" : "px_next")}</span> ▶</button></div>`
      : `<div class="pxopts" id="pxopts" inert>${opts.map((o, j) => `<button class="opt" data-px="${o}"><b>${"ABCDEF"[j]}</b><span>${B(pxT_(D, o))}</span></button>`).join("")}</div>${run ? `<div class="pxctl"><button id="pxpause">${t(pxPaused ? "px_resume" : "px_pause")}</button><button class="gold" id="pxshow">${t("px_show")}</button></div>` : ""}`
  }</div></div></div>`;
  pxG = null;
  pxRO.disconnect();
  pxSource(it, () => {
    pxLayout();
    pxRO.observe($("pxmain"));
  });
  $("pxgo") && ($("pxgo").onclick = pxStart);
  $("pxmany") &&
    ($("pxmany").onclick = (e) => {
      const b = e.target.closest("[data-n]");
      if (!b) return;
      const n = b.dataset.n;
      S.pxn = +n;
      save();
      SND.pop();
      R.pixel();
      document.querySelector(`#pxmany [data-n="${n}"]`)?.focus();
    });
  $("pxshow") && ($("pxshow").onclick = pxShow);
  $("pxpause") && ($("pxpause").onclick = () => pxPause(!pxPaused));
  $("pxnext") && ($("pxnext").onclick = pxNext);
  $("pxaw") &&
    ($("pxaw").onclick = (e) => {
      const b = e.target.closest("[data-p]");
      if (!b) return;
      const i = +b.dataset.p;
      if (pxAw.has(i)) {
        const w = pxAw.get(i);
        pxAw.delete(i);
        SND.tock();
        pxGive(i, -w, true);
      } else {
        pxAw.set(i, pxWorth);
        pxGive(i, pxWorth);
        confetti(40);
      }
      b.setAttribute("aria-pressed", pxAw.has(i));
    });
  inUpd();
  pushPresence();
};

function pxStart() {
  ac();
  /* answers left from an interrupted run of this picture don't count */ if (Object.keys(pxPhoneAns()).length)
    pxR++;
  pxSeq = [];
  pxRes = null;
  pxSeen = new Set();
  pxAllT = 0;
  pxPh = "run";
  pxPaused = false;
  pxHeld = 0;
  pxLv = 0;
  pxT0 = performance.now();
  pxStamp = {};
  SND.whoosh();
  R.pixel();
  $("pxpause")?.focus();
  pxSay(pxWorthT());
  pxRun();
}
/* once every connected phone has answered, the round ends by itself. A phone that dropped out mid-round without answering gets a few seconds to come back */
function pxAllIn() {
  const on = phoneSet(),
    A = pxPhoneAns();
  for (const i of on) pxSeen.add(i);
  if (!on.size || !$("mod").hidden || [...on].some((i) => !(i in A))) {
    pxAllT = 0;
    return false;
  }
  const gone = [...pxSeen].some((i) => !(i in A)),
    now = performance.now();
  if (!pxAllT) {
    pxAllT = now;
    if (!gone) SND.allin();
  }
  return now - pxAllT >= (gone ? 6000 : 900);
}

function pxRun() {
  clearInterval(pxT);
  pxT = setInterval(() => {
    if (view !== "pixel" || pxPh !== "run") {
      clearInterval(pxT);
      return;
    }
    if (pxAllIn()) {
      pxShow();
      return;
    }
    const lv = Math.floor(pxElapsed() / PXMS);
    if (pxPaused || lv <= pxLv) return;
    pxLv = lv;
    if (pxLv >= PXN) {
      pxShow();
      return;
    }
    pxLv >= PXN - 2 ? SND.tock() : SND.tick();
    const w = pxPts(pxLv);
    if (w !== pxWorth) {
      pxWorth = w;
      const el = $("pxw");
      if (el) el.textContent = pxWorthT();
      pxSay(pxWorthT());
      SND.pop();
    }
    pushPresence();
  }, 100);
}

function pxPause(on) {
  if (pxPh !== "run" || on === pxPaused) return;
  if (on) {
    pxHeld = pxElapsed();
    pxPaused = true;
  } else {
    pxT0 = performance.now() - pxHeld;
    pxPaused = false;
  }
  const b = $("pxpause");
  if (b) b.innerHTML = t(on ? "px_resume" : "px_pause");
  pxDraw();
}

function pxShow() {
  clearInterval(pxT);
  if (pxPh === "shown") return;
  humHide();
  ac();
  pxWorth = pxPts(pxLv);
  pxHeld = pxElapsed();
  pxPaused = false;
  pxPh = "shown";
  S.pxsn = true;
  save();
  pxEnd = performance.now();
  const { D, k } = pxCur();
  for (const [i, v] of Object.entries(pxPhoneAns()))
    if (+v === k && !pxAw.has(+i)) {
      const pts = pxPts(pxStamp[i] ?? pxLv);
      pxAw.set(+i, pts);
      pxGive(+i, pts, true);
    }
  /* right answers, fastest first */
  const A = pxPhoneAns();
  pxRes = Object.keys(A).length
    ? pxSeq.filter((i) => i < N() && +A[i] === k).map((i) => [i, pxAw.get(i)])
    : null;
  const w1 = pxRes?.[0] ? T.px_first.map((x) => " " + x.replace("{n}", nm(pxRes[0][0]))) : ["", ""];
  const ph = Object.values(A),
    miss = ph.length && !ph.some((v) => +v === k),
    r0 = pxR;
  SND.drum(0.6);
  setTimeout(() => {
    if (view !== "pixel" || pxR !== r0) return;
    if (miss) {
      SND.ding();
      setTimeout(() => {
        if (view === "pixel" && pxR === r0) humbug("wrong");
      }, 700);
    } else {
      SND.fan();
      confetti(120);
    }
    say([`It's ${D[k].t[0]}!${w1[0]}`, `정답은 ${D[k].t[1]}!${w1[1]}`]);
  }, 600);
  R.pixel();
  if ($("mod").hidden) $("pxans")?.focus({ preventScroll: true });
  pxSay(pxName("px_is", k) + P(w1));
}

function pxNext() {
  S.pxsn = false;
  S.pxi = (S.pxi || 0) + 1;
  S.pxc++;
  pxPh = "ready";
  pxLv = 0;
  pxR++;
  pxAw = new Map();
  pxStamp = {};
  pxOpt = [];
  save();
  const end = pxDone();
  if (end) {
    SND.fan();
    confetti(160);
  } else SND.whoosh();
  R.pixel();
  $(end ? "pxagain" : "pxgo")?.focus();
  pxSay(end ? $("pxend").textContent : P(T.px_pic) + " " + (S.pxc + 1));
}
/* the end of a game: who won the most points in it */
function pxEndH() {
  const g = S.players.map((p, i) => [i, S.pxg[p.id] || 0]).sort((a, b) => b[1] - a[1]),
    top = g[0]?.[1] || 0,
    w = top > 0 ? g.filter((x) => x[1] === top) : [],
    rest = g.filter((x) => !w.includes(x));
  return `<div class="v board pxfin"><div id="pxend"><p class="q">${B(T.px_end.map((x) => x.replace("{n}", S.pxc)))}</p>${w.length ? `<div class="pxwin" style="--c:${col(w[0][0])}">${w.map(([i]) => av(i)).join("")}<span>🏆 ${B(T.px_won.map((x) => x.replace("{n}", w.map(([i]) => nm(i)).join(", "))))}</span><b>+${top}</b></div>` : ""}
  <div class="award">${rest.map(([i, q]) => `<span class="aw" style="--c:${col(i)}">${av(i)}${esc(nm(i))} <b>${q > 0 ? "+" : ""}${q}</b></span>`).join("")}</div></div><div class="bar"><button class="big" data-go="home">${t("home")}</button><button class="pri big" id="pxagain">▶ ${t("px_more")}</button></div></div>`;
}

const pxPhoneAns = () => phoneAns("px" + pxR, (v) => pxOpt[ci(v, 0, 5)]);
