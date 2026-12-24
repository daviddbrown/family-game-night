Object.assign(T, {
  g_wheel: ["Prize wheel", "돌림판"],
  d_wheel: ["Spin for a winner, a prize or who goes first.", "당첨자, 상품, 순서를 돌려서 정해요."],
  w_spin: ["SPIN!", "돌려라!"],
  w_src: ["On the wheel", "돌림판 항목"],
  w_players: ["Players", "참가자"],
  w_prizes: ["Prizes", "상품"],
  w_custom: ["My list", "직접 입력"],
  w_rm: ["Remove each winner", "당첨된 항목은 빼기"],
  w_back: ["Put everything back", "모두 되돌리기"],
  w_list: ["One item per line", "한 줄에 하나씩"],
  w_empty: ["Add items to spin", "항목을 넣어 주세요"],
  w_all: [
    "All picked! Tap “Put everything back” to go again",
    "모두 뽑혔어요! ‘모두 되돌리기’를 누르면 다시 할 수 있어요",
  ],
  w_win: ["And the wheel says…", "돌림판의 선택은…"],
  w_who: ["{n}, spin it on your phone!", "{n}님, 폰에서 돌리세요!"],
  w_next: ["Who spins next?", "다음은 누가 돌릴까요?"],
});

Object.assign(HOW, {
  wheel: [
    [
      "Choose what goes on the wheel: players, prizes or your own list.",
      "돌림판에 넣을 것을 골라요: 참가자, 상품, 직접 입력.",
    ],
    [
      "The player whose turn it is presses SPIN on their phone.",
      "차례가 된 사람이 폰에서 '돌려라!'를 눌러요.",
    ],
    ["Wherever the arrow stops wins!", "화살표가 멈춘 곳이 당첨!"],
  ],
});

/* ---------- wheel ---------- */
let wRot = 0,
  wSpin = false;

function wItems() {
  const src =
    S.wsrc === "players"
      ? S.players.map((_, i) => nm(i))
      : S.wsrc === "prizes"
        ? S.prizes.map((s) => s.trim()).filter(Boolean)
        : S.wlist
            .split("\n")
            .map((x) => x.trim())
            .filter(Boolean);
  for (const x of S.wout) {
    const k = src.indexOf(x);
    if (k >= 0) src.splice(k, 1);
  }
  return src;
}

R.wheel = () => {
  $("view").innerHTML =
    `<div class="v wwrap"><div class="wheel"><svg class="wptr" id="wptr" viewBox="0 0 30 40"><path d="M15 40 0 8a15 15 0 1 1 30 0z" fill="#fff5ea" stroke="#a3162a" stroke-width="3"/><circle cx="15" cy="12" r="5" fill="#e8283c"/></svg><svg viewBox="0 0 200 200"><g id="wh"></g><circle cx="100" cy="100" r="16" fill="#14070a" stroke="#ffc93c" stroke-width="4"/></svg></div>
  <div class="wside"><h2 class="sr">${t("g_wheel")}</h2><div class="wres" id="wres" data-hint="${esc(S.lang === "both" ? T.d_wheel[1] + "\n" + T.d_wheel[0] : pick(T.d_wheel))}" aria-live="polite"></div>
  <section class="wcard"><div id="wwho"></div><button id="wspin" class="ghost">${t("auto_b")}</button></section>
  <section class="wcard"><h3 id="wsrcl">${t("w_src")}</h3><div class="wsrc" id="wsrc" role="group" aria-labelledby="wsrcl">${["players", "prizes", "custom"].map((k) => `<button data-s="${k}" aria-pressed="${S.wsrc === k}">${t("w_" + k)}</button>`).join("")}</div>
  <div ${S.wsrc === "custom" ? "" : "hidden"}><label for="wlist">${esc(tp("w_list"))}</label><textarea id="wlist" style="min-height:110px">${esc(S.wlist)}</textarea></div>
  <div class="wopt"><label class="chk"><input type="checkbox" id="wrm" ${S.wrm ? "checked" : ""}><span>${t("w_rm")}</span></label><button id="wback" class="ghost" hidden>${t("w_back")}</button></div></section></div></div>`;
  wDraw();
  $("wspin").onclick = wGo;
  $("wwho").onclick = (e) => {
    const b = e.target.closest("[data-w]");
    if (!b || wSpin) return;
    wTurn = +b.dataset.w;
    SND.pop();
    wWhoDraw();
    pushPresence();
  };
  $("wsrc").onclick = (e) => {
    const b = e.target.closest("[data-s]");
    if (!b || wSpin) return;
    S.wsrc = b.dataset.s;
    S.wout = [];
    save();
    R.wheel();
  };
  $("wlist").oninput = (e) => {
    S.wlist = e.target.value;
    save();
    wDraw();
  };
  $("wrm").onchange = (e) => {
    S.wrm = e.target.checked;
    save();
  };
  $("wback").onclick = () => {
    S.wout = [];
    save();
    wDraw();
    $("wres").textContent = "";
  };
};
/* players take turns spinning on their phones; players without a phone are passed over */
let wTurn = 0;

