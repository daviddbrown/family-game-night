Object.assign(T, {
  joinBtn: ["Join with phones", "폰으로 참여하기"],
  j_title: ["Join on your phone", "폰으로 참여"],
  j1: ["Scan with your phone camera", "폰 카메라로 스캔"],
  j2: ["Sign in to Claude if asked", "Claude 로그인 (요청 시)"],
  j3: ["Type or tap your name. Done!", "이름을 적거나 누르면 끝!"],
  j_on: ["phones connected", "대 연결됨"],
  j_off: [
    "Phones can't connect right now. Reload this page.",
    "지금은 폰 연결이 안 돼요. 페이지를 새로 고침하세요.",
  ],
  ps_on: ["on their phone", "폰으로 진행 중"],
  ps_off: ["phone not connected", "폰 연결 안 됨"],
  auto_b: ["No phone? Auto-play this turn", "폰이 없나요? 이번 차례 자동 진행"],
  in_ans: ["Answered", "답한 사람"],
  j_code: ["Room code", "방 코드"],
  j_wait: ["Starting…", "준비 중…"],
  j_err: ["Can't go online. Trying again…", "온라인 연결 실패. 다시 시도하는 중…"],
  j_wifi: [
    "Phones work best on the home Wi-Fi. No sign-in needed.",
    "폰은 집 와이파이에 연결하세요. 로그인 필요 없어요.",
  ],
});

const ARTURL = "https://claude.ai/artifact/VbW4eAwBQsH2GFnXafBZ7S#play";

