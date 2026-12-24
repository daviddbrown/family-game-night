const PAL = ["#ff4d5e", "#3d8bff", "#ffc93c", "#2ed47a", "#c07bff", "#ff8a3d", "#22d3ee", "#ff7ac0"];

const OPC = ["#e8283c", "#2f6fe0", "#e0a100", "#16a35a"];

const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

const $ = (id) => document.getElementById(id);

const shuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const ci = (v, a, b) => {
  v = Math.round(Number(v));
  return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : a;
};

const clone = (o) => JSON.parse(JSON.stringify(o));

const newId = () => Math.random().toString(36).slice(2, 10).padEnd(8, "0");
