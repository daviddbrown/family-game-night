/* every ladder played, kept under Settings: who landed on what, and the prize each one won */
Object.assign(T, {
  s_llog: ["Ladder log", "사다리 기록"],
  s_llnote: [
    "Every stop and prize from the ladders you've played, newest first. The last 30 games are kept.",
    "지금까지 한 사다리의 중간 칸과 상품 기록이에요. 최근 게임이 먼저 나오고 30개까지 저장돼요.",
  ],
  s_llnone: [
    "Nothing here yet. Play a ladder and it shows up here.",
    "아직 기록이 없어요. 사다리를 하면 여기에 나와요.",
  ],
  s_llpart: ["not finished", "진행 중"],
  s_llclr: ["Clear the log", "기록 지우기"],
  c_llog: ["Clear the ladder log? This can't be undone.", "사다리 기록을 지울까요? 되돌릴 수 없어요."],
});

const LLMAX = 30;

const ladLogs = () => (Array.isArray(S.llog) ? S.llog.filter((g) => g && Array.isArray(g.rows)) : []);

/* writes the current ladder into the log, replacing its earlier entry, so an unfinished game is kept too */
function ladLog() {
  const L = S.lad;
  if (!L || (!L.done.length && !Object.values(L.prog).some((x) => x))) return;
  if (!L.lid) {
    L.lid = newId();
    L.lt = Date.now();
  }
  const g = {
    id: L.lid,
    at: L.lt,
    name: L.name,
    end: L.done.length >= L.n && (!isPk() || !L.pz.length || (!!L.porder && pkCur() == null)),
    rows: S.players.map((_, i) => {
      const win = [],
        fin = L.done.includes(i) ? trace(i).end : -1;
      if (fin >= 0 && isPk()) win.push(BON[L.bon[fin]]);
      const k = isPk() ? L.picks?.[i] : fin >= 0 ? L.ord[fin] : null;
      if (k != null) win.push(L.pz[k] ? splitBi(L.pz[k]) : T.dud);
      return {
        n: nm(i),
        c: col(i),
        s: (ladGot()[i] || [])
          .map(stopIt)
          .filter(Boolean)
          .map((it) => ({ t: it.t, p: it.pts })),
        w: win,
      };
    }),
  };
  const all = ladLogs(),
    at = all.findIndex((x) => x.id === g.id);
  if (at < 0) all.unshift(g);
  else all[at] = g;
  S.llog = all.slice(0, LLMAX);
  save();
}

/* the Settings page */
function ladLogHtml() {
  const all = ladLogs();
  if (!all.length) return `<p class="note">${esc(tp("s_llnone"))}</p>`;
  const pair = (x) => (Array.isArray(x) ? P(x.map(String)) : ""),
    when = (at) =>
      new Date(+at || 0).toLocaleString(S.lang === "ko" ? "ko-KR" : "en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
  return `<p class="note">${esc(tp("s_llnote"))}</p>${all
    .map(
      (g, i) =>
        `<details class="qe llg" ${i ? "" : "open"}><summary><b>${esc(when(g.at))}</b><span>${esc(P(splitBi(g.name)) || P(T.lp_untitled))}${g.end ? "" : ` · ${esc(P(T.s_llpart))}`}</span></summary>${g.rows
          .map(
            (r) =>
              `<div class="llp" style="--c:${PAL.includes(r.c) ? r.c : PAL[0]}"><b>${esc(r.n)}</b><ul>${(r.s || []).map((s) => `<li>★ ${esc(pair(s.t) || stopText({ t: ["", ""], pts: ci(s.p, -9, 9) }))}</li>`).join("")}${(r.w || []).map((w) => `<li class="win">🏆 ${esc(pair(w))}</li>`).join("")}</ul></div>`,
          )
          .join("")}</details>`,
    )
    .join("")}<div><button class="dng" id="llclr">${t("s_llclr")}</button></div>`;
}