function wWho() {
  const on = phoneSet();
  for (let k = 0; k < N(); k++) {
    const i = (wTurn + k) % N();
    if (!on.size || on.has(i)) return i;
  }
  return 0;
}

function wWhoDraw() {
  const el = $("wwho");
  if (!el) return;
  const w = wWho(),
    on = phoneSet();
  el.innerHTML = `<p>${B(T.w_who.map((x) => x.replace("{n}", nm(w))))} ${pst(w)}</p><div class="chips" aria-label="${esc(tp("w_next"))}">${S.players.map((_, i) => `<button data-w="${i}" style="--c:${col(i)}" aria-pressed="${i === w}" ${wSpin || (on.size && !on.has(i)) ? "disabled" : ""}>${av(i)}${esc(nm(i))}</button>`).join("")}</div>`;
}

function wDraw() {
  wWhoDraw();
  pushPresence();
  const it = wItems(),
    n = it.length,
    g = $("wh");
  if (!g) return;
  $("wspin").disabled = n < 1 || wSpin;
  for (const id of ["wlist", "wback", "wrm"]) if ($(id)) $(id).disabled = wSpin;
  g.parentNode.style.transform = `rotate(${wRot}deg)`;
  $("wback").hidden = !S.wout.length;
  if (!n) {
    g.innerHTML = `<circle cx="100" cy="100" r="98" fill="#2c161c"/>`;
    $("wres").textContent = tp(S.wout.length ? "w_all" : "w_empty");
    return;
  }
  const pal = ["#e8283c", "#ffc93c", "#2f6fe0", "#fff5ea", "#16a35a", "#ff8a3d", "#c07bff", "#22d3ee"],
    seg = 360 / n;
  let h = `<circle cx="100" cy="100" r="99" fill="#14070a"/>`;
  const pt = (a, r = 94) => [
    100 + r * Math.sin((a * Math.PI) / 180),
    100 - r * Math.cos((a * Math.PI) / 180),
  ];
  it.forEach((tx, i) => {
    const a0 = i * seg,
      a1 = (i + 1) * seg,
      [x0, y0] = pt(a0),
      [x1, y1] = pt(a1);
    let f = pal[i % pal.length];
    if (i === n - 1 && n > 1 && f === pal[0]) f = pal[2];
    const tc = ["#ffc93c", "#fff5ea", "#22d3ee"].includes(f) ? "#14070a" : "#fff";
    h +=
      n === 1
        ? `<circle cx="100" cy="100" r="94" fill="${f}"/>`
        : `<path d="M100 100L${x0.toFixed(2)} ${y0.toFixed(2)}A94 94 0 ${seg > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${f}"/>`;
    const ls = wLab(tx),
      fs = n > 12 ? 6 : n > 8 ? 8 : n > 5 ? 10 : 12,
      x = n === 1 ? 160 : 186;
    h += `<text data-fs="${fs}" transform="rotate(${a0 + seg / 2 - 90} 100 100)" text-anchor="end" dominant-baseline="central" font-family="Black Han Sans,sans-serif" font-size="${fs}" fill="${tc}">${ls.map((l, k) => `<tspan x="${x}" y="100" dy="${ls.length > 1 ? (k ? 0.55 : -0.55) : 0}em">${esc(l)}</tspan>`).join("")}</text>`;
  });
  for (let k = 0; k < Math.max(n, 12); k++) {
    const [x, y] = pt((k * 360) / Math.max(n, 12), 97);
    h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.8" fill="#ffc93c"/>`;
  }
  g.innerHTML = h;
  wFit();
  document.fonts?.ready.then(wFit);
}
/* "English / 한국어" follows the chosen language; "Gift card 상품권" goes on two lines */
function wLab(tx) {
  const m = /\s\/\s/.test(tx) ? splitBi(tx) : null;
  if (m) return S.lang === "both" && m[0] && m[1] && m[0] !== m[1] ? [m[1], m[0]] : [pick(m)];
  const k = /^([^가-힣]*[A-Za-z][^가-힣]*?)\s+([가-힣].*)$/.exec(tx);
  return k ? [k[2], k[1]] : [tx];
}
/* shrink any label that would run under the hub; cut it only if it would get too small to read */
function wFit() {
  for (const el of document.querySelectorAll("#wh text")) {
    const fs = +el.dataset.fs,
      max = 62;
    el.setAttribute("font-size", fs);
    const w = Math.max(...[...el.children].map((x) => x.getComputedTextLength()));
    if (w <= max) continue;
    const f = Math.max(5, (fs * max) / w);
    el.setAttribute("font-size", f.toFixed(2));
    for (const x of el.children) {
      let v = x.textContent.replace(/…$/, "");
      while (v.length > 1 && x.getComputedTextLength() > max + 0.5) {
        v = v.slice(0, -1);
        x.textContent = v.trimEnd() + "…";
      }
    }
  }
}

