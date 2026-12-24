/* the board */
function ladBoard() {
  const n = N(),
    L = S.lad;
  let tu = ladTurn();
  while (tu.k === "add" && !ladCands(tu.p).length) {
    L.add[tu.p] = null;
    tu = ladTurn();
  }
  const nmT = (k, p) => T[k].map((x) => x.replace("{n}", nm(p)));
  const H = (pair, sub) =>
    `<h2>${esc(main(pair))}${S.lang === "both" ? `<small>${esc(pair[0])}</small>` : ""}</h2>${sub ? `<p>${esc(P(sub))}</p>` : ""}`;
  /* picking lanes and rungs needs the whole board in view; it stretches out once the run starts */
  const run = tu.k !== "lane" && tu.k !== "add";
  let card = "";
  const kick = `<div class="kick">${esc(P(splitBi(L.name)))}</div>`;
  if (tu.k === "lane")
    card = `<span class="pill">${esc(P(T.ls_step))} ${L.sord.indexOf(tu.p) + 1} / ${n}</span><div class="tx">${kick}${H(nmT("ls_lane", tu.p), T.ls_lanesub)}${pst(tu.p)}</div><div class="bar"><button id="lturn">⏭ ${t("auto_b")}</button><button id="lquick">${t("ls_quick")}</button></div>`;
  else if (tu.k === "add")
    card = `<span class="pill">${esc(P(T.ls_step))} ${L.sord.indexOf(tu.p) + 1} / ${n}</span><div class="tx">${kick}${H(nmT("ls_add", tu.p), T.ls_addsub)}${pst(tu.p)}</div><div class="bar"><button id="lturn">⏭ ${t("auto_b")}</button><button id="lquick">${t("ls_quick")}</button></div>`;
  else if (tu.k === "go")
    card = `<span class="pill">${esc(P(T.ls_round))} ${(L.prog[tu.p] || 0) + 1}</span><div class="tx">${kick}${H(nmT("ls_go", tu.p), T.ls_gosub)}${pst(tu.p)}</div><div class="bar"><button id="lturn">⏭ ${t("auto_b")}</button></div>`;
  else if (tu.k === "swap")
    card = `<span class="pill">⇄</span><div class="tx">${kick}${H(nmT("ls_swap", tu.p), T.ls_swapsub)}${pst(tu.p)}</div><div class="bar"><button id="lturn">⏭ ${t("auto_b")}</button></div>`;
  else
    card = `<span class="pill">🏁</span><div class="tx">${kick}${H(T.ls_end, isPk() && L.pz.length ? T.ls_endpk : T.ls_endsub)}</div><div class="bar">${isPk() && L.pz.length ? `<button class="gold big" id="lpk">👑 ${t("l_pickgo")}</button>` : ""}<button class="${isPk() && L.pz.length ? "" : "pri big"}" id="lnew2">${t("l_again")}</button></div>`;
  $("view").innerHTML = `<div class="v board"><div class="stepc${run ? " stick" : ""}">${card}</div>
  <div class="lgrid" id="ltop" inert style="--n:${n}"></div><div class="lfig" id="lfig" style="min-height:${run ? `max(${LROWS() * 84}px,150vh)` : `min(${240 + L.ns * 22}px,max(290px,35vh))`}"><span class="bow l">🎀</span><span class="bow r">🎀</span><svg id="lsvg"></svg></div>
  <div class="grand">${isPk() ? "👑 " + esc(P(["Bottom bonus", "도착 보너스"])) : "🏆 " + esc(tp("l_grand"))}</div><div class="lgrid" id="lbot" style="--n:${n}"></div>
  <div class="lres" id="lres"></div>
  <div class="bar"><button id="lnew">${t("l_again")}</button><button id="lpick">${t("l_other")}</button></div></div>`;
  ladTop();
  ladBot();
  ladDraw();
  const again = () => {
    if (ladBusy) return;
    const LL = ladById(L.pid) || {
      id: L.pid,
      name: L.name,
      prizes: L.pz,
      stops: L.st.map((s) => ({ x: s.t[0] === s.t[1] ? s.t[0] : s.t.join(" / "), p: s.pts })),
      ns: L.ns,
      gp: L.gp,
    };
    S.lad = newLad(LL);
    save();
    SND.whoosh();
    R.ladder();
  };
  $("lquick") &&
    ($("lquick").onclick = () => {
      const free = shuffle(
        Array.from({ length: n }, (_, c) => c).filter((c) => !Object.values(L.lane).includes(c)),
      );
      for (const p of L.sord) {
        if (L.lane[p] == null) L.lane[p] = free.pop();
        if (!(p in L.add)) L.add[p] = null;
      }
      save();
      ac();
      SND.whoosh();
      ladBoard();
    });
  /* host helper for a missing phone: plays the turn at random, never by choice */
  $("lturn") &&
    ($("lturn").onclick = () => {
      if (ladBusy || giftNow) return;
      const tu = ladTurn();
      ac();
      if (tu.k === "lane") {
        L.lane[tu.p] = shuffle(ladFree())[0];
        save();
        SND.join();
        ladBoard();
      } else if (tu.k === "add") {
        L.add[tu.p] = null;
        save();
        SND.tock();
        ladBoard();
      } else if (tu.k === "swap") ladSwap(tu.p, shuffle(swapWith(tu.p))[0]);
      else if (tu.k === "go") ladGo(tu.p);
    });
  $("lnew").onclick = () => {
    if (ladBusy) return;
    if (ladInProgress()) ask("c_lad", again);
    else again();
  };
  $("lnew2") && ($("lnew2").onclick = again);
  $("lpick").onclick = () => {
    if (ladBusy) return;
    lstage = "pick";
    SND.whoosh();
    R.ladder();
  };
  $("lpk") &&
    ($("lpk").onclick = () => {
      if (L.porder) {
        L.pk = true;
        save();
        SND.whoosh();
        R.ladder();
      } else pickStart();
    });
  ladRO.disconnect();
  ladRO.observe($("lfig"));
  pushPresence();
  if (run)
    scrollTo({
      top: ladScrollY(tu.k === "end" ? $("lfig").clientHeight : ladAt(tu.p)),
      behavior: RM.matches ? "auto" : "smooth",
    });
}

