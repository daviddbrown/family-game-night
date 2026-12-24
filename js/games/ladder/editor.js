R.ladder = () => {
  ladMig();
  if (lstage === "edit" && led) ladEdit();
  else if (lstage === "play" && ladLive()) S.lad.pk ? ladPicks() : ladBoard();
  else {
    lstage = "pick";
    ladPick();
  }
  if (view === "ladder") renderSB();
};

function prepEdit(id) {
  const L = id ? ladById(id) : null,
    X = XMAS_LAD();
  led = L
    ? clone(L)
    : {
        id: "l" + Date.now().toString(36),
        name: "",
        prizes: Array.from({ length: Math.max(N(), X.prizes.length) }, (_, i) => X.prizes[i] || ""),
        stops: X.stops,
        ns: X.ns,
        hide: true,
        _new: 1,
      };
  lstep = 1;
  lstage = "edit";
}

function editLadder(id) {
  prepEdit(id);
  R.ladder();
}
/* picker: which ladder? */
function ladPick() {
  const ip = ladInProgress();
  $("view").innerHTML =
    `<div class="v wiz" style="max-width:1200px"><h1>${t("lp_title")}</h1><p class="wsub">${esc(tp("lp_sub"))}</p>
  ${ip ? `<button class="lcont" id="lcont"><span class="pl">▶</span><span><b>${B(T.lp_cont)}: ${esc(P(splitBi(S.lad.name)))}</b><small>${esc(P(T.lp_done.map((w) => `${S.lad.done.length} / ${S.lad.n} ${w}`)))}</small></span></button>` : ""}
  <div class="lcards">${S.ladders
    .map(
      (L) =>
        `<div class="lcard"><button class="lplay" data-lplay="${esc(L.id)}"><span class="ttl">${esc(ladName(L))}</span><small>${(() => {
          const a = (L.prizes || []).filter((p) => String(p).trim()).length,
            b = ci(L.ns, 0, MAXSTOPS);
          return S.lang === "both"
            ? `🏆 ${a} ${esc(T.lp_prz[1])} · ★ ${b} ${esc(T.lp_stp[1])}<br>🏆 ${a} ${esc(T.lp_prz[0])} · ★ ${b} ${esc(T.lp_stp[0])}`
            : `🏆 ${a} ${esc(pick(T.lp_prz))} · ★ ${b} ${esc(pick(T.lp_stp))}`;
        })()}</small><span class="go">▶ ${B(T.lp_play)}</span></button><button class="ledit" data-ledit="${esc(L.id)}">✎ ${t("lp_edit")}</button></div>`,
    )
    .join("")}
  <button class="lcard lnew" id="lnewp"><span class="plus">+</span><span class="ttl">${B(T.lp_new)}</span><small>${esc(P(T.lp_newsub))}</small></button></div></div>`;
  $("view").querySelector(".lcards").onclick = (e) => {
    const p = e.target.closest("[data-lplay]"),
      ed = e.target.closest("[data-ledit]");
    if (p) {
      const id = p.dataset.lplay;
      if (ladInProgress()) ask("c_lad", () => playLadder(id));
      else playLadder(id);
    } else if (ed) editLadder(ed.dataset.ledit);
  };
  $("lnewp").onclick = () => editLadder(null);
  $("lcont") &&
    ($("lcont").onclick = () => {
      lstage = "play";
      R.ladder();
    });
}