const QR =
  '<svg viewBox="-2 -2 37 37" shape-rendering="crispEdges"><path fill="#14070a" d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM11 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM16 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM21 0h1v1h-1zM23 0h1v1h-1zM26 0h1v1h-1zM27 0h1v1h-1zM28 0h1v1h-1zM29 0h1v1h-1zM30 0h1v1h-1zM31 0h1v1h-1zM32 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM13 1h1v1h-1zM14 1h1v1h-1zM15 1h1v1h-1zM18 1h1v1h-1zM22 1h1v1h-1zM24 1h1v1h-1zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM11 2h1v1h-1zM13 2h1v1h-1zM20 2h1v1h-1zM21 2h1v1h-1zM26 2h1v1h-1zM28 2h1v1h-1zM29 2h1v1h-1zM30 2h1v1h-1zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM9 3h1v1h-1zM11 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM15 3h1v1h-1zM16 3h1v1h-1zM17 3h1v1h-1zM21 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM26 3h1v1h-1zM28 3h1v1h-1zM29 3h1v1h-1zM30 3h1v1h-1zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM15 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM23 4h1v1h-1zM26 4h1v1h-1zM28 4h1v1h-1zM29 4h1v1h-1zM30 4h1v1h-1zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM18 5h1v1h-1zM21 5h1v1h-1zM22 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM27 6h1v1h-1zM28 6h1v1h-1zM29 6h1v1h-1zM30 6h1v1h-1zM31 6h1v1h-1zM32 6h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM20 7h1v1h-1zM21 7h1v1h-1zM22 7h1v1h-1zM24 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM4 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM27 8h1v1h-1zM28 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM0 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM23 9h1v1h-1zM26 9h1v1h-1zM27 9h1v1h-1zM29 9h1v1h-1zM30 9h1v1h-1zM31 9h1v1h-1zM32 9h1v1h-1zM0 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM15 10h1v1h-1zM18 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM1 11h1v1h-1zM2 11h1v1h-1zM5 11h1v1h-1zM10 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM16 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM26 11h1v1h-1zM28 11h1v1h-1zM29 11h1v1h-1zM30 11h1v1h-1zM31 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM15 12h1v1h-1zM18 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM24 12h1v1h-1zM25 12h1v1h-1zM28 12h1v1h-1zM29 12h1v1h-1zM1 13h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM10 13h1v1h-1zM12 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM18 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM27 13h1v1h-1zM29 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM32 13h1v1h-1zM1 14h1v1h-1zM2 14h1v1h-1zM4 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM22 14h1v1h-1zM24 14h1v1h-1zM25 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM29 14h1v1h-1zM31 14h1v1h-1zM1 15h1v1h-1zM4 15h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM10 15h1v1h-1zM13 15h1v1h-1zM16 15h1v1h-1zM18 15h1v1h-1zM21 15h1v1h-1zM24 15h1v1h-1zM25 15h1v1h-1zM26 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM29 15h1v1h-1zM30 15h1v1h-1zM3 16h1v1h-1zM5 16h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM20 16h1v1h-1zM22 16h1v1h-1zM23 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM28 16h1v1h-1zM30 16h1v1h-1zM32 16h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM7 17h1v1h-1zM9 17h1v1h-1zM10 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM19 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM26 17h1v1h-1zM27 17h1v1h-1zM29 17h1v1h-1zM30 17h1v1h-1zM0 18h1v1h-1zM1 18h1v1h-1zM6 18h1v1h-1zM7 18h1v1h-1zM12 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM20 18h1v1h-1zM25 18h1v1h-1zM27 18h1v1h-1zM28 18h1v1h-1zM30 18h1v1h-1zM31 18h1v1h-1zM0 19h1v1h-1zM9 19h1v1h-1zM10 19h1v1h-1zM11 19h1v1h-1zM12 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM21 19h1v1h-1zM24 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM27 19h1v1h-1zM28 19h1v1h-1zM29 19h1v1h-1zM30 19h1v1h-1zM31 19h1v1h-1zM1 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM20 20h1v1h-1zM25 20h1v1h-1zM27 20h1v1h-1zM29 20h1v1h-1zM31 20h1v1h-1zM0 21h1v1h-1zM5 21h1v1h-1zM7 21h1v1h-1zM11 21h1v1h-1zM12 21h1v1h-1zM14 21h1v1h-1zM15 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM20 21h1v1h-1zM21 21h1v1h-1zM22 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM0 22h1v1h-1zM3 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM15 22h1v1h-1zM16 22h1v1h-1zM18 22h1v1h-1zM20 22h1v1h-1zM21 22h1v1h-1zM24 22h1v1h-1zM28 22h1v1h-1zM31 22h1v1h-1zM0 23h1v1h-1zM2 23h1v1h-1zM3 23h1v1h-1zM5 23h1v1h-1zM8 23h1v1h-1zM10 23h1v1h-1zM11 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM19 23h1v1h-1zM21 23h1v1h-1zM22 23h1v1h-1zM23 23h1v1h-1zM25 23h1v1h-1zM26 23h1v1h-1zM27 23h1v1h-1zM29 23h1v1h-1zM30 23h1v1h-1zM32 23h1v1h-1zM0 24h1v1h-1zM2 24h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM30 24h1v1h-1zM31 24h1v1h-1zM8 25h1v1h-1zM9 25h1v1h-1zM11 25h1v1h-1zM12 25h1v1h-1zM14 25h1v1h-1zM18 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM24 25h1v1h-1zM28 25h1v1h-1zM30 25h1v1h-1zM32 25h1v1h-1zM0 26h1v1h-1zM1 26h1v1h-1zM2 26h1v1h-1zM3 26h1v1h-1zM4 26h1v1h-1zM5 26h1v1h-1zM6 26h1v1h-1zM9 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM14 26h1v1h-1zM15 26h1v1h-1zM18 26h1v1h-1zM20 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h1v1h-1zM31 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM9 27h1v1h-1zM11 27h1v1h-1zM14 27h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM19 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM22 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM29 27h1v1h-1zM30 27h1v1h-1zM0 28h1v1h-1zM2 28h1v1h-1zM3 28h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM11 28h1v1h-1zM15 28h1v1h-1zM18 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM22 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM31 28h1v1h-1zM0 29h1v1h-1zM2 29h1v1h-1zM3 29h1v1h-1zM4 29h1v1h-1zM6 29h1v1h-1zM8 29h1v1h-1zM11 29h1v1h-1zM14 29h1v1h-1zM15 29h1v1h-1zM16 29h1v1h-1zM19 29h1v1h-1zM22 29h1v1h-1zM24 29h1v1h-1zM25 29h1v1h-1zM28 29h1v1h-1zM30 29h1v1h-1zM31 29h1v1h-1zM32 29h1v1h-1zM0 30h1v1h-1zM2 30h1v1h-1zM3 30h1v1h-1zM4 30h1v1h-1zM6 30h1v1h-1zM8 30h1v1h-1zM10 30h1v1h-1zM11 30h1v1h-1zM13 30h1v1h-1zM14 30h1v1h-1zM17 30h1v1h-1zM18 30h1v1h-1zM20 30h1v1h-1zM21 30h1v1h-1zM23 30h1v1h-1zM26 30h1v1h-1zM27 30h1v1h-1zM29 30h1v1h-1zM30 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM9 31h1v1h-1zM11 31h1v1h-1zM14 31h1v1h-1zM16 31h1v1h-1zM19 31h1v1h-1zM21 31h1v1h-1zM22 31h1v1h-1zM25 31h1v1h-1zM28 31h1v1h-1zM29 31h1v1h-1zM30 31h1v1h-1zM0 32h1v1h-1zM1 32h1v1h-1zM2 32h1v1h-1zM3 32h1v1h-1zM4 32h1v1h-1zM5 32h1v1h-1zM6 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM11 32h1v1h-1zM14 32h1v1h-1zM16 32h1v1h-1zM17 32h1v1h-1zM23 32h1v1h-1zM24 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM29 32h1v1h-1zM31 32h1v1h-1z"/></svg>';
