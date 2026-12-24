let S;
/* ---------- state ---------- */
function defS() {
  const st = {
    v: 3,
    pxn: 10,
    pxc: 0,
    pxg: {},
    lang: "both",
    players: ["Player 1", "Player 2", "Player 3", "Player 4", "Player 5"].map((n, i) => ({ n, c: PAL[i] })),
    prizes: ["Gift card 상품권", "Chocolate 초콜릿", "$10", "Lottery ticket 복권", "Face masks 마스크팩"],
    scores: [0, 0, 0, 0, 0],
    qs: clone(DQS),
    words: clone(DWORDS),
    mins: clone(DMIN),
    sound: true,
    voice: false,
    night: false,
    rem: null,
    theme: "holiday",
    sbOn: false,
    seen: {},
    ladders: null,
    lad: null,
    wins: [],
    won: null,
    wsrc: "players",
    wlist: "",
    wout: [],
    wrm: false,
    qord: [],
    qi: 0,
    tn: 10,
    tc: 0,
    tg: {},
    tsec: 20,
    word: [],
    wi: 0,
    csec: 60,
    H: {
      g: null,
      r: Math.floor(Date.now() / 1000) % 1e8,
      ph: "idle",
      G: null,
      res: [],
      msg: ["", ""],
      last: null,
      t: 0,
    },
  };
  return st;
}

function fix(st) {
  const d = defS();
  for (const k in d) if (st[k] === undefined) st[k] = d[k];
  if (!Array.isArray(st.players) || st.players.length < 2) st.players = d.players;
  st.players = st.players
    .slice(0, 8)
    .map((p, i) => ({
      n: String(p?.n ?? "").slice(0, 24),
      c: PAL.includes(p?.c) ? p.c : PAL[i % 8],
      id: /^[a-z0-9]{8}$/.test(p?.id) ? p.id : newId(),
    }));
  const n = st.players.length;
  st.scores = Array.from({ length: n }, (_, i) => (Number.isFinite(+st.scores?.[i]) ? +st.scores[i] : 0));
  /* wins: the list for the whole visit. won: names already credited for the current game */
  st.wins = (Array.isArray(st.wins) ? st.wins : [])
    .filter((w) => w && String(w.n ?? "").trim())
    .map((w) => ({
      n: String(w.n).trim().slice(0, 24),
      c: PAL.includes(w.c) ? w.c : PAL[0],
      w: ci(w.w, 0, 9999),
    }));
  st.won = Array.isArray(st.won) ? st.won.map(String) : null;
  if (!Array.isArray(st.prizes)) st.prizes = [];
  st.prizes = st.prizes.map(String);
  if (!Array.isArray(st.qs)) st.qs = d.qs;
  st.qs = st.qs
    .filter((q) => q && Array.isArray(q.q) && Array.isArray(q.o))
    .map((q) => ({
      ...q,
      o: [0, 1, 2, 3].map((k) => (Array.isArray(q.o[k]) ? q.o[k] : ["", ""])),
      a: ci(q.a, 0, 3),
    }));
  if (!Array.isArray(st.words)) st.words = d.words;
  if (!Array.isArray(st.mins)) st.mins = d.mins;
  st.mins = st.mins
    .filter((m) => Array.isArray(m) && Array.isArray(m[0]) && Array.isArray(m[1]))
    .map((m) => [0, 1].map((k) => [0, 1].map((l) => String(m[k][l] ?? ""))));
  /* saved lists still holding untouched old sample questions get the new ones; added or edited questions are kept */
  if (st.qs.some((q) => OLDQ.has(qKey(q)))) {
    st.qs = [...st.qs.filter((q) => !OLDQ.has(qKey(q))), ...clone(DQS)];
    st.qord = [];
    st.qi = 0;
  }
  if (!["en", "ko", "both"].includes(st.lang)) st.lang = "both";
  if (!st.H || typeof st.H !== "object" || (st.H.g && !LG[st.H.g]) || (st.H.ph !== "idle" && !st.H.G))
    st.H = Object.assign(d.H, { r: (+st.H?.r || d.H.r) + 1 });
  if (!st.seen || typeof st.seen !== "object") st.seen = {};
  if (!st.lv3) {
    delete st.seen.ladder;
    st.lv3 = 1;
  }
  if (!Array.isArray(st.ladders)) st.ladders = exampleLadders(st);
  if (!st.xmas26) {
    st.xmas26 = 1;
    if (!st.ladders.some((L) => L.id === "xmas")) st.ladders.unshift(XMAS_LAD());
  }
  /* saved ladders still holding the untouched old sample stops get the holiday list; edited ones are kept */
  if (!st.xstops26) {
    st.xstops26 = 1;
    const old = DSTOPS.map(rowFromLine);
    for (const L of st.ladders) if (L && sameStops(L.stops, old)) L.stops = XMAS_LAD().stops;
  }
  /* the old sample prizes were in won; saved games get the dollar versions */
  const usd = (a) =>
    Array.isArray(a) ? a.map((x) => (x === "₩10,000" ? "$10" : x === "₩5,000" ? "$5" : x)) : a;
  st.prizes = usd(st.prizes);
  for (const L of st.ladders) if (L) L.prizes = usd(L.prizes);
  return st;
}

function load() {
  let st = null;
  try {
    st = JSON.parse(localStorage.getItem("fgn26v3") || "null");
  } catch (e) {}
  if (!st) {
    st = defS();
    try {
      const o = JSON.parse(localStorage.getItem("fgn26") || "null");
      if (o && Array.isArray(o.names)) {
        st.players = o.names.slice(0, 8).map((n, i) => ({ n: String(n), c: PAL[i] }));
        st.prizes = (o.prizes || st.prizes).map(String);
        st.scores = (o.scores || []).map(Number);
        if (o.lang) st.lang = o.lang;
      }
    } catch (e) {}
  }
  return fix(st);
}

let saveT = 0;

const save = () => {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    joinTag();
    try {
      localStorage.setItem("fgn26v3", JSON.stringify(S));
    } catch (e) {}
  }, 150);
};

const N = () => S.players.length;

const nm = (i) => (S.players[i]?.n || "").trim() || pick(["Player ", "참가자 "]) + (i + 1);

const col = (i) => S.players[i]?.c || PAL[i % 8];

const ini = (n) => {
  const m = /^(Player|참가자)\s*(\d+)$/.exec(String(n).trim());
  return esc(m ? m[2] : ([...String(n).trim()][0] || "?").toUpperCase());
};

const av = (i, cls = "") =>
  `<span class="av ${cls}" data-h="${i % 4}" style="--c:${col(i)}">${ini(nm(i))}</span>`;