function wGo() {
  const it = wItems(),
    src0 = S.wsrc;
  if (!it.length || wSpin) return;
  ac();
  const who = wWho();
  wSpin = true;
  wDraw();
  $("wres").textContent = "…";
  $("wh").parentNode.style.willChange = "transform";
  const n = it.length,
    seg = 360 / n,
    k = (Math.random() * n) | 0,
    start = wRot,
    land = 360 - (k * seg + seg * (0.15 + Math.random() * 0.7));
  const end = start + 360 * 7 + ((((land - start) % 360) + 360) % 360);
  const dur = RM.matches ? 50 : 6200,
    t0 = performance.now();
  let last = -1;
  const step = (now) => {
    const g = $("wh");
    if (!g || S.wsrc !== src0) {
      wSpin = false;
      if (g) wDraw();
      return;
    }
    const p = Math.min(1, (now - t0) / dur),
      e = 1 - (1 - p) ** 4;
    wRot = start + (end - start) * e;
    g.parentNode.style.transform = `rotate(${wRot}deg)`;
    const top = (360 - (wRot % 360) + 360) % 360,
      idx = Math.floor(top / seg) % n;
    if (idx !== last) {
      last = idx;
      SND.tick();
      const pp = $("wptr");
      pp.classList.remove("wig");
      pp.offsetWidth;
      pp.classList.add("wig");
    }
    if (p < 1) return requestAnimationFrame(step);
    g.parentNode.style.willChange = "";
    wRot %= 360;
    wSpin = false;
    wTurn = (who + 1) % N();
    $("wres").textContent = it[k];
    banner(t("w_win"), it[k], "", 3800);
    say([`${it[k]}!`, `${it[k]}!`]);
    if (S.wrm) {
      S.wout.push(it[k]);
      save();
      setTimeout(() => {
        if (view === "wheel" && !wSpin) wDraw();
      }, 1500);
      wWhoDraw();
      $("wspin").disabled = false;
      pushPresence();
    } else wDraw();
  };
  requestAnimationFrame(step);
}