/* ---------- live mind games (host on TV, players on phones or pass-and-play) ---------- */
/* sign-in-free phone link for the copy hosted outside Claude: PeerJS (WebRTC) */
const PEERMODE = !(window.claude && window.claude.use) && typeof window.Peer === "function";

let NET = null,
  joinCode = "",
  netState = "";

function onNet() {
  peers = room ? room.peers() : [];
  netAfter();
}
/* TV sounds for phones joining and answers coming in */
let hadPh = 0,
  hadAns = "",
  hadN = 0;

function netSounds() {
  const p = phoneCount();
  if (p > hadPh) SND.join();
  else if (p < hadPh) SND.leave();
  hadPh = p;
  if (view === "live") ansSounds();
}

function ansSounds() {
  const h = H(),
    n = h.ph === "ask" && !revealing ? Object.keys(acts()).length : 0,
    k = h.g + h.r;
  if (k !== hadAns) {
    hadAns = k;
    hadN = 0;
  }
  if (n > hadN) {
    if (need().length > 1 && n >= need().filter((i) => phoneSet().has(i)).length) SND.allin();
    else SND.locked();
  }
  hadN = n;
}

function netAfter() {
  if (view === "live") renderLive();
  if (view === "play") renderPhone();
  if (wasHost && view !== "play") {
    netSounds();
    tvActs();
    hostUpd();
    if (view === "pixel" && pxPh === "run")
      for (const i in pxPhoneAns())
        if (pxStamp[i] == null) {
          pxStamp[i] = pxLv;
          pxSeq.push(+i);
        }
  }
}

/* The room code belongs to this tab, so it stays the same after a reload. The browser remembers the last one too.
   fresh: a new code for this tab alone, for when another tab is already using the remembered one */
function hostCode(fresh) {
  let c = "";
  try {
    if (!fresh) c = sessionStorage.getItem("fgn26code") || localStorage.getItem("fgn26code") || "";
  } catch (e) {}
  if (!/^[A-Z]{4}$/.test(c)) {
    const L = "ABCDEFGHJKMNPQRSTUVWXYZ";
    c = Array.from({ length: 4 }, () => L[(Math.random() * L.length) | 0]).join("");
  }
  try {
    sessionStorage.setItem("fgn26code", c);
    if (!fresh) localStorage.setItem("fgn26code", c);
  } catch (e) {}
  return c;
}
/* proves to the connection service that a reloaded TV is the same TV, so it gets its room code back at once */
function hostToken() {
  let k = "";
  try {
    k = sessionStorage.getItem("fgn26tok") || newId() + newId();
    sessionStorage.setItem("fgn26tok", k);
  } catch (e) {}
  return k || newId();
}
/* tabs of this browser tell each other which room codes are in use */
const TABS = typeof BroadcastChannel === "function" ? new BroadcastChannel("fgn26host") : null;

