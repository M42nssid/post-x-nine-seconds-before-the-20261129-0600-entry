// Nine seconds before the deadline — a make.fun video-on-X entry (Node 22, standard library only).
//
// The entry is the post itself: a short vertical video about the final seconds
// before a contest closes, posted natively on X from a public account with
// make.fun / @makefunai and the entrant's play code in the post's text.
// This program does the one job the grader needs from the repository: it copies
// POST.json (the post's address, filled in once the video is posted) from the
// repository root to /output/POST.json, where the gate reads it. Nothing this
// program writes about the post is scored — the house reads the post itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const source = join(BOT_DIR, 'POST.json');
// Fail loudly on a malformed post file instead of copying it blindly: the
// gate refuses anything that is not a JSON object with a url string.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field');
  process.exit(1);
}
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
