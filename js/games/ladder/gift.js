/* pause on a stop: big card on screen, points added automatically */
let giftNow = null;

let giftClose = () => {};

/* long wording gets smaller type; a Korean letter is about twice as wide as an English one */
function giftSize(title) {
  const w = (x) => [...(x || "")].reduce((n, c) => n + (/[가-힣]/.test(c) ? 1.8 : 1), 0);
  const n = S.lang === "both" ? Math.max(w(title[0]), w(title[1])) : w(pick(title));
  return n > 48 ? " xlong" : n > 20 ? " long" : "";
}

function giftPop({ i, kick, title, pts, icon = "🎁", btn, tone = 0, sub = "", hum = null }) {
  return new Promise((res) => {
    giftNow = { i, title, btn };
    pushPresence();
    let g = $("gift");
    if (!g) {
      g = document.createElement("div");
      g.id = "gift";
      g.hidden = true;
      document.body.appendChild(g);
    }
    const tt =
      S.lang === "both" && title[0] && title[1] && title[0] !== title[1]
        ? `<b>${esc(title[0])}</b><b class="ko">${esc(title[1])}</b>`
        : `<b>${esc(pick(title))}</b>`;
    g.innerHTML = `<div class="gcard" id="gcard"><div class="gk">${esc(P(kick))}</div><div class="gvis">${av(i)}<div class="gbox"><span>${icon}</span></div></div>
    <div class="grev"><div class="gwho">${esc(P(T.g_land.map((x) => x.replace("{n}", nm(i)))))}</div><div class="gtt${giftSize(title)}">${tt}</div>${pts ? `<div class="gpts ${pts > 0 ? "up" : "dn"}">${pts > 0 ? "+" : "−"}${Math.abs(pts)} ${esc(P(T.pts))}</div>` : ""}${sub ? `<div class="gsub">${sub}</div>` : ""}</div>
    <button class="pri big" id="gnext">▶ ${t(btn)}</button></div>`;
    g.hidden = false;
    ac();
    SND.drum(0.75);
    let openAt = 0;
    const open = () => {
      const c = $("gcard");
      if (!c || c.classList.contains("open")) return;
      c.classList.add("open");
      openAt = performance.now();
      if (tone < 0) SND.oops();
      else if (tone > 0) {
        SND.fan();
        confetti(110);
      } else if (pts > 0) {
        SND.up();
        SND.ding();
        confetti(50);
      } else if (hum) SND.tock();
      else {
        SND.ding();
        SND.coin();
        confetti(50);
      }
      if (hum)
        setTimeout(
          () => {
            if ($("gcard") === c) humbug(hum[0], hum[1] ?? null);
          },
          tone > 0 ? 900 : 600,
        );
      $("gnext").focus();
      pushPresence();
    };
    const tm = setTimeout(open, 800);
    giftClose = () => {
      giftClose = () => {};
      clearTimeout(tm);
      humHide();
      g.hidden = true;
      g.innerHTML = "";
      giftNow = null;
      pushPresence();
      res();
    };
    /* a tap before the box opens shows what's inside instead of skipping it */
    $("gnext").onclick = () => {
      if (!$("gcard").classList.contains("open")) {
        clearTimeout(tm);
        open();
        return;
      }
      if (performance.now() - openAt < 400) return;
      SND.whoosh();
      giftClose();
    };
  });
}

function stopHit(i, s, auto) {
  const it = stopIt(s);
  if (!it) return Promise.resolve();
  const el = $("st-" + s.b + "-" + s.c);
  if (el) {
    const { X, Y } = ladGeom();
    el.outerHTML = stopMark(s, i, it, X, Y);
  }
  if (it.pts) addPts(i, it.pts, true);
  const title = it.t[0] || it.t[1] ? it.t : [stopText(it), stopText(it)];
  return giftPop({
    i,
    kick: T.g_stop,
    title,
    pts: it.pts,
    icon: "🎁",
    btn: S.lad.sw === i ? "ls_swapbtn" : S.lad.more === i ? "g_cont" : "g_next",
    tone: it.pts < 0 ? -1 : 0,
    hum: it.pts < 0 ? ["lose", i] : null,
  });
}