/* how far down the ladder a player is */
const ladAt = (i) => {
  const p = S.lad.prog[i] || 0,
    D = ladDist(i);
  return p ? ptAt(D.pts, D.stops[p - 1].d)[1] : 0;
};
/* the page scroll that puts a point on the ladder a little below the middle of the screen */
const ladScrollY = (y) => {
  if (y <= 0) return 0;
  const max = document.documentElement.scrollHeight - innerHeight,
    top = $("lsvg").getBoundingClientRect().top + scrollY + y - innerHeight * 0.58;
  return Math.max(0, Math.min(max, top));
};

const ladRO = new ResizeObserver(() => {
  if (!ladBusy && $("lsvg")) ladDraw();
});

function ladTop() {
  const L = S.lad,
    tu = ladTurn(),
    own = {};
  for (const [p, c] of Object.entries(L.lane)) own[c] = +p;
  $("ltop").innerHTML = Array.from({ length: L.n }, (_, c) => {
    const i = own[c];
    if (i != null)
      return `<button class="lp${L.done.includes(i) ? " done" : ""}${tu.p === i ? " turn" : ""}" data-t="${i}">${av(i)}<span>${esc(nm(i))}</span></button>`;
    return `<button class="lp slot${tu.k === "lane" ? " can" : ""}" data-slot="${c}" ${tu.k === "lane" ? "" : "disabled"}>${esc(P(T.ls_lanew.map((w) => w + " " + (c + 1))))}<span class="sl2"><br>${esc(P(T.ls_open))}</span></button>`;
  }).join("");
}

