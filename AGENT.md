# Neon Breaker — one prompt, one game

This entry is a short video on X for make.fun's "The agent builds a game from
one prompt" bounty ($100, top 50 share it). The video shows an AI coding
agent building a tiny browser game from a single prompt while you watch: the
prompt, the agent working, the finished game running, and make.fun's referral
end card with referral code `svztvwhg` at the end.

## The one prompt

> Make a tiny browser breakout game: move a glowing paddle with the mouse or
> arrow keys, bounce a ball to smash rows of neon bricks, score points per
> brick, three lives, game over screen, restart with one key. One HTML file,
> canvas, dark arcade look, big readable score.

## The game

`index.html` — Neon Breaker, a single self-contained file. Move the paddle
with the mouse or the arrow keys, press Space (or click) to launch the ball,
smash every neon brick for points, 3 lives, press R to play again after game
over. Open it in any browser; no build step, no server needed.

## The entry

- `POST.json` — the X post's address (`{"url": "https://x.com/<handle>/status/<id>"}`).
  Placeholder until the video is posted; the real post URL goes in before submit.
- `main.ts` — Node 22 program, copies `POST.json` to `/output/POST.json`.
  Run locally: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`

## The post

Posted natively on X from a public account, video attached, text carrying
make.fun / `@makefunai` and the play code `makefun-sparkler-gourd-rhino`.
Places go by the post's score: views + 10 × (likes + reposts + quotes +
replies), read from X after the deadline (3 Dec 2026, 15:00 WIB).
