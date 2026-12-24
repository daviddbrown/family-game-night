const T = {};
Object.assign(T, {
  new: ["New", "신규"],
  sec: ["sec", "초"],
  fix_pts: ["Fix points:", "점수 고치기:"],
  cancel: ["Cancel", "취소"],
  saved: ["Locked in!", "제출 완료!"],
  pts: ["pts", "점"],
  del: ["Delete", "삭제"],
  home: ["Home", "처음으로"],
  scores: ["Scores", "점수"],
  menu: ["Menu", "메뉴"],
  voice: ["Announcer voice", "안내 음성"],
  help: ["How to play", "게임 방법"],
  end: ["Finish", "게임 끝내기"],
  settings: ["Settings", "설정"],
  sound: ["Sound", "소리"],
  full: ["Full screen", "전체 화면"],
  got: ["Got it!", "알겠어요!"],
  yes: ["Yes", "네"],
  no: ["No, go back", "아니요"],
  c_zero: [
    "Erase all scores and the whole win list? Players, prizes and questions stay. This can't be undone.",
    "점수와 우승 기록을 모두 지울까요? 참가자, 상품, 문제는 그대로 남아요. 되돌릴 수 없어요.",
  ],
  zeroed: ["Everything is back to 0!", "모두 0으로 돌아갔어요!"],
});

/* ---------- language ---------- */
const pick = (p) => {
  const en = String(p?.[0] ?? ""),
    ko = String(p?.[1] ?? "");
  return S.lang === "ko" ? ko || en : en || ko;
};

const B = (p) => {
  const en = String(p?.[0] ?? ""),
    ko = String(p?.[1] ?? "");
  if (S.lang !== "both" || !en || !ko || en === ko) return esc(pick(p));
  return esc(ko) + '<small class="al">' + esc(en) + "</small>";
};

const P = (p) => {
  const en = String(p?.[0] ?? ""),
    ko = String(p?.[1] ?? "");
  if (S.lang !== "both" || !en || !ko || en === ko) return pick(p);
  return ko + " · " + en;
};

const t = (k) => B(T[k]),
  tp = (k) => P(T[k]);

const main = (p) => (S.lang === "en" ? p[0] || p[1] : p[1] || p[0]);
