Object.assign(T, {
  g_charades: ["Charades", "몸으로 말해요"],
  d_charades: ["Act it out, no talking, beat the clock.", "말없이 몸으로! 시간 안에 맞혀요."],
  c_tap: ["Actor only! Tap to peek", "설명하는 사람만! 눌러서 보기"],
  c_go: ["Start", "시작"],
  c_stop: ["Stop", "멈춤"],
  c_next: ["Next word", "다음 단어"],
  c_who: ["Who guessed it? +1", "맞힌 사람 +1"],
});

Object.assign(HOW, {
  charades: [
    [
      "One person acts. Only they tap the card to see the word.",
      "한 사람이 설명해요. 그 사람만 카드를 눌러 단어를 봐요.",
    ],
    ["Press Start and act it out. No talking!", "'시작'을 누르고 몸으로 표현해요. 말하면 안 돼요!"],
    ["Whoever guesses first: tap their name for 1 point.", "먼저 맞힌 사람 이름을 누르면 1점!"],
  ],
});

const DWORDS = [
  ["Elephant", "코끼리"],
  ["Monkey", "원숭이"],
  ["Penguin", "펭귄"],
  ["Rabbit", "토끼"],
  ["Snake", "뱀"],
  ["Chicken", "닭"],
  ["Kangaroo", "캥거루"],
  ["Swimming", "수영"],
  ["Brushing teeth", "양치질"],
  ["Driving a car", "운전하기"],
  ["Sleeping", "잠자기"],
  ["Cooking ramyeon", "라면 끓이기"],
  ["Playing piano", "피아노 치기"],
  ["Taking a selfie", "셀카 찍기"],
  ["Fishing", "낚시"],
  ["Dancing", "춤추기"],
  ["Superhero", "슈퍼히어로"],
  ["Making kimchi", "김장하기"],
  ["Eating noodles", "국수 먹기"],
  ["Bowling", "볼링"],
  ["Golf", "골프"],
  ["Taekwondo", "태권도"],
  ["Skiing", "스키"],
  ["Crying baby", "우는 아기"],
  ["Doctor", "의사"],
  ["Firefighter", "소방관"],
  ["Robot", "로봇"],
  ["Ghost", "유령"],
  ["Zombie", "좀비"],
  ["Santa Claus", "산타 할아버지"],
  ["Snowman", "눈사람"],
  ["Singing karaoke", "노래방에서 노래하기"],
  ["Opening an umbrella", "우산 펴기"],
  ["Toothache", "치통"],
  ["Playing yut nori", "윷놀이"],
  ["New Year's bow (sebae)", "세배하기"],
  ["Washing dishes", "설거지"],
  ["Reading a book", "책 읽기"],
  ["Shopping", "쇼핑"],
  ["Haircut", "머리 자르기"],
  ["Penguin waddle", "펭귄 걸음"],
  ["Brushing hair", "머리 빗기"],
  ["Playing hwatu", "화투 치기"],
  ["Making dumplings", "만두 빚기"],
  ["Riding a bike", "자전거 타기"],
  ["Mosquito", "모기"],
  ["Gorilla", "고릴라"],
  ["Lion", "사자"],
  ["Butterfly", "나비"],
  ["Basketball", "농구"],
  ["Baseball pitcher", "야구 투수"],
  ["Magician", "마술사"],
  ["Pilot", "조종사"],
  ["K-pop dancer", "케이팝 댄서"],
  ["Grandpa napping", "낮잠 자는 할아버지"],
  ["Hot soup", "뜨거운 국물"],
  ["Taking out the trash", "쓰레기 버리기"],
  ["Tightrope walker", "줄타기"],
  ["Painting a wall", "벽 칠하기"],
  ["Kimbap rolling", "김밥 말기"],
];
/* ---------- charades ---------- */
let cShow = false,
  cLeft = 0,
  cTimer = 0;

function cw() {
  if (!S.words.length) return ["…", "…"];
  if (!Array.isArray(S.word) || S.word.length !== S.words.length) {
    S.word = shuffle(S.words.map((_, i) => i));
    S.wi = 0;
  }
  return S.words[S.word[ci(S.wi, 0, S.words.length - 1)]];
}

R.charades = () => {
  const w = cw();
  if (!cTimer) cLeft = S.csec;
  $("view").innerHTML =
    `<div class="v cwrap"><div class="board"><button class="word${cShow ? " on" : ""}" id="cword" aria-live="polite">${cShow ? `<span class="w">${B(w)}</span>` : `<span class="p">${t("c_tap")}</span>`}</button>
  <div class="bar"><button class="pri big" id="cnext">${t("c_next")}</button></div></div>
  <div class="board" style="justify-content:center"><div class="ring" id="cring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,.1)"/><circle id="carc" cx="60" cy="60" r="52" stroke="#ffc93c" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg><div class="rt" id="ct">${cLeft}</div></div>
  <div class="bar"><button class="gold big" id="cgo">${cTimer ? t("c_stop") : t("c_go")}</button><span class="chips" id="csec">${[30, 60, 90].map((s) => `<button data-s="${s}" aria-pressed="${S.csec === s}">${s}</button>`).join("")}</span></div>
  <p class="hint">${esc(pick(T.d_charades))}</p>
  <div class="award" id="caw"><span style="font-weight:700;color:var(--mute);width:100%;text-align:center">${esc(tp("c_who"))}</span>${S.players.map((_, i) => `<button class="aw" style="--c:${col(i)}" data-p="${i}">${av(i)}${esc(nm(i))}</button>`).join("")}</div></div></div>`;
  cRing();
  $("cword").onclick = () => {
    cShow = !cShow;
    SND.pop();
    R.charades();
  };
  $("cnext").onclick = () => {
    S.wi = (S.wi + 1) % Math.max(1, S.words.length);
    if (S.wi === 0) S.word = shuffle(S.word);
    cShow = false;
    save();
    SND.whoosh();
    R.charades();
  };
  $("cgo").onclick = () => {
    ac();
    if (cTimer) {
      stopTimers();
      cLeft = S.csec;
      R.charades();
      return;
    }
    cLeft = S.csec;
    $("cgo").innerHTML = t("c_stop");
    SND.pop();
    cTimer = setInterval(() => {
      cLeft--;
      cRing();
      if (cLeft <= 10 && cLeft > 0) SND.tock();
      if (cLeft <= 0) {
        stopTimers();
        SND.buzz();
        toast(tp("t_up"));
        if ($("cgo")) $("cgo").innerHTML = t("c_go");
      }
    }, 1000);
  };
  $("csec").onclick = (e) => {
    const b = e.target.closest("[data-s]");
    if (!b || cTimer) return;
    S.csec = +b.dataset.s;
    save();
    R.charades();
  };
  $("caw").onclick = (e) => {
    const b = e.target.closest("[data-p]");
    if (b) {
      addPts(+b.dataset.p, 1);
      confetti(40);
    }
  };
};

function cRing() {
  const a = $("carc");
  if (!a) return;
  a.setAttribute("stroke-dashoffset", String(326.7 * (1 - cLeft / S.csec)));
  a.setAttribute("stroke", cLeft <= 10 ? "#ff5468" : "#ffc93c");
  $("ct").textContent = Math.max(0, cLeft);
  $("cring").classList.toggle("low", cLeft <= 10 && cLeft > 0);
}
