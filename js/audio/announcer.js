/* ---------- announcer (optional TTS) ---------- */
let tts = null;

function say(p) {
  if (!tts || !S.voice) return;
  const en = String(p[0] || ""),
    ko = String(p[1] || "");
  const lines =
    S.lang === "en"
      ? [{ text: en, language: "en" }]
      : S.lang === "ko"
        ? [{ text: ko, language: "ko" }]
        : [
            { text: ko, language: "ko" },
            { text: en, language: "en" },
          ];
  tts.speak(lines.filter((l) => l.text)).catch(() => {});
}