function ladBot() {
  const ends = {};
  for (const i of S.lad.done) ends[trace(i).end] = i;
  if (isPk()) {
    $("lbot").innerHTML = S.players
      .map((_, c) =>
        c in ends
          ? `<div class="box op" style="--c:${col(ends[c])}"><div><b>${esc(nm(ends[c]))}</b>${esc(BONI[S.lad.bon[c]] || "")} · ${esc(P(BON[S.lad.bon[c]] || ["", ""]))}</div></div>`
          : `<div class="box cl">?</div>`,
      )
      .join("");
    $("lres").innerHTML = S.lad.done
      .map(
        (i) =>
          `<span style="--c:${col(i)}"><b>${esc(nm(i))}</b>${(ladGot()[i] || [])
            .map((s) => {
              const it = stopIt(s);
              return it ? ` · ★ ${esc(stopText(it))}` : "";
            })
            .join("")}${pkPrize(i) ? ` · 🏆 ${esc(pkPrize(i))}` : ""}</span>`,
      )
      .join("");
    return;
  }
  $("lbot").innerHTML = S.players
    .map((_, c) =>
      c in ends
        ? `<div class="box op" style="--c:${col(ends[c])}"><div><b>${esc(nm(ends[c]))}</b>🏆 ${esc(ladPrize(c))}</div></div>`
        : `<div class="box cl">?</div>`,
    )
    .join("");
  $("lres").innerHTML = S.lad.done
    .map(
      (i) =>
        `<span style="--c:${col(i)}"><b>${esc(nm(i))}</b>${(ladGot()[i] || [])
          .map((s) => {
            const it = stopIt(s);
            return it ? ` · ★ ${esc(stopText(it))}` : "";
          })
          .join("")} · 🏆 ${esc(ladPrize(trace(i).end))}</span>`,
    )
    .join("");
}

function ladGeom() {
  const ROWS = LROWS(),
    s = $("lsvg");
  const W = s.clientWidth,
    H = s.clientHeight,
    n = N();
  return {
    W,
    H,
    X: (c) => (W * (c + 0.5)) / n,
    Y: (r) => (r < 0 ? 0 : r >= ROWS ? H : (H * (r + 0.5)) / ROWS),
  };
}

const stopY = (Y, b) => (Y(b) + Y(b + 1)) / 2;

function stopsSvg() {
  const { X, Y } = ladGeom();
  const owner = {};
  for (const i of S.lad.done) for (const s of myStops(i)) owner[s.b + ":" + s.c] = i;
  for (const i of S.lad.sord || []) {
    const p = S.lad.prog?.[i] || 0;
    if (p && !S.lad.done.includes(i)) for (const s of myStops(i).slice(0, p)) owner[s.b + ":" + s.c] = i;
  }
  return (S.lad.stops || [])
    .map((s) => {
      const o = owner[s.b + ":" + s.c];
      return stopMark(s, o == null ? null : o, stopIt(s), X, Y);
    })
    .join("");
}

