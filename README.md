# Twinlight Harbor

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kakashihcm/makefun-spot-diff-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kakashihcm/makefun-spot-diff-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game built for the make.fun bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

Three hand-painted scenes hang side by side with their near-identical twins:
a harbor at dawn, an old town market, and a pinewood camp at dusk. Every
scene is drawn entirely in code on canvas — sky, boats, bunting, campfire,
owl and all — and each twin quietly hides a handful of changes: a repainted
sail, a clock telling another hour, a deer that lost its antlers. The sets
grow as you go: 7 differences, then 8, then 9 in the fading light.

## How to play

- Click a difference in **either** painting to mark it; a gold ring and a
  burst of sparkles confirm the find on both panels, and the counter shows
  how many remain.
- A wrong click flashes a red cross and adds **+5 seconds** to your time.
- You get **3 hints** per painting: a glimmering ring gathers around one
  difference still hiding.
- Finish a painting to earn up to **3 stars**, judged on time, mistakes and
  hints used. Clear all three to claim the gallery.
- Keys: **H** hint · **N** next painting · **R** restart · **M** mute ·
  **1/2/3** jump to a level.

Sound is synthesized live with WebAudio — chimes for finds, a low buzz for
mistakes, a little arpeggio when a painting is complete. No assets, no
network: open `game/index.html` in a desktop browser and play.

## Layout

- `game/index.html` — page shell, HUD and overlays
- `game/src/paint.js` — shared canvas painting helpers
- `game/src/scene-harbor.js`, `scene-market.js`, `scene-camp.js` — the three
  scenes, each painted from code with its differences switched by id
- `game/src/levels.js` — level metadata and difference coordinates
- `game/src/game.js` — state, input, markers, hints, timer, overlays
- `game/src/sound.js` — WebAudio chimes
- `game/src/shots.js` — deterministic screenshot staging (`?shot=1..4`)
- `main.ts` — copies `game/` and `screenshots/` to the output directory and
  writes `dossier.json` via the vendored make.fun library

## License

MIT — see [LICENSE](LICENSE).
