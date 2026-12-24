/* ---------- confetti + banner + toast ---------- */
const fx = $("fx"),
  cx = fx.getContext("2d");

let parts = [],
  fxOn = false;

fx.hidden = true; /* hidden while empty, so the phone has no full-screen layer to blend */

const RM = matchMedia("(prefers-reduced-motion: reduce)");

function confetti(n = 180) {
  if (RM.matches) return;
  fx.width = innerWidth;
  fx.height = innerHeight;
  const cs = ["#ff4d5e", "#ffc93c", "#fff5ea", "#3d8bff", "#2ed47a", "#ff7ac0"];
  for (let i = 0; i < n; i++) {
    const L = Math.random() < 0.5;
    parts.push({
      x: L ? 0 : fx.width,
      y: fx.height * 0.7,
      vx: (L ? 1 : -1) * (4 + Math.random() * 10),
      vy: -(10 + Math.random() * 12),
      r: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.4,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      c: cs[i % cs.length],
      l: 0,
    });
  }
  if (!fxOn) {
    fxOn = true;
    fx.hidden = false;
    requestAnimationFrame(fxStep);
  }
}

function fxStep() {
  cx.clearRect(0, 0, fx.width, fx.height);
  parts = parts.filter((p) => p.y < fx.height + 40 && p.l < 400);
  for (const p of parts) {
    p.l++;
    p.vy += 0.32;
    p.vx *= 0.985;
    p.x += p.vx;
    p.y += p.vy;
    p.r += p.vr;
    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.r);
    cx.fillStyle = p.c;
    cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)));
    cx.restore();
  }
  if (parts.length) requestAnimationFrame(fxStep);
  else {
    fxOn = false;
    fx.hidden = true;
    cx.clearRect(0, 0, fx.width, fx.height);
  }
}
/* one firework, anywhere in the top half */
function burst(n = 70) {
  if (RM.matches) return;
  if (!fxOn) {
    fx.width = innerWidth;
    fx.height = innerHeight;
  }
  const x = fx.width * (0.12 + Math.random() * 0.76),
    y = fx.height * (0.12 + Math.random() * 0.36),
    cs = [
      ["#ffc93c", "#fff5ea"],
      ["#ff4d5e", "#ffc93c"],
      ["#3d8bff", "#fff5ea"],
      ["#2ed47a", "#ffc93c"],
      ["#ff7ac0", "#fff5ea"],
    ][(Math.random() * 5) | 0];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283,
      v = (i % 2 ? 6 : 11) * (0.85 + Math.random() * 0.3);
    parts.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 2,
      r: a,
      vr: 0.2,
      w: 9,
      h: 9,
      c: cs[i % 2],
      l: 0,
    });
  }
  if (!fxOn) {
    fxOn = true;
    fx.hidden = false;
    requestAnimationFrame(fxStep);
  }
}

let banT = 0;

function banner(k, tt, s, ms = 4200, cls = "") {
  $("ban").className = cls;
  $("banK").innerHTML = k || "";
  $("banT").textContent = tt;
  $("banT").style.fontSize = "";
  $("banS").innerHTML = s || "";
  $("ban").hidden = false;
  const el = $("ban").firstElementChild;
  el.style.animation = "none";
  el.offsetWidth;
  el.style.animation = "";
  clearTimeout(banT);
  banT = setTimeout(() => ($("ban").hidden = true), ms);
  SND.fan();
  confetti();
}

$("ban").onclick = () => {
  $("ban").hidden = true;
};

let toastT = 0;

function toast(m) {
  let el = $("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    document.body.append(el);
  }
  el.textContent = m;
  el.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (el.hidden = true), 1600);
}
/* after a delete: a few seconds to take it back */
let undoT = 0;

const undoHide = () => {
  clearTimeout(undoT);
  const u = $("undo");
  if (u) u.hidden = true;
};

function undoShow(what, back) {
  let u = $("undo");
  if (!u) {
    u = document.createElement("div");
    u.id = "undo";
    u.setAttribute("role", "status");
    document.body.append(u);
  }
  u.innerHTML = `<span>${t("s_del")}${what ? ": " + esc(what) : ""}</span><button class="gold">↩ ${t("s_undo")}</button>`;
  u.hidden = false;
  u.querySelector("button").onclick = () => {
    undoHide();
    back();
    setupBody();
  };
  clearTimeout(undoT);
  undoT = setTimeout(undoHide, 8000);
}

const nap = (ms) => new Promise((z) => setTimeout(z, ms));
/* repaint only what changed, so a phone connecting doesn't restart the animations */
const paint = (el, s) => {
  if (el && el._h !== s) {
    el._h = s;
    el.innerHTML = s;
  }
};