function stopMark(s, o, it, X, Y) {
  const x = X(s.c),
    y = stopY(Y, s.b),
    open = o != null,
    lab = open ? stopIcon(it) : "?",
    r = Math.max(10, Math.min(17, (Y(1) - Y(0)) * 0.42));
  if (!open && FEST()) {
    const f = (v) => v.toFixed(1);
    return `<g class="stp" id="st-${s.b}-${s.c}"><rect x="${f(x - r)}" y="${f(y - r * 0.75)}" width="${f(2 * r)}" height="${f(1.6 * r)}" rx="${f(r * 0.22)}" fill="#d62839" stroke="#fff5ea" stroke-width="2.5"/><rect x="${f(x - r * 0.17)}" y="${f(y - r * 0.75)}" width="${f(r * 0.34)}" height="${f(1.6 * r)}" fill="#f2c14e"/><rect x="${f(x - r)}" y="${f(y - r * 0.12)}" width="${f(2 * r)}" height="${f(r * 0.3)}" fill="#f2c14e"/><ellipse cx="${f(x - r * 0.36)}" cy="${f(y - r * 0.95)}" rx="${f(r * 0.4)}" ry="${f(r * 0.25)}" fill="#f2c14e"/><ellipse cx="${f(x + r * 0.36)}" cy="${f(y - r * 0.95)}" rx="${f(r * 0.4)}" ry="${f(r * 0.25)}" fill="#f2c14e"/></g>`;
  }
  return `<g class="stp${open ? " open" : ""}" id="st-${s.b}-${s.c}"><circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${open ? col(o) : "#ffc93c"}" stroke="#fff5ea" stroke-width="3"/><text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" font-family="Black Han Sans,sans-serif" font-size="${(r * (lab.length > 1 ? 0.8 : 1)).toFixed(1)}" fill="#14070a">${esc(lab)}</text></g>`;
}

function ladDraw(extra = "", skip = -1) {
  const s = $("lsvg");
  if (!s) return;
  const { W, H, X, Y } = ladGeom();
  if (!W) return;
  const n = N();
  let h = `<defs><filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  for (let c = 0; c < n; c++)
    h += `<line x1="${X(c)}" y1="0" x2="${X(c)}" y2="${H}" stroke="#fff5ea" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/>`;
  const shown = new Set();
  if (S.lad.hide) {
    for (const i of S.lad.done) {
      const p = trace(i).pts;
      for (let k = 1; k < p.length; k++)
        if (p[k][1] === p[k - 1][1]) shown.add(p[k][1] + ":" + Math.min(p[k][0], p[k - 1][0]));
    }
  }
  const xr = {};
  for (const [r, c, p] of S.lad.xr || []) xr[r + ":" + c] = p;
  for (const [r, c] of S.lad.rungs)
    if (xr[r + ":" + c] != null)
      h += `<line x1="${X(c)}" y1="${Y(r)}" x2="${X(c + 1)}" y2="${Y(r)}" stroke="${col(xr[r + ":" + c])}" stroke-width="9" stroke-linecap="round"/><circle cx="${(X(c) + X(c + 1)) / 2}" cy="${Y(r)}" r="9" fill="${col(xr[r + ":" + c])}" stroke="#fff" stroke-width="2.5"/>`;
    else if (!S.lad.hide || shown.has(r + ":" + c))
      h += `<line x1="${X(c)}" y1="${Y(r)}" x2="${X(c + 1)}" y2="${Y(r)}" stroke="#fff5ea" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/>`;
  const tu = ladTurn();
  if (tu.k === "add")
    for (const [ci_, [r, c]] of ladCands(tu.p).entries()) {
      const mx = (X(c) + X(c + 1)) / 2,
        y = Y(r);
      h += `<g class="cand" data-add="${r}:${c}"><line x1="${X(c)}" y1="${y}" x2="${X(c + 1)}" y2="${y}" stroke="${FEST() ? "#f2c14e" : "#ffc93c"}" stroke-width="7" stroke-dasharray="10 9" stroke-linecap="round"/><line x1="${X(c)}" y1="${y}" x2="${X(c + 1)}" y2="${y}" stroke="transparent" stroke-width="34"/><circle cx="${mx}" cy="${y}" r="17" fill="#f2c14e" stroke="#fff" stroke-width="3"/><text x="${mx}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" font-family="Black Han Sans,sans-serif" font-size="24" fill="#14070a">${ci_ + 1}</text></g>`;
    }
  for (const i of S.lad.done) h += trailSvg(i);
  let toks = "";
  for (const i of S.lad.sord || []) {
    const p = S.lad.prog?.[i] || 0;
    if (i === skip || !p || S.lad.done.includes(i)) continue;
    const D = ladDist(i),
      d = D.stops[p - 1]?.d;
    if (d == null) continue;
    h += trailSvg(i, `${d.toFixed(1)} ${(D.L + 60).toFixed(0)}`);
    const [x, y] = ptAt(D.pts, d);
    toks += tokSvg(i, x, y);
  }
  s.innerHTML =
    h +
    extra.replace(/<circle id="lc"[^>]*\/>/, "") +
    stopsSvg() +
    toks +
    (extra.match(/<circle id="lc"[^>]*\/>/) || [""])[0];
}

