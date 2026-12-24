/* ---------- scoreboard ---------- */
const SBV = new Set(["ladder", "wheel", "trivia", "pixel", "live"]);

function renderSB(bump = -1) {
  const can = SBV.has(view) && !(view === "ladder" && lstage !== "play");
  $("bScore").hidden = !SBV.has(view);
  $("bScore").setAttribute("aria-pressed", !!S.sbOn);
  const show = can && S.sbOn;
  $("sb").hidden = !show;
  if (!show) return;
  const mx = Math.max(...S.scores);
  $("sb").innerHTML = S.players
    .map(
      (p, i) =>
        `<div class="tok${mx > 0 && S.scores[i] === mx ? " lead" : ""}" style="--c:${col(i)}">${av(i)}<span class="nm">${esc(nm(i))}</span><span class="pt${i === bump ? " bump" : ""}">${S.scores[i]}</span><span class="pm"><button data-sc="${i}" data-d="1" aria-label="plus">+</button><button data-sc="${i}" data-d="-1" aria-label="minus">−</button></span></div>`,
    )
    .join("");
}

$("sb").onclick = (e) => {
  const b = e.target.closest("[data-sc]");
  if (!b) return;
  addPts(+b.dataset.sc, +b.dataset.d);
};
/* quiet: no sound and no Grinch (undoing a tap, or when a pop-up is about to announce it) */
function addPts(i, d, quiet = false) {
  if (i < 0 || i >= N()) return;
  S.scores[i] = Math.max(-99, S.scores[i] + d);
  S.over = false;
  if (!quiet) {
    if (d > 0) SND.up();
    else {
      SND.oops();
      humbug("lose", i, { quiet: true });
    }
  }
  save();
  renderSB(i);
}
