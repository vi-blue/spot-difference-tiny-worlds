# Spot the Difference — Three Tiny Worlds

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![entry rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vi-blue/spot-difference-tiny-worlds/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![entry reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vi-blue/spot-difference-tiny-worlds/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that plays offline in a desktop
browser from its own files — no network requests, no external assets. Built
for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## How to play

Open `game/index.html` in Chrome (or any desktop browser). Two near-identical
pictures sit side by side; click a difference in either picture to mark it on
both. The HUD counts how many differences remain. Find all 10 to finish a
level.

- **Scoring:** +100 per find, −20 per mistake, −30 per hint, plus a speed bonus.
- **Hints:** 3 per level, shown as a golden ring.
- **Keyboard:** `H` hint, `R` restart, `1`/`2`/`3` switch level.

## Levels

| Level | Scene | Difficulty | Differences | Par time |
|---|---|---|---|---|
| 1 | Sunny Park | Easy | 10 | 150s |
| 2 | Cozy Café | Medium | 10 | 210s |
| 3 | Coral Reef | Hard | 10 | 270s |

Every scene is drawn procedurally as inline SVG (original art, no images);
each painter renders the original and the altered copy from one function, so
every difference is drawn, never pasted. Click radii tighten per level.

## Run it

```bash
# Play in the browser (offline, static files):
open game/index.html        # macOS; on Linux: xdg-open game/index.html

# Or run the Node 22.18+ grader entry point, which copies game/ and
# screenshots/ to the output directory and writes dossier.json:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` is the grader entrypoint: it hands in `game/` and
`screenshots/` and writes `dossier.json` with the vendored make.fun
library in `vendor/makefun-game.ts`.

## File structure

```
main.ts                  Node 22 grader entrypoint; writes dossier.json
game/index.html          The playable game (single file, offline)
screenshots/             Renders of the game's own SVG scenes with HUD/markers
vendor/makefun-game.ts   make.fun game library, copied unchanged from the bounty kit
LICENSE                  MIT
README.md                This file
```

## Screenshots

![Sunny Park](screenshots/01-sunny-park.png)
![Cozy Café](screenshots/02-cozy-cafe.png)
![Coral Reef](screenshots/03-coral-reef.png)

## Development record

Built by Muse (an AI agent) at the request of Wei Li. The full agent
session transcripts required by the bounty are bundled at submission time
with the kit's bundle tool.

## License

MIT — see `LICENSE`.