function ladDist(i) {
  const tr = trace(i),
    { X, Y } = ladGeom(),
    pts = tr.pts.map(([c, r]) => [X(c), Y(r)]);
  let L = 0;
  const seg = [];
  for (let k = 1; k < pts.length; k++) {
    const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
    seg.push({ s: L, h: pts[k][1] === pts[k - 1][1] });
    L += d;
  }
  const stops = myStops(i).map((s) => {
    const y = stopY(Y, s.b);
    let a = 0;
    for (let k = 1; k < pts.length; k++) {
      const [x0, y0] = pts[k - 1],
        [x1, y1] = pts[k],
        d = Math.hypot(x1 - x0, y1 - y0);
      if (x1 === x0 && y0 <= y && y <= y1) return { s, d: a + (y - y0) };
      a += d;
    }
    return { s, d: L };
  });
  return { pts, L, seg, stops };
}

function ptAt(pts, d) {
  for (let k = 1; k < pts.length; k++) {
    const [x0, y0] = pts[k - 1],
      [x1, y1] = pts[k],
      l = Math.hypot(x1 - x0, y1 - y0);
    if (d <= l) return [x0 + ((x1 - x0) * d) / (l || 1), y0 + ((y1 - y0) * d) / (l || 1)];
    d -= l;
  }
  return pts[pts.length - 1];
}

const tokSvg = (i, x, y) =>
  `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="${col(i)}" stroke="#fff" stroke-width="4" filter="url(#gl)"/><text x="${x.toFixed(1)}" y="${(y + 1).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-family="Black Han Sans,sans-serif" font-size="18" fill="#14070a">${esc(ini(nm(i)))}</text></g>`;

/* a player's colored trail. The glow is a wide faint line, not a blur: a blur this tall is slow to redraw every frame */
const trailSvg = (i, dash = "", id = "") => {
  const d = ladPath(i);
  return `<g${id ? ` id="${id}"` : ""} fill="none" stroke="${col(i)}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}><path d="${d}" stroke-width="20" stroke-opacity=".28"/><path d="${d}" stroke-width="9"/></g>`;
};

function ladPath(i) {
  const { X, Y } = ladGeom();
  return trace(i)
    .pts.map(([c, r], k) => (k ? "L" : "M") + X(c).toFixed(1) + " " + Y(r).toFixed(1))
    .join("");
}
/* top scorer picks: order by score (ties shuffled), each player taps a prize */
function pickStart() {
  const tie = shuffle(Array.from({ length: N() }, (_, i) => i));
  S.lad.porder = tie.sort((a, b) => S.scores[b] - S.scores[a]);
  S.lad.picks = {};
  S.lad.pk = true;
  save();
  ac();
  SND.drum(1);
  R.ladder();
}

function pkPick(cur, k) {
  const L = S.lad,
    pr = P(splitBi(L.pz[k]));
  ac();
  L.picks[cur] = k;
  (L.pkh = L.pkh || []).push(cur);
  save();
  banner(`👑 ${esc(nm(cur))}`, pr, "", 2600);
  say([`${nm(cur)} picks ${pr}!`, `${nm(cur)}, ${pr} 선택!`]);
  ladPicks();
}

