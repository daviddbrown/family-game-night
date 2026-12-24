/* ---------- The Grinch (그린치): the grumpy peppermint beetle who loves it when things go wrong ---------- */
function bugSvg(mood = "grump") {
  const ha = mood === "laugh";
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
  <g fill="none" stroke="#33204f" stroke-width="6" stroke-linecap="round"><path d="M78 62C70 36 56 28 40 30M122 62c6-24 20-36 38-32M34 118 12 132M34 138 14 158M166 118l22 14M166 138l20 20"/></g>
  <circle cx="38" cy="30" r="10" fill="#ffd45c"/><circle cx="162" cy="30" r="10" fill="#8b86a0"/><path d="M157 24l6 6-5 5" fill="none" stroke="#33204f" stroke-width="3"/>
  <clipPath id="hbsh"><ellipse cx="100" cy="122" rx="76" ry="66"/></clipPath><ellipse cx="100" cy="122" rx="79" ry="69" fill="#33204f"/>
  <g clip-path="url(#hbsh)"><rect x="20" y="50" width="160" height="150" fill="#6b3fa0"/><g fill="none" stroke="#fff1dc" stroke-width="13"><path d="M100 122C80 90 50 80 14 92M100 122C66 118 40 134 22 172M100 122c-14 26-12 50 0 78M100 122c34-4 60 12 78 50M100 122c20-32 50-42 86-30M100 122C104 96 100 70 100 40"/></g></g>
  <ellipse cx="100" cy="112" rx="54" ry="45" fill="#7fa4f5" stroke="#33204f" stroke-width="5"/>
  <ellipse cx="80" cy="106" rx="15" ry="${ha ? 13 : 16}" fill="#fff"/><ellipse cx="120" cy="106" rx="15" ry="${ha ? 13 : 16}" fill="#fff"/><circle cx="84" cy="109" r="6" fill="#23143a"/><circle cx="116" cy="109" r="6" fill="#23143a"/>
  <path d="M60 86q22 ${ha ? 2 : 4} 40 14q18-10 40-14" fill="none" stroke="#33204f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  ${ha ? `<path d="M72 126q28 10 56 0q-4 26-28 26t-28-26z" fill="#33204f"/><path d="M86 130l5 9 6-7z" fill="#fff"/>` : `<path d="M78 142q22-18 44 0" fill="none" stroke="#33204f" stroke-width="6" stroke-linecap="round"/><path d="M108 135l3 9 6-6z" fill="#fff"/>`}
  <path d="M50 152q50 26 100 0l4 14q-54 28-108 0z" fill="#e8a91c" stroke="#33204f" stroke-width="4" stroke-linejoin="round"/><path d="M128 164l20-4 8 30-18 4z" fill="#e8a91c" stroke="#33204f" stroke-width="4" stroke-linejoin="round"/></svg>`;
}

const HUM = {
  lose: [
    ["Hee hee! {n}'s point is mine now!", "히히! {n}님 점수는 이제 내 거!"],
    ["Bah! One less for {n}!", "흥! {n}님 점수가 줄었네!"],
    ["Oh no, {n}… just kidding, I love it!", "저런, {n}님… 사실 너무 신나!"],
  ],
  wrong: [
    ["Wrong! My favorite word!", "땡! 내가 제일 좋아하는 말!"],
    ["Nope! You just made my day.", "틀렸지롱! 기분 최고!"],
    ["Bah! Not even close!", "흥! 어림도 없지!"],
  ],
  time: [
    ["Too slow! Tick tock, bah!", "너무 느려! 째깍째깍, 흥!"],
    ["Time's up! I was napping anyway.", "시간 끝! 나 낮잠 다 잤다."],
  ],
  none: [
    ["Nobody scored? Wonderful!", "아무도 점수가 없어? 신난다!"],
    ["Zero points! Best round ever!", "0점! 최고의 라운드야!"],
  ],
  dud: [
    ["No prize? Now that's festive!", "꽝이라니! 이제야 명절답네!"],
    ["Empty box! I wrapped it myself.", "빈 상자! 내가 직접 포장했지."],
  ],
  any: [
    ["Hmph. Too much jingling in here.", "흥. 여긴 너무 딸랑거려."],
    ["Don't you dare have fun.", "재밌게 놀기만 해 봐!"],
    ["I'm only here for the snacks.", "난 간식 먹으러 온 거야."],
    ["Who's laughing? Stop that!", "누가 웃어? 당장 멈춰!"],
    ["I hid one of your presents. Hee hee!", "선물 하나 내가 숨겼지롱! 히히!"],
    ["Your singing woke me up!", "노랫소리에 잠이 깼잖아!"],
    ["Are you done yet? I'm bored.", "아직도 안 끝났어? 심심해."],
    ["That cookie was mine!", "그 쿠키 내 거였는데!"],
    ["I'm the Grinch! Remember my name.", "나는 그린치! 내 이름 기억해."],
  ],
  new: [
    ["Ugh, more players?", "으, 사람이 더 와?"],
    ["You forgot to add ME!", "나는 왜 안 넣어 줘!"],
  ],
  ladder: [
    ["I loosened a rung. Good luck!", "가로줄 하나 풀어 놨지. 행운을 빌어!"],
    ["Going down? Watch your step!", "내려가게? 발 조심해!"],
  ],
  wheel: [
    ["Round and round… I feel sick.", "빙글빙글… 어지러워."],
    ["It's going to miss you. Again.", "이번에도 너는 안 걸릴걸!"],
  ],
  trivia: [
    ["I know the answer. Not telling!", "난 답 알지롱! 안 알려 줘!"],
    ["It's D. Or is it? Hee hee!", "정답은 D야. 진짜일까? 히히!"],
  ],
  pixel: [
    ["Looks like a sock to me.", "내 눈엔 양말 같은데."],
    ["Need glasses?", "안경 필요해?"],
  ],
  live: [
    ["Don't trust the one next to you!", "옆 사람 믿지 마!"],
    ["Psst… they're bluffing.", "쉿… 저 사람 거짓말이야."],
  ],
  podium: [
    ["I should be up there!", "저 자리는 내 건데!"],
    ["Second place is just first loser!", "2등은 꼴찌 중에 1등일 뿐!"],
  ],
  ouch: [
    ["Ow! Rude!", "아야! 너무해!"],
    ["Hey! No squishing!", "야! 누르지 마!"],
    ["Fine, fine, I'm leaving!", "알았어, 간다 가!"],
    ["That tickles! Stop it!", "간지러워! 그만해!"],
  ],
};

let humT = 0,
  humLast = "";

function humbug(kind, i = null, { quiet = false } = {}) {
  hvGone();
  const o = HUM[kind].filter((l) => l[0] !== humLast),
    l = o[(Math.random() * o.length) | 0];
  humLast = l[0];
  let el = $("hum");
  if (!el) {
    el = document.createElement("div");
    el.id = "hum";
    el.setAttribute("role", "status");
    document.body.append(el);
  }
  el.innerHTML = `<div class="hb">${B(l.map((x) => x.replace("{n}", i == null ? "" : nm(i))))}</div><div class="hv">${bugSvg("laugh")}</div>`;
  el.hidden = false;
  clearTimeout(humT);
  humT = setTimeout(() => {
    el.hidden = true;
  }, 3400);
  if (!quiet) SND.grump();
}
/* ---- surprise visits: every minute or so he turns up somewhere new, says something and leaves. Tap him to shoo him away ---- */
let hvT = 0,
  hvEnd = 0,
  hvLast = "";

const hvGone = () => {
  clearTimeout(hvEnd);
  $("hvis")?.remove();
};

const hvPlan = (a = 45, b = 100) => {
  clearTimeout(hvT);
  hvT = setTimeout(hvTry, (a + Math.random() * (b - a)) * 1000);
};
/* he stays away while someone is typing, a pop-up is open, or a timer, spin or reveal is running */
const hvBusy = () =>
  document.hidden ||
  ["setup", "play", "reveal"].includes(view) ||
  !$("mod").hidden ||
  !$("ban").hidden ||
  $("splash") ||
  ($("gift") && !$("gift").hidden) ||
  ($("hum") && !$("hum").hidden) ||
  document.activeElement?.matches("input,textarea,select") ||
  ladBusy ||
  wSpin ||
  tTimer ||
  tRev ||
  pxPh === "run" ||
  revealing ||
  podPh === "run" ||
  podPh === "game";

function hvTry() {
  if (hvBusy()) {
    hvPlan(6, 12);
    return;
  }
  humVisit();
  hvPlan();
}

function humVisit() {
  hvGone();
  const acts = (RM.matches ? ["peekL", "peekR"] : ["peekL", "peekR", "pop", "drop", "run", "roll"]).filter(
      (a) => a !== hvLast,
    ),
    act = acts[(Math.random() * acts.length) | 0];
  hvLast = act;
  const o = HUM.any.concat(HUM[view] || [], HUM[view] || []).filter((l) => l[0] !== humLast),
    l = o[(Math.random() * o.length) | 0],
    moves = act === "run" || act === "roll",
    far = Math.random() < 0.5,
    el = document.createElement("div");
  if (!moves) humLast = l[0];
  el.id = "hvis";
  el.className = act + (far ? (moves ? " back" : " flip") : "");
  el.style.cssText = `--x:${(far ? 52 : 6) + Math.random() * 18}vw;--y:${24 + Math.random() * 34}vh`;
  el.innerHTML = `${moves ? "" : `<div class="vb">${B(l)}</div>`}<button class="vbug" data-quiet aria-label="The Grinch">${bugSvg(moves || Math.random() < 0.4 ? "laugh" : "grump")}</button>`;
  document.body.append(el);
  if (act === "run") {
    SND.scurry(4.3);
    SND.giggle(1.6);
  } else if (act === "roll") {
    SND.rumble(3.2);
    SND.giggle(1.2);
  } else {
    if (act === "drop") SND.whistle();
    else if (act === "pop") SND.boing();
    else SND.giggle();
    SND.mumble((5 + Math.random() * 4) | 0, act === "drop" ? 1.3 : 0.8);
  }
  hvEnd = setTimeout(hvGone, { run: 4600, roll: 3400, drop: 5200 }[act] || 4800);
  el.querySelector(".vbug").onclick = () => {
    if (el.classList.contains("hit")) return;
    const w = HUM.ouch[(Math.random() * HUM.ouch.length) | 0];
    ac();
    SND.ow();
    let vb = el.querySelector(".vb");
    if (!vb) {
      vb = document.createElement("div");
      vb.className = "vb";
      el.prepend(vb);
    }
    /* keep the bubble on screen when he's caught near an edge */
    if (moves) {
      const x = el.getBoundingClientRect().left;
      if (x > innerWidth * 0.6) {
        vb.style.left = "auto";
        vb.style.right = "0";
      }
    }
    vb.innerHTML = B(w);
    el.classList.add("hit");
    clearTimeout(hvEnd);
    hvEnd = setTimeout(hvGone, 1300);
  };
}

const humHide = () => {
  hvGone();
  clearTimeout(humT);
  if ($("hum")) $("hum").hidden = true;
};
