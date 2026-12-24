function bands(k, R = rowsFor(k)) {
  const r = [];
  for (let j = 0; j < k; j++) r.push(Math.round(((j + 1) * (R - 1)) / (k + 1) - 0.5));
  return [...new Set(r)].filter((b) => b >= 0 && b < R - 1);
}

const stopIt = (s) => {
  const L = S.lad?.st || [];
  return L.length ? L[s.k % L.length] : null;
};

const stopIcon = (it) => (!it ? "★" : it.pts > 0 ? "+" + it.pts : it.pts < 0 ? "−" + -it.pts : "★");

const stopText = (it) => P(it.t) || (it.pts > 0 ? "+" : "") + it.pts + " " + pick(T.pts);

function newLad(L) {
  const n = N(),
    r = [],
    ROWS = rowsFor(L.ns);
  /* with 2 or 3 players every rung fills its row, so keep some rows empty for the extra rungs */
  const gap = new Set(n <= 3 ? shuffle(Array.from({ length: ROWS }, (_, k) => k)).slice(0, n + 3) : []);
  for (let row = 0; row < ROWS; row++) {
    if (gap.has(row)) continue;
    const used = new Set();
    const k = 1 + ((Math.random() * Math.max(1, Math.floor((n - 1) / 2))) | 0);
    for (let j = 0; j < k * 3 && used.size < k; j++) {
      const a = (Math.random() * (n - 1)) | 0;
      if ([...used].some((b) => Math.abs(b - a) <= 1)) continue;
      used.add(a);
    }
    used.forEach((a) => r.push([row, a]));
  }
  for (let c = 0; c < n - 1; c++)
    if (!r.some((x) => x[1] === c)) {
      for (let tries = 0; tries < 30; tries++) {
        const row = (Math.random() * ROWS) | 0;
        if (!gap.has(row) && !r.some((x) => x[0] === row && Math.abs(x[1] - c) <= 1)) {
          r.push([row, c]);
          break;
        }
      }
    }
  const st = stopsOf(L),
    stops = [];
  if (st.length) {
    let bag = [];
    for (const b of bands(ci(L.ns, 0, MAXSTOPS), ROWS))
      for (let c = 0; c < n; c++) {
        if (!bag.length) bag = shuffle([...st.keys()]);
        stops.push({ b, c, k: bag.pop() });
      }
  }
  const pz = (L.prizes || []).map((p) => String(p).trim()).filter(Boolean);
  return {
    n,
    pid: L.id,
    name: L.name,
    rungs: r,
    done: [],
    ord: shuffle(Array.from({ length: n }, (_, i) => i)),
    hide: false,
    stops,
    st,
    pz,
    ns: ci(L.ns, 0, MAXSTOPS),
    rows: ROWS,
    gp: L.gp === "pick" ? "pick" : "luck",
    sord: shuffle(Array.from({ length: n }, (_, i) => i)),
    prog: {},
    lane: {},
    add: {},
    xr: [],
    cand: {},
    bon: shuffle(Array.from({ length: n }, (_, k) => BONK[k % BONK.length])),
  };
}

function ladPrize(slot) {
  const k = S.lad.ord[slot];
  const p = (S.lad.pz?.[k] || "").trim();
  return p ? P(splitBi(p)) : pick(T.dud);
}

function trace(i) {
  const ROWS = LROWS();
  let c = S.lad.lane?.[i] ?? i;
  const pts = [[c, -1]],
    cols = [];
  for (let r = 0; r < ROWS; r++) {
    if (S.lad.rungs.some((x) => x[0] === r && x[1] === c)) {
      pts.push([c, r], [c + 1, r]);
      c++;
    } else if (S.lad.rungs.some((x) => x[0] === r && x[1] === c - 1)) {
      pts.push([c, r], [c - 1, r]);
      c--;
    }
    cols.push(c);
  }
  pts.push([c, ROWS]);
  return { end: c, pts, cols };
}

const myStops = (i) => {
  const tr = trace(i);
  return (S.lad.stops || []).filter((s) => tr.cols[s.b] === s.c).sort((a, b) => a.b - b.b);
};

let ladBusy = false,
  ladAnim = null,
  lstage = "pick",
  ladNext = null,
  led = null,
  lstep = 1;

const ladLive = () => S.lad && S.lad.st && S.lad.n === N();

const ladInProgress = () =>
  ladLive() &&
  (S.lad.done.length > 0 || Object.keys(S.lad.lane || {}).length > 0) &&
  S.lad.done.length < S.lad.n;

function ladMig() {
  const L = S.lad;
  if (L && !L.prog) L.prog = {};
  if (!L || L.lane) return;
  const id = Array.from({ length: L.n }, (_, i) => i);
  L.sord = id;
  L.lane = Object.fromEntries(id.map((i) => [i, i]));
  L.add = Object.fromEntries(id.map((i) => [i, null]));
  L.xr = [];
  L.cand = {};
  L.hide = false;
  L.bon = L.bon || shuffle(id.map((k) => BONK[k % BONK.length]));
}

