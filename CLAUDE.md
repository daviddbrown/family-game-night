# Family Game Night: where things live

A static site with no build step and no packages to install. `index.html` holds the page skeleton and loads plain
CSS and JS files. To run it, open `index.html` in a browser, or serve the folder.

All the scripts share one global scope: no `import`/`export`, and every top-level name must be unique across `js/`.

## Files

| Path | What it holds |
|---|---|
| `js/core/` | Shared by everything: helpers, language, saved state, page switching, scoreboard, phone connection, banners and confetti |
| `js/audio/` | Sound synth, sound effects (`SND`), theme song and the song player, welcome song (loops), announcer |
| `js/games/` | One file per game. `ladder/` and `mind/` are folders |
| `js/games/mind/` | `engine.js` runs every mind game; each game has its own file |
| `js/screens/` | Home, the welcome screen and opening show (`reveal.js`), the first game pick (`new-game.js`), win list, prize ceremony, tie breaker, settings (`setup.js`), what the phones show (`phone.js`), and the phone remote (`remote.js`) |
| `js/grinch.js` | The Grinch, a grumpy beetle who gloats |
| `js/main.js` | Top bar, menu, theme, startup. Loads last |
| `css/` | One file per area, named to match |
| `vendor/` | PeerJS and the QR code library. Don't edit |

## Rules that keep parallel work from colliding

- Put a feature's text next to the feature. Each file adds its own English/Korean text with `Object.assign(T, {...})`.
  Only text used everywhere goes in `js/core/i18n.js`.
- How-to-play steps are added the same way with `HOW`. A mind game adds itself with `LG`, `PLAY`, `DRAW` and `DEMO`.
- Stay in your area's files where you can. Changes in `js/core/` affect every game.
- Keep unrelated reformatting out of a change. The code is formatted with Prettier (settings in `.prettierrc`).

## Load order

- A new file needs a tag in `index.html`. Code that runs while loading can only use names from files above it; code
  inside functions can use anything.
- `js/core/` comes first and `js/main.js` last. A mind game file goes after `mind/engine.js`.
- CSS order matters too: a later file wins over an earlier one of equal weight. `@keyframes` names are global, so
  shared ones live in `css/base.css`.

## Publishing

Every file has to be published, not just `index.html`. After an update, reload the laptop and the phones so they all
run the same version.