let codeUsed = "";

if (TABS)
  TABS.onmessage = ({ data }) => {
    if (NET?.mode === "host" && netState === "on" && data?.ask === NET.code)
      TABS.postMessage({ used: NET.code });
    else if (data?.used) codeUsed = data.used;
  };

const QUIET = 9000,
  /* the service lets go of a TV that vanished after about a minute */
  HOLD = 75000;

function netHost() {
  if (NET && NET.mode === "host") return;
  if (NET) NET.close();
  netState = "wait";
  const conns = new Map(),
    pres = new Map(),
    seen = new Map(),
    t0 = Date.now();
  let own = null,
    pr = null,
    dead = false,
    retry = 0;
  /* phones say hello every 3 seconds; one that has gone quiet shows as not connected, but its last answer still counts */
  let offN = 0;
  const isOff = (k) => Date.now() - (seen.get(k) || 0) > QUIET,
    beat = setInterval(() => {
      const n = [...pres.keys()].filter(isOff).length;
      if (n !== offN) {
        offN = n;
        onNet();
        pushPresence();
      }
    }, 1500);
  const R = {
    mode: "host",
    code: hostCode(),
    presence(p) {
      own = p;
      for (const c of conns.values())
        if (c.open)
          try {
            c.send({ t: "p", p });
          } catch (e) {}
      return Promise.resolve();
    },
    peers() {
      return [{ presence: own }, ...[...pres].map(([k, p]) => ({ presence: p, off: isOff(k) }))];
    },
    close() {
      dead = true;
      clearInterval(beat);
      clearTimeout(retry);
      try {
        pr?.destroy();
      } catch (e) {}
    },
  };
  NET = R;
  room = R;
  roomTried = true;
  /* losing the service doesn't drop phones that are already in. Keep trying to get back to it, so new ones can join */
  const again = (ms = 2500) => {
    clearTimeout(retry);
    retry = setTimeout(() => {
      if (dead) return;
      if (!pr || pr.destroyed) ask();
      else if (pr.disconnected) pr.reconnect();
    }, ms);
  };
  /* another tab may be hosting with this code already: ask first, and give it a moment to answer */
  const ask = () => {
    codeUsed = "";
    TABS?.postMessage({ ask: R.code });
    clearTimeout(retry);
    retry = setTimeout(() => {
      if (dead) return;
      if (codeUsed === R.code) {
        R.code = hostCode(true);
        onNet();
      }
      open();
    }, 120);
  };
  const open = () => {
    const x = (pr = new Peer("fgn26-" + R.code.toLowerCase(), { token: hostToken(), ...window.FGN_PEER }));
    x.on("open", () => {
      netState = "on";
      pushPresence();
      onNet();
    });
    x.on("connection", (c) => {
      conns.set(c.peer, c);
      c.on("open", () => {
        if (own)
          try {
            c.send({ t: "p", p: own });
          } catch (e) {}
      });
      c.on("data", (d) => {
        if (conns.get(c.peer) !== c) return;
        const was = seen.get(c.peer) || 0;
        seen.set(c.peer, Date.now());
        if (d && d.t === "p" && d.p && typeof d.p === "object") {
          pres.set(c.peer, d.p);
          onNet();
        } else if (Date.now() - was > QUIET) onNet();
      });
      c.on("close", () => {
        if (conns.get(c.peer) !== c) return;
        conns.delete(c.peer);
        pres.delete(c.peer);
        seen.delete(c.peer);
        onNet();
        pushPresence();
      });
      c.on("error", () => {});
    });
    x.on("disconnected", () => again());
    x.on("error", (e) => {
      /* "webrtc" is one phone failing to connect. That phone tries again; the TV itself is fine */
      if (dead || e?.type === "webrtc") return;
      if (e?.type === "unavailable-id") {
        x.destroy();
        if (Date.now() - t0 > HOLD) R.code = hostCode(true);
      } else {
        netState = "err";
        onNet();
      }
      again();
    });
  };
  ask();
}

