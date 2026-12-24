/* built here, once every mind game has added itself to LG */
const LKEYS = Object.keys(LG);
/* ---------- chrome ---------- */
const FEST = () => S.theme !== "classic";

function applyTheme() {
  const h = FEST();
  document.documentElement.dataset.fest = h ? "holiday" : "classic";
  const li = $("logo")?.querySelector("i");
  if (li) li.textContent = h ? "🎄" : "家";
  if (h && !$("lights")) {
    const L = document.createElement("div");
    L.id = "lights";
    const cs = ["#ff4d5e", "#f2c14e", "#3ddc84", "#4d9bff", "#ff7ac0"];
    const bulbs = Array.from({ length: 44 }, (_, k) => `<i style="--b:${cs[k % 5]};--k:${k}"></i>`);
    L.innerHTML =
      bulbs.join("") +
      Array.from(
        { length: 7 },
        (_, d) => `<div style="--d:${d * -0.37}s">${bulbs.filter((_, k) => k % 7 === d).join("")}</div>`,
      ).join("");
    document.body.prepend(L);
    const W = document.createElement("div");
    W.id = "snow";
    W.innerHTML = Array.from({ length: 46 }, () => {
      const sz = 8 + Math.random() * 16;
      return `<i style="left:${Math.random() * 100}%;font-size:${sz}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s;--x:${(Math.random() - 0.5) * 160}px;opacity:${0.35 + Math.random() * 0.5}">${Math.random() < 0.5 ? "❄" : "•"}</i>`;
    }).join("");
    document.body.prepend(W);
  }
}

function applyLang() {
  document.documentElement.lang = S.lang === "en" ? "en" : "ko";
  for (const el of document.querySelectorAll("[data-i]")) el.innerHTML = B(T[el.dataset.i]);
  for (const el of document.querySelectorAll("[data-ib]")) {
    const p = T[el.dataset.ib];
    el.innerHTML = S.lang === "both" ? esc(p[1]) + "<small>" + esc(p[0]) + "</small>" : esc(pick(p));
  }
  for (const b of document.querySelectorAll(".seg button"))
    b.setAttribute("aria-pressed", b.dataset.l === S.lang);
  applyTheme();
  $("bSound").setAttribute("aria-pressed", !!S.sound);
  $("bVoice").setAttribute("aria-pressed", !!S.voice);
}

document.querySelector(".seg").onclick = (e) => {
  const b = e.target.closest("[data-l]");
  if (!b) return;
  S.lang = b.dataset.l;
  save();
  applyLang();
  /* changing language mid-picture keeps the round going */
  const run = view === "pixel" && pxPh === "run",
    was = pxPaused;
  if (run) pxPause(true);
  route();
  if (run) {
    pxPh = "run";
    R.pixel();
    pxRun();
    if (!was) pxPause(false);
  }
};

$("logo").onclick = () => go("home");

$("bHome").onclick = () => {
  ac();
  SND.whoosh();
  go("home");
};

$("bSet").onclick = () => go("setup");

$("bJoin").onclick = () => {
  ac();
  showJoin();
};

$("bHelp").onclick = () => help(view);

$("bScore").onclick = () => {
  S.sbOn = !S.sbOn;
  save();
  renderSB();
};

$("bEnd").onclick = () => ask("end_q", () => go("podium"));

function menuOpen(on) {
  $("menu").classList.toggle("open", on);
  $("bMenu").setAttribute("aria-expanded", on);
}

$("bMenu").onclick = () => menuOpen(!$("menu").classList.contains("open"));
/* switches and language stay open so the change can be seen; anything else closes the menu */
$("menu").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && !b.dataset.l && !b.classList.contains("sw")) menuOpen(false);
});

addEventListener("pointerdown", (e) => {
  if (!e.target.closest("#menu,#bMenu")) menuOpen(false);
});

$("mod").onclick = (e) => {
  if (e.target.id === "mod") modHide();
};

$("bSound").onclick = () => {
  S.sound = !S.sound;
  if (!S.sound) themeStop(0.05);
  if (MIX) MIX.master.gain.value = S.sound ? 0.9 : 0;
  save();
  applyLang();
  if (S.sound) {
    ac();
    SND.ding();
    if (view === "new") songOn();
    if (view === "reveal") rvSong();
  }
};

$("bVoice").onclick = () => {
  S.voice = !S.voice;
  save();
  applyLang();
  if (S.voice) say(["Announcer on", "안내 음성 켜짐"]);
};

$("bFull").onclick = () => {
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  } catch (e) {}
};

addEventListener("keydown", (e) => {
  if (e.target.closest("input,textarea")) return;
  if (e.key === "Escape") {
    if ($("menu").classList.contains("open")) {
      menuOpen(false);
      $("bMenu").focus();
      return;
    }
    $("ban").hidden = true;
    $("mod").hidden = true;
    humHide();
  }
});

addEventListener("hashchange", route);

hvPlan(20, 45);

addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "pcode") $("pgo")?.click();
  if (e.key === "Enter" && !e.isComposing && e.target.id === "pname") $("pnew1")?.click();
});

function start(d) {
  try {
    wasHost = sessionStorage.getItem("fgn26host") === "1" && !/^#play/.test(location.hash);
  } catch (e) {}
  S = d && d.v === 3 ? fix(d) : load();
  pxMix();
  save();
  /* a phone opening the plain link is a player, not a second host */ if (
    !location.hash &&
    matchMedia("(pointer:coarse)").matches &&
    Math.min(screen.width, screen.height) < 600
  )
    history.replaceState(null, "", "#play");
  window.claude?.hot?.snapshot?.(() => S);
  applyLang();
  route();
  if (!PEERMODE)
    (async () => {
      try {
        room = window.claude?.use ? await window.claude.use("room") : null;
      } catch (e) {
        room = null;
      }
      roomTried = true;
      if (room) {
        try {
          room.onPeers(
            (list) => {
              peers = room.peers ? room.peers() : Array.isArray(list) ? list : [];
              netAfter();
            },
            () => {
              room = null;
              peers = [];
              if (view === "live") renderLive();
              if (view === "play") renderPhone();
            },
          );
        } catch (e) {}
        pushPresence();
      }
      if (view === "live") renderLive();
      if (view === "play") renderPhone();
    })();
  (async () => {
    try {
      tts = window.claude?.use ? await window.claude.use("tts") : null;
    } catch (e) {
      tts = null;
    }
    $("bVoice").hidden = !tts;
  })();
}

window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? null);
