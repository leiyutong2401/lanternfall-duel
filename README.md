# Lanternfall — a duel of ember, tide & gale

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/leiyutong2401/lanternfall-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/leiyutong2401/lanternfall-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original lane-duel card game for the desktop browser. Three lanterns
burn between you and the Keeper. Lay your cards face-down, bluff across
the lanes, then light every lantern at once and watch the suits clash.

## Play

Open `game/index.html` in a desktop browser — no network, no build
step, no assets. Or serve the folder:

```sh
node serve.ts   # then open http://localhost:8080
```

## How it works

- **Three lanes** — Ember 🔥, Tide 🌊 and Gale 🍃. Each round you spend
  energy (3, growing to 7) to lay creature cards face-down into lanes;
  the Keeper answers in the dark, then all cards flip together.
- **Win lanes, deal damage.** The higher total power in a lane wins it
  and burns the difference into the loser's lantern-light. First to
  snuff the other side's light (20–24) wins the duel.
- **Suit triangle + lane affinity.** Ember beats Gale, Gale beats Tide,
  Tide beats Ember: a majority suit that beats the opposing majority
  adds +2. A card fighting in its home lane adds +1. Small cards with
  the right suit routinely topple titans — that is the game.
- **Ritual cards** (Lantern Oil: draw 2 · Second Wind: +2 energy ·
  Aegis of Mist: +5 shield) bend a round without adding power.
- **Three Keepers** of rising skill — Pip the Apprentice, The Keeper,
  and Grand Keeper Vesper — unlocked in order. The AI spreads power
  greedily across lanes with skill-tiered noise; balance was tuned
  with 200 simulated AI-vs-AI matches per Keeper (`?sim=200`).
- **Seeded matches**: `?seed=42` replays the same shuffle and AI.
- Synthesized WebAudio sound (mutable), drifting ember particles,
  card-flip and damage animations, and full keyboard play
  (`1`–`8` pick a card, `Q`/`W`/`E` choose a lane, `Enter` lights
  the lanterns, `M` mutes).

## Layout

- `game/index.html` — the whole game, one static file
- `main.ts` — entry point: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via the vendored library
- `vendor/makefun-game.ts` — make.fun game library, unmodified
- `screenshots/` — real renders of the game (`?shot=title|table|win|lose`)
- `shots.json` — the screenshot recipes used

## License

MIT — see `LICENSE`.