function netJoin(code) {
  if (NET && NET.mode === "phone" && NET.code === code) return;
  if (NET) NET.close();
  netState = "wait";
  let pr = null,
    c = null,
    hostP = null,
    own = null,
    dead = false,
    retry = 0,
    back = 0;
  const beat = setInterval(() => {
    if (c && c.open)
      try {
        c.send({ t: "h" });
      } catch (e) {}
  }, 3000);
  const R = {
    mode: "phone",
    code,
    presence(p) {
      own = p;
      if (c && c.open)
        try {
          c.send({ t: "p", p });
        } catch (e) {}
      return Promise.resolve();
    },
    peers() {
      return [{ presence: own }].concat(hostP ? [{ presence: hostP }] : []);
    },
    close() {
      dead = true;
      clearInterval(beat);
      clearTimeout(retry);
      clearTimeout(back);
      try {
        pr?.destroy();
      } catch (e) {}
    },
  };
  NET = R;
  room = R;
  roomTried = true;
  const again = (ms) => {
    clearTimeout(retry);
    retry = setTimeout(connect, ms);
  };
  const connect = () => {
    if (dead || !pr?.open) return;
    if (c && !c.open) c.close();
    /* a connection that never opens says nothing, so start over after a while */
    again(10000);
    const k = (c = pr.connect("fgn26-" + code.toLowerCase(), { reliable: true }));
    c.on("open", () => {
      if (c !== k) return k.close();
      clearTimeout(retry);
      netState = "on";
      if (own)
        try {
          c.send({ t: "p", p: own });
        } catch (e) {}
      onNet();
    });
    c.on("data", (d) => {
      if (d && d.t === "p" && d.p && typeof d.p === "object") {
        hostP = d.p;
        onNet();
      }
    });
    c.on("close", () => {
      if (c !== k) return;
      hostP = null;
      netState = "wait";
      onNet();
      again(2000);
    });
    c.on("error", () => {});
  };
  /* the service only introduces the phone to the TV. Losing it later changes nothing while the two are still talking */
  const lost = () => {
    clearTimeout(back);
    back = setTimeout(() => {
      if (dead) return;
      if (pr.destroyed) open();
      else if (pr.disconnected) pr.reconnect();
    }, 2000);
  };
  const open = () => {
    const x = (pr = new Peer(window.FGN_PEER || {}));
    x.on("open", () => {
      if (!c?.open) connect();
    });
    x.on("disconnected", lost);
    x.on("error", (e) => {
      if (dead) return;
      if (e?.type === "peer-unavailable") {
        if (c?.open) return;
        netState = "nohost";
        onNet();
        again(3000);
      } else if (e?.type === "webrtc") {
        if (!c?.open) again(1500);
      } else {
        lost();
        if (c?.open) return;
        netState = "err";
        onNet();
      }
    });
  };
  open();
}

let roomTried = false,
  room = null,
  peers = [],
  myId = null,
  myIdx = null,
  myAns = null;
/* a phone remembers its player by id; myIdx is where that player is in the TV's list right now */
try {
  const v = localStorage.getItem("fgn26me");
  if (/^[a-z0-9]{8}$/.test(v || "")) myId = v;
} catch (e) {}

const setMe = (id) => {
  myId = id;
  try {
    id ? localStorage.setItem("fgn26me", id) : localStorage.removeItem("fgn26me");
  } catch (e) {}
};

const pIdx = (pr) =>
  pr && pr.role === "player" && pr.pid ? S.players.findIndex((p) => p.id === pr.pid) : -1;

function phoneSet() {
  const s = new Set();
  for (const pe of peers) {
    const i = pe.off ? -1 : pIdx(pe.presence);
    if (i >= 0) s.add(i);
  }
  return s;
}

