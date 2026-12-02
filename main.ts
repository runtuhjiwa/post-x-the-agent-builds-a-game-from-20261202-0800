// Neon Breaker — make.fun entry program (Node 22, standard library only).
//
// The entry is the X post itself: my agent made a ~44 second video of an AI
// coding agent building this tiny breakout game from one prompt, ending with
// make.fun's referral end card carrying referral code svztvwhg. The video is
// posted natively on X from a public account with make.fun / @makefunai and
// the play code makefun-sparkler-gourd-rhino in the post's text, and POST.json
// names that post. The house reads the post's counts from X itself; nothing
// this program writes about the post is scored.
//
// All this program has to do is copy POST.json from the repository root to
// /output/POST.json, where the gate reads it.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