function ladEdit() {
  const L = led,
    steps = L.ns ? 4 : 3,
    last = lstep === steps,
    dots = `<div class="dots">${Array.from({ length: steps }, (_, k) => `<i class="${lstep === k + 1 ? "on" : ""}"></i>`).join("")}</div><p class="wsub" style="margin:-6px 0 0">${esc(P([`${T.le_step[0]} ${lstep} of ${steps}`, `${T.le_step[1]} ${lstep} / ${steps}`]))}</p>`;
  let body = "";
  if (lstep === 1)
    body = `<h1>${t("le_name")}</h1><p class="wsub">${esc(tp("le_namesub"))}</p><input type="text" id="lename" class="bigin" maxlength="40" value="${esc(L.name)}" placeholder="${esc(P(T.le_nameph))}">${L._new ? "" : `<div class="bar"><button class="ghost" id="ledel">${t("le_del")}</button></div>`}`;
  if (lstep === 2)
    body = `<h1>${t("le_prz")}</h1><p class="wsub" style="margin-bottom:0">${esc(tp("le_gpq"))}</p><div class="gpch"><button data-gp="luck" class="${L.gp !== "pick" ? "on" : ""}">${B(T.le_gpl)}<small>${esc(P(T.le_gpls))}</small></button><button data-gp="pick" class="${L.gp === "pick" ? "on" : ""}">${B(T.le_gpp)}<small>${esc(P(T.le_gpps))}</small></button></div><p class="wsub">${esc(P((L.gp === "pick" ? T.le_przsub2 : T.le_przsub).map((x) => x.replace("{n}", N()))))}</p><div class="plist">${L.prizes.map((p, i) => `<div class="nrow" style="--c:var(--gold)"><span class="num">🏆</span><input type="text" data-pz="${i}" value="${esc(p)}" placeholder="${esc(P(T.le_przph))}"><button class="x" data-dz="${i}" aria-label="${esc(tp("del"))}">×</button></div>`).join("")}</div><div><button class="gold big" id="leaddz">+ ${t("s_addz")}</button></div>`;
  if (lstep === 3)
    body = `<h1>${t("le_ns")}</h1><p class="wsub">${esc(tp("le_nssub"))}</p><div class="stepper"><button class="big" id="lensm" ${L.ns <= 0 ? "disabled" : ""}>−</button><b id="lensv">${L.ns}</b><button class="big" id="lensp" ${L.ns >= MAXSTOPS ? "disabled" : ""}>+</button></div><p class="wsub" id="lensd">${esc(nsDesc(L.ns))}</p>`;
  if (lstep === 4)
    body = `<h1>${t("le_st")}</h1><p class="wsub">${esc(tp("le_stsub"))}</p><div class="plist">${L.stops.map((r, i) => `<div class="nrow srow" style="--c:var(--gold)"><span class="num">★</span><input type="text" data-sx="${i}" value="${esc(r.x)}" placeholder="${esc(P(T.le_stph))}"><select data-sp="${i}" aria-label="${esc(tp("pts"))}">${PTS.map((v) => `<option value="${v}" ${ci(r.p, -9, 9) === v ? "selected" : ""}>${v ? (v > 0 ? "+" : "−") + Math.abs(v) + " " + esc(pick(T.pts)) : esc(P(T.le_nopts))}</option>`).join("")}</select><button class="x" data-ds="${i}" aria-label="${esc(tp("del"))}">×</button></div>`).join("")}</div><div class="bar"><button class="gold big" id="leadds">+ ${t("le_adds")}</button><button class="big" id="lesugg">${t("le_sugg")}</button></div>`;
  const nav = `<div class="bar gobar"><button class="big" id="leback">${t(lstep === 1 ? "cancel" : "t_prev")}</button>${last ? `<button id="lelater">${t("le_later")}</button><button class="pri big" id="lesave">▶ ${t("le_play")}</button>` : `<button class="pri big xl" id="lenext">${t("n_go")}</button>`}</div>`;
  $("view").innerHTML = `<div class="v wiz">${dots}${body}${nav}</div>`;
  const v = $("view").firstElementChild;
  v.oninput = (e) => {
    const x = e.target;
    if (x.id === "lename") L.name = x.value;
    else if (x.dataset.pz != null) L.prizes[+x.dataset.pz] = x.value;
    else if (x.dataset.sx != null) L.stops[+x.dataset.sx].x = x.value;
  };
  v.onchange = (e) => {
    const x = e.target;
    if (x.dataset.sp != null) L.stops[+x.dataset.sp].p = +x.value;
  };
  v.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const id = b.id;
    if (b.dataset.gp) {
      L.gp = b.dataset.gp;
      SND.pop();
      ladEdit();
      return;
    }
    if (b.dataset.dz != null) {
      L.prizes.splice(+b.dataset.dz, 1);
      SND.leave();
      ladEdit();
      return;
    }
    if (b.dataset.ds != null) {
      L.stops.splice(+b.dataset.ds, 1);
      SND.leave();
      ladEdit();
      return;
    }
    if (id === "leaddz") {
      L.prizes.push("");
      ladEdit();
      $("view").querySelectorAll("[data-pz]")[L.prizes.length - 1]?.focus();
      return;
    }
    if (id === "leadds") {
      L.stops.push({ x: "", p: 0 });
      ladEdit();
      $("view").querySelectorAll("[data-sx]")[L.stops.length - 1]?.focus();
      return;
    }
    if (id === "lesugg") {
      const have = new Set(L.stops.map((r) => r.x.trim()));
      for (const r of XMAS_LAD().stops.concat(
        DSTOPS.map(rowFromLine),
        MISSIONS.map((x) => ({ x, p: 0 })),
      ))
        if (!have.has(r.x)) L.stops.push(r);
      ladEdit();
      return;
    }
    if (id === "lensm" || id === "lensp") {
      L.ns = ci(L.ns + (id === "lensp" ? 1 : -1), 0, MAXSTOPS);
      SND.tick();
      ladEdit();
      return;
    }
    if (id === "leback") {
      if (lstep === 1) {
        led = null;
        lstage = "pick";
        R.ladder();
        return;
      }
      lstep--;
      ladEdit();
      return;
    }
    if (id === "lenext") {
      lstep++;
      SND.pop();
      ladEdit();
      return;
    }
    if (id === "lesave" || id === "lelater") {
      if (L.ns && !stopsOf(L).length) {
        toast(tp("le_need"));
        return;
      }
      const out = clone(L);
      delete out._new;
      if (!String(out.name).trim()) out.name = main(T.le_nameph);
      out.stops = out.stops.filter((r) => String(r.x).trim() || r.p);
      const k = S.ladders.findIndex((x) => x.id === out.id);
      if (k >= 0) S.ladders[k] = out;
      else S.ladders.push(out);
      save();
      led = null;
      toast(tp("le_saved"));
      if (id === "lesave") playLadder(out.id);
      else {
        lstage = "pick";
        R.ladder();
      }
      return;
    }
    if (id === "ledel") {
      ask("le_delq", () => {
        S.ladders = S.ladders.filter((x) => x.id !== L.id);
        save();
        led = null;
        lstage = "pick";
        R.ladder();
      });
    }
  };
  if (lstep === 1) {
    $("lename").focus();
    $("lename").onkeydown = (e) => {
      if (e.key === "Enter" && !e.isComposing) $("lenext").click();
    };
  }
}

const nsDesc = (n) => (n ? P(T.le_nsd.map((x) => x.replace("{n}", n))) : P(T.le_ns0));