function phoneAns(r, f) {
  const out = {};
  for (const pe of peers) {
    const pr = pe.presence || {},
      i = pIdx(pr),
      a = pr.ans;
    if (i >= 0 && a && typeof a === "object" && a.r === r) out[i] = f(a.v);
  }
  return out;
}
/* "is this player's phone here?" badge on the host screen */
const pstIn = (i) => {
  const on = phoneSet().has(i);
  return {
    on,
    h: (on ? "📱 " : "📵 ") + esc(P(T[on ? "ps_on" : "ps_off"])),
  };
};

const pst = (i) => {
  const x = pstIn(i);
  return `<span class="pst${x.on ? "" : " off"}" data-ps="${i}">${x.h}</span>`;
};
/* who has answered so far */
function inUpd() {
  const a = view === "trivia" && !tShown ? tAns() : null,
    on = phoneSet();
  if ($("tin") && a)
    $("tin").innerHTML =
      `<span>${esc(tp("in_ans"))}</span>` +
      S.players
        .map(
          (_, i) =>
            `<span class="aw${i in a ? " in" : ""}" style="--c:${col(i)}">${av(i)}${esc(nm(i))} ${i in a ? "✓" : on.has(i) ? "…" : "📵"}</span>`,
        )
        .join("");
  if ($("pxin"))
    $("pxin").textContent = ` · 📱 ${Object.keys(pxPhoneAns()).length} / ${on.size} ${P(T.px_phone)}`;
}

function hostUpd() {
  for (const el of document.querySelectorAll("[data-ps]")) {
    const x = pstIn(+el.dataset.ps);
    el.classList.toggle("off", !x.on);
    el.innerHTML = x.h;
  }
  for (const el of document.querySelectorAll("[data-join]")) el.innerHTML = joinHTML();
  inUpd();
  joinTag();
  if (view === "wheel" && !wSpin) wWhoDraw();
  if (view === "reveal") rvUpd();
}
/* phones connected / people in the game */
function joinTag() {
  const c = phoneCount() + "/" + N();
  $("jcount").textContent = c;
  $("bJoin").setAttribute("aria-label", tp("joinBtn") + " " + c);
}

function showJoin() {
  if (view === "pixel") pxPause(true);
  $("modIn").innerHTML =
    `<div class="join" data-join>${joinHTML()}</div><button class="pri big" id="jok" style="width:100%;margin-top:14px">${t("got")}</button>`;
  $("mod").hidden = false;
  $("jok").onclick = modHide;
}
/* players joining from their phones */
const blankP = (p) => !p.n.trim() || /^Player \d+$/.test(p.n.trim());

const canAdd = () =>
  N() < 8 && !ladInProgress() && view !== "podium" && !(view === "ladder" && lstage === "play");

function joinAs(id, n) {
  n = String(n || "")
    .trim()
    .slice(0, 24);
  if (!n || !/^[a-z0-9]{8}$/.test(id) || S.players.some((p) => p.id === id)) return;
  const on = phoneSet();
  let k = S.players.findIndex((p, i) => !on.has(i) && p.n.trim().toLowerCase() === n.toLowerCase());
  if (k < 0) k = S.players.findIndex((p, i) => !on.has(i) && blankP(p));
  if (k < 0) {
    if (!canAdd()) return;
    const used = S.players.map((p) => p.c);
    S.players.push({ n: "", c: PAL.find((c) => !used.includes(c)) || PAL[0] });
    S.scores.push(0);
    S.lad = null;
    k = N() - 1;
  }
  const was = S.players[k].id;
  for (const g of [S.pxg, S.tg])
    if (g[was]) {
      g[id] = g[was];
      delete g[was];
    }
  if (S.rem && S.rem === was) S.rem = id;
  S.players[k].n = n;
  S.players[k].id = id;
  save();
  SND.name();
  renderSB();
  if (view === "home" && $("mod").hidden) R.home();
  else if (view === "setup" && stab === "players" && !document.activeElement?.closest("input")) setupBody();
}

function hostSt() {
  if (held) return held;
  const h = H();
  return {
    g: h.g,
    r: h.r,
    ph: h.ph,
    G: gPub(),
    res: h.res,
    msg: h.msg,
    pl: ((on) => S.players.map((p, i) => ({ n: nm(i), c: col(i), id: p.id, on: on.has(i) })))(phoneSet()),
    add: canAdd() || S.players.some((p, i) => blankP(p)),
    sc: S.scores,
    t: h.t,
  };
}