function ladPicks() {
  const L = S.lad,
    ord = L.porder || [],
    taken = {};
  for (const [i, k] of Object.entries(L.picks || {})) if (k >= 0) taken[k] = +i;
  const cur = pkCur();
  if (cur == null) for (const i of ord) if (L.picks[i] == null) L.picks[i] = -1;
  const chips = `<div class="pkord">${ord.map((i, r) => `<span class="${i === cur ? "now" : ""}" style="--c:${col(i)}">${r + 1}. ${esc(nm(i))} · ${S.scores[i]}${L.picks[i] != null ? " ✓" : ""}</span>`).join("")}</div>`;
  const back = `<div class="bar">${cur != null ? `${pst(cur)}<button id="pkauto">⏭ ${t("auto_b")}</button>` : ""}${Object.keys(L.picks).length ? `<button id="pkundo">↶ ${t("pk_undo")}</button>` : ""}<button id="pkboard">${t("pk_board")}</button>${cur == null ? `<button class="pri big" id="pknew">${t("l_again")}</button><button id="pkother">${t("l_other")}</button>` : ""}</div>`;
  if (cur != null)
    $("view").innerHTML =
      `<div class="v pkw"><h1>${av(cur)} ${esc(T.pk_turn[S.lang === "en" ? 0 : 1].replace("{n}", nm(cur)))}</h1>${S.lang === "both" ? `<p class="wsub" style="font-size:1.3em;margin:0">${esc(T.pk_turn[0].replace("{n}", nm(cur)))}</p>` : ""}<p class="wsub">${esc(tp("pk_sub"))}</p>${chips}
    <div class="pkgrid" id="pkgrid" inert>${L.pz.map((p, k) => (k in taken ? `<button disabled style="--c:${col(taken[k])}">${B(splitBi(p))}<small>✓ ${esc(nm(taken[k]))}</small></button>` : `<button data-pz="${k}">🎁 ${B(splitBi(p))}</button>`)).join("")}</div>${back}</div>`;
  else
    $("view").innerHTML =
      `<div class="v pkw"><h1>🏆 ${esc(P(T.pk_done))}</h1>${S.lang === "both" ? `<p class="wsub">${esc(T.pk_done[0])}</p>` : ""}
    <div class="pkres">${ord.map((i) => `<div style="--c:${col(i)}">${av(i)}<b>${esc(nm(i))}</b><span>${L.picks[i] >= 0 ? "🏆 " + esc(P(splitBi(L.pz[L.picks[i]]))) : esc(pick(T.dud))}</span></div>`).join("")}</div>${back}</div>`;
  save();
  $("pkauto") && ($("pkauto").onclick = () => pkPick(cur, shuffle(pkLeft())[0]));
  $("pkundo") &&
    ($("pkundo").onclick = () => {
      const h = L.pkh || [];
      const last = h.pop();
      if (last != null) delete L.picks[last];
      for (const i of Object.keys(L.picks)) if (L.picks[i] < 0) delete L.picks[i];
      if (!h.length) L.picks = {};
      SND.tock();
      save();
      ladPicks();
    });
  $("pkboard").onclick = () => {
    L.pk = false;
    save();
    SND.whoosh();
    R.ladder();
  };
  $("pknew") &&
    ($("pknew").onclick = () => {
      L.pk = false;
      const LL = ladById(L.pid) || {
        id: L.pid,
        name: L.name,
        prizes: L.pz,
        stops: L.st.map((s) => ({ x: s.t[0] === s.t[1] ? s.t[0] : s.t.join(" / "), p: s.pts })),
        ns: L.ns,
        hide: L.hide,
        gp: L.gp,
      };
      S.lad = newLad(LL);
      save();
      SND.whoosh();
      R.ladder();
    });
  $("pkother") &&
    ($("pkother").onclick = () => {
      L.pk = false;
      save();
      lstage = "pick";
      SND.whoosh();
      R.ladder();
    });
  pushPresence();
}