let robbed = -1;

function applyBonus(i, k) {
  robbed = -1;
  const s = S.scores[i];
  if (k === "x2") {
    const d = Math.max(0, s);
    if (d) addPts(i, d, true);
    return d;
  }
  const m = { p3: 3, p2: 2, p1: 1, z: 0, m1: -1 }[k];
  if (m != null) {
    if (m) addPts(i, m, true);
    return m;
  }
  if (k === "st") {
    let L = -1;
    S.scores.forEach((v, j) => {
      if (j !== i && v > 0 && (L < 0 || v > S.scores[L])) L = j;
    });
    if (L >= 0) {
      robbed = L;
      addPts(L, -1, true);
    }
    addPts(i, 1, true);
    return 1;
  }
  return 0;
}
/* a "swap ladders" stop, spotted by its wording so it also works when typed into a custom ladder */
const isSwap = (it) =>
  !!it &&
  it.t.some(
    (x) =>
      /\b(swap|switch|trade|exchange)\b.*\b(ladder|lane)s?\b/i.test(x) ||
      /(사다리|줄).*(바꾸|바꿔|교환)/.test(x),
  );

/* a "move again" stop, spotted the same way: that player goes once more before anyone else */
const isAgain = (it) =>
  !!it &&
  it.t.some(
    (x) =>
      /\b(move|go) again\b|\b(extra|bonus) (turn|move)\b/i.test(x) ||
      /한\s*번\s*더\s*(이동|가|출발|내려)/.test(x),
  );

const swapWith = (i) => S.players.map((_, j) => j).filter((j) => j !== i && !S.lad.done.includes(j));
/* which stops each player really landed on; after a swap this no longer matches the path they are on */
const ladGot = () =>
  S.lad.got ||
  (S.lad.got = Object.fromEntries(
    S.players.map((_, i) => [
      i,
      myStops(i)
        .slice(0, S.lad.prog[i] || 0)
        .map((s) => ({ k: s.k })),
    ]),
  ));
/* trade the ladder and how far down it each one is, so both tokens change places exactly */
function ladSwap(i, j) {
  const L = S.lad;
  if (L.sw !== i || !swapWith(i).includes(j)) return;
  [L.lane[i], L.lane[j]] = [L.lane[j], L.lane[i]];
  [L.prog[i], L.prog[j]] = [L.prog[j] || 0, L.prog[i] || 0];
  delete L.sw;
  save();
  ac();
  SND.whoosh();
  SND.up();
  banner(t("ls_swapped"), `${nm(i)} ⇄ ${nm(j)}`, "", 2600);
  say([`${nm(i)} and ${nm(j)} swap ladders!`, `${nm(i)}, ${nm(j)} 사다리 교환!`]);
  ladBoard();
}
/* whose turn: setup (lane, then one extra rung or skip) for each player, then the run */
function ladTurn() {
  const L = S.lad;
  for (const p of L.sord) {
    if (L.lane[p] == null) return { k: "lane", p };
    if (!(p in L.add)) return { k: "add", p };
  }
  if (L.sw != null) return { k: "swap", p: L.sw };
  if (L.more != null && !L.done.includes(L.more)) return { k: "go", p: L.more };
  let p = null;
  for (const q of L.sord)
    if (!L.done.includes(q) && (p == null || (L.prog[q] || 0) < (L.prog[p] || 0))) p = q;
  return p == null ? { k: "end" } : { k: "go", p };
}

function ladCands(p) {
  const L = S.lad;
  if (L.cand[p]) return L.cand[p];
  const R = LROWS(),
    n = L.n,
    ok = [];
  for (let r = 0; r < R; r++)
    for (let c = 0; c < n - 1; c++)
      if (!L.rungs.some((x) => x[0] === r && Math.abs(x[1] - c) <= 1)) ok.push([r, c]);
  const pick4 = [],
    usedR = new Set();
  for (const sp of shuffle(ok)) {
    if (pick4.length >= 4) break;
    if (usedR.has(sp[0])) continue;
    usedR.add(sp[0]);
    pick4.push(sp);
  }
  return (L.cand[p] = pick4);
}

function playLadder(id) {
  const L = ladById(id);
  if (!L) return;
  S.lad = newLad(L);
  save();
  lstage = "play";
  SND.whoosh();
  R.ladder();
}

const ladFree = () => {
  const L = S.lad;
  return Array.from({ length: L.n }, (_, c) => c).filter((c) => !Object.values(L.lane).includes(c));
};

const isPk = () => S.lad?.gp === "pick";

const pkPrize = (i) => {
  const k = S.lad.picks?.[i];
  return k == null ? "" : k < 0 ? pick(T.dud) : P(splitBi(S.lad.pz[k]));
};

const pkLeft = () => {
  const v = Object.values(S.lad.picks || {});
  return S.lad.pz.map((_, k) => k).filter((k) => !v.includes(k));
};

const pkCur = () => (pkLeft().length ? (S.lad.porder || []).find((i) => S.lad.picks[i] == null) : undefined);