let wasHost = false,
  myAct = null,
  actTm = 0;

const seenActs = new Set();

function tvInfo() {
  if (view === "reveal") return rvInfo();
  if (view === "ladder" && lstage === "play" && ladLive()) {
    const L = S.lad;
    if (L.pk) {
      const p = pkCur();
      return {
        g: "ladder",
        k: p == null ? "end" : "pick",
        p: p ?? null,
        opts: pkLeft().map((k) => ({ k, t: splitBi(L.pz[k]) })),
      };
    }
    const tu = ladBusy ? { k: "busy" } : ladTurn();
    return {
      g: "ladder",
      k: tu.k,
      p: tu.p ?? null,
      free: tu.k === "lane" ? ladFree() : [],
      sw: tu.k === "swap" ? swapWith(tu.p) : [],
      nc: tu.k === "add" ? ladCands(tu.p).length : 0,
      pop: giftNow,
    };
  }
  if (view === "pixel") {
    const { D, k } = pxCur();
    return {
      g: "pixel",
      r: pxR,
      ph: pxDone() ? "done" : pxPh,
      opts: pxOpt.map((o) => {
        try {
          return pxT_(D, o);
        } catch (e) {
          return ["", ""];
        }
      }),
      ok: pxPh === "shown" ? pxOpt.indexOf(k) : -1,
    };
  }
  if (view === "trivia") {
    const q = tq();
    if (q && tDone()) return { g: "trivia", ph: "done" };
    if (q)
      return {
        g: "trivia",
        r: tR,
        ph: tShown ? "shown" : tRev || tSnap ? "lock" : "ask",
        q: q.q,
        o: q.o.slice(0, 4),
        ok: tShown ? ci(q.a, 0, 3) : -1,
      };
  }
  if (view === "wheel") return { g: "wheel", p: wWho(), busy: wSpin || !wItems().length };
  if (view === "podium" && podPh === "game" && tb)
    return { g: "tb", p: tb.alive[tb.turn], ph: tb.st, box: tb.box.map((b) => b || 0), out: tb.out };
  return { g: view };
}

function pushPresence() {
  if (!room) return;
  let p;
  if (view === "live") p = { role: "host", st: { ...hostSt(), rem: remInfo() } };
  else if (view === "play")
    p = myId || myAct ? { role: "player", pid: myId, ans: myAns, act: myAct } : { role: null };
  else if (wasHost)
    p = { role: "host", st: { ...hostSt(), v: view, tv: tvInfo(), rem: remInfo(), t: Date.now() } };
  else p = { role: null };
  room.presence(p).catch(() => {});
}
/* a phone asks the TV to do the current player's ladder move */
function tvActs() {
  for (const pe of peers) {
    const pr = pe.presence || {};
    if (pr.role !== "player" || !pr.act || typeof pr.act !== "object") continue;
    const a = pr.act;
    if (seenActs.has(a.id)) continue;
    seenActs.add(a.id);
    if (a.a === "join") joinAs(String(pr.pid), a.n);
    else if (a.a === "rem") remAct(pIdx(pr), a);
    else tvAct(pIdx(pr), String(a.a), +a.v);
    /* always answer, so a button on the phone never stays greyed out */ pushPresence();
  }
}

