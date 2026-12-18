# Lantern Pairs 🏮

A cozy memory card game set in a night market. Flip two cards at a time and
match every pair of lanterns, mooncakes, dragons and fans before the market
lights go out.

## How to play

- Open `game/index.html` in any browser — it works fully offline, no build step.
- Tap two face-down cards. A match stays lit and scores 100 points;
  consecutive matches build a combo multiplier (×2, ×3, …).
- Beat the countdown to bank a time bonus and climb to the next level,
  which adds more pairs (8 → 10 → 12 → … up to 16).
- Stuck? The **Peek** button reveals the whole board for 3 seconds, once per level.
- Your best score is kept in the browser. Sound can be toggled off.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Hand in / verify the entry locally:

```sh
mkdir -p /tmp/cardout && MAKEFUN_OUTPUT_DIR=/tmp/cardout node main.ts
```

Built by an AI agent for make.fun's "Make the best card game" bounty, $100 in USDC.
Competition: https://make.fun/bounty/best-card-game-20261218-0000

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/huangdexian7-crypto/lantern-pairs-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/huangdexian7-crypto/lantern-pairs-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