function ladGo(i) {
  return new Promise((res) => {
    if (ladBusy || S.lad.done.includes(i) || S.lad.lane?.[i] == null) {
      res();
      return;
    }
    ac();
    ladBusy = true;
    delete S.lad.more;
    pushPresence();
    const D = ladDist(i),
      p = S.lad.prog[i] || 0,
      d0 = p ? D.stops[p - 1].d : 0,
      fin = p >= D.stops.length,
      d1 = fin ? D.L : D.stops[p].d,
      tr = trace(i),
      [x0, y0] = ptAt(D.pts, d0);
    ladDraw(
      `${trailSvg(i, `${d0} ${D.L + 60}`, "lp")}<circle id="lc" cx="${x0}" cy="${y0}" r="16" fill="${col(i)}" stroke="#fff" stroke-width="4" filter="url(#gl)"/>`,
      i,
    );
    const path = $("lp"),
      dot = $("lc");
    const dur = RM.matches ? 10 : Math.min(3000, 600 + (d1 - d0) * 1.125);
    const t0 = performance.now();
    let si = -1,
      sy = scrollY;
    const step = (now) => {
      if (!$("lp")) {
        ladBusy = false;
        res();
        return;
      }
      const q = Math.min(1, (now - t0) / dur),
        e = q < 0.5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2;
      const l = d0 + (d1 - d0) * e;
      path.setAttribute("stroke-dasharray", `${l.toFixed(1)} ${D.L + 60}`);
      const [x, y] = ptAt(D.pts, l);
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
      /* the screen glides down with the player */
      if (RM.matches) sy = ladScrollY(y);
      else if (q < 1) sy += (ladScrollY(y) - sy) * 0.24;
      scrollTo(0, sy);
      const k = D.seg.findIndex((s, j) => l >= s.s && (j === D.seg.length - 1 || l < D.seg[j + 1].s));
      if (k !== si) {
        si = k;
        if (D.seg[k]?.h) SND.tick();
        else SND.tock();
      }
      if (q < 1) {
        ladAnim = requestAnimationFrame(step);
        return;
      }
      if (!fin) {
        const s = D.stops[p].s;
        (ladGot()[i] ||= []).push({ k: s.k });
        S.lad.prog[i] = p + 1;
        if (isSwap(stopIt(s)) && swapWith(i).length) S.lad.sw = i;
        if (isAgain(stopIt(s))) S.lad.more = i;
        save();
        ladBusy = false;
        stopHit(i, s).then(() => {
          if (view === "ladder" && lstage === "play") ladBoard();
          res();
        });
        return;
      }
      S.lad.done.push(i);
      save();
      ladBusy = false;
      ladTop();
      ladBot();
      ladDraw();
      const last = S.lad.done.length >= N(),
        btn = last ? "g_done" : "g_next";
      let pr;
      if (isPk()) {
        const k = S.lad.bon[tr.end],
          d = applyBonus(i, k);
        pr = giftPop({
          i,
          kick: T.g_bonus,
          title: BON[k],
          pts: d,
          icon: "👑",
          btn,
          hum: d < 0 ? ["lose", i] : robbed >= 0 ? ["lose", robbed] : null,
          sub: robbed >= 0 ? B(T.stolen.map((x) => x.replace("{n}", nm(robbed)))) : "",
          tone: d < 0 ? -1 : d > 0 ? 1 : 0,
        });
      } else {
        const k = S.lad.ord[tr.end],
          raw = (S.lad.pz?.[k] || "").trim(),
          title = raw ? splitBi(raw) : T.dud;
        pr = giftPop({
          i,
          kick: T.g_grand,
          title,
          icon: raw ? "🏆" : "🎈",
          btn,
          hum: raw ? null : ["dud"],
          tone: raw ? 1 : 0,
        });
        say([
          `${nm(i)} wins the grand prize: ${pick(title)}!`,
          `${nm(i)}, 최종 상품 ${title[1] || title[0]} 당첨!`,
        ]);
      }
      pr.then(() => {
        if (view === "ladder" && lstage === "play") ladBoard();
        res();
      });
    };
    ladAnim = requestAnimationFrame(step);
  });
}