function tvAct(i, a, v) {
  if (i < 0) return;
  if (view === "reveal") {
    rvAct(i, a, v);
    return;
  }
  if (a === "spin") {
    if (view === "wheel" && !wSpin && wWho() === i) wGo();
    return;
  }
  if (a === "tb") {
    if (
      view === "podium" &&
      podPh === "game" &&
      tb?.st === "ask" &&
      tb.alive[tb.turn] === i &&
      v >= 0 &&
      v < tb.box.length
    )
      tbPick(v);
    return;
  }
  if (a === "pick") {
    if (
      view === "ladder" &&
      lstage === "play" &&
      ladLive() &&
      S.lad.pk &&
      pkCur() === i &&
      pkLeft().includes(v)
    )
      pkPick(i, v);
    return;
  }
  if (view !== "ladder" || lstage !== "play" || !ladLive() || S.lad.pk) return;
  const L = S.lad,
    tu = ladTurn();
  if (a === "cont") {
    if (giftNow && giftNow.i === i) $("gnext")?.click();
    return;
  }
  if (ladBusy || giftNow || tu.p !== i) return;
  if (a === "lane" && tu.k === "lane" && !Object.values(L.lane).includes(v) && v >= 0 && v < L.n) {
    L.lane[i] = v;
    save();
    ac();
    SND.join();
    ladBoard();
  } else if (a === "add" && tu.k === "add") {
    const sp = ladCands(i)[v];
    if (sp) {
      L.rungs.push(sp.slice());
      L.xr.push([sp[0], sp[1], i]);
      L.add[i] = sp.slice();
      save();
      ac();
      SND.coin();
      SND.up();
      confetti(40);
      ladBoard();
    }
  } else if (a === "skip" && tu.k === "add") {
    L.add[i] = null;
    save();
    SND.tock();
    ladBoard();
  } else if (a === "swap" && tu.k === "swap") ladSwap(i, v);
  else if (a === "go" && tu.k === "go") ladGo(i);
}

const phoneCount = () => phoneSet().size;

function hostSync() {
  H().t = Date.now();
  save();
  pushPresence();
  if (view === "live") renderLive();
}

const answers = () => phoneAns(H().r, (v) => v);
/* has every connected phone answered? Says yes after a moment, so the last answer shows on the TV first.
   o remembers the round: a phone that dropped out without answering gets a few seconds to come back */
const allNew = () => ({ seen: new Set(), t: 0 });

function allIn(o, A) {
  const on = phoneSet(),
    now = performance.now();
  for (const i of on) o.seen.add(i);
  if (!on.size || !$("mod").hidden || [...on].some((i) => !(i in A))) {
    o.t = 0;
    return false;
  }
  const gone = [...o.seen].some((i) => !(i in A));
  if (!o.t) {
    o.t = now;
    if (!gone) SND.allin();
  }
  return now - o.t >= (gone ? 6000 : 900);
}
/* QR code, room code and phone count */
function joinHTML() {
  const pc = phoneCount();
  if (PEERMODE) {
    const code = NET?.mode === "host" ? NET.code : hostCode(),
      url = location.href.split("#")[0] + "#play-" + code;
    return `<h3>${t("j_title")}</h3><div class="qr">${liveQR(url)}</div><div style="text-align:center"><div class="note">${esc(tp("j_code"))}</div><div class="d" style="font-size:clamp(40px,4vw,64px);letter-spacing:.15em;color:var(--gold)">${esc(code)}</div></div><ol><li>${esc(tp("j1"))}</li><li>${esc(tp("j3"))}</li></ol><div style="text-align:center"><span class="pill${pc ? " on" : netState === "on" ? " ok" : ""}">${netState === "on" ? pc + " " + esc(pick(T.j_on)) : esc(pick(netState === "err" ? T.j_err : T.j_wait))}</span></div><p class="note">${esc(tp("j_wifi"))}</p><div class="url">${esc(url)}</div>`;
  }
  return `<h3>${t("j_title")}</h3><div class="qr">${QR}</div><ol><li>${esc(tp("j1"))}</li><li>${esc(tp("j2"))}</li><li>${esc(tp("j3"))}</li></ol>${room ? `<div style="text-align:center"><span class="pill${pc ? " on" : ""}">${pc} ${esc(pick(T.j_on))}</span></div>` : `<p class="note">${esc(tp("j_off"))}</p>`}<div class="url">${esc(ARTURL)}</div>`;
}

function liveQR(url) {
  if (typeof window.qrcode !== "function") return QR;
  try {
    const q = window.qrcode(0, "M");
    q.addData(url);
    q.make();
    const n = q.getModuleCount();
    let d = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><path fill="#14070a" d="${d}"/></svg>`;
  } catch (e) {
    return QR;
  }
}
