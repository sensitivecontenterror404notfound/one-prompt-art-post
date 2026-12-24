// One Prompt Art hand-in, Christmas Eve 2026 (Node 22, stdlib only).
// The entry itself is a 20-second vertical video posted natively on X:
// a blank canvas, one typed prompt, a lighthouse painting growing layer
// by layer, golden birds from a second prompt, and a timeline of kept
// moments. Every frame was drawn procedurally by the agent in its
// recorded session; nothing was downloaded or copied from the site.
// This file is only the courier: it validates POST.json, copies it into
// the output directory and exits 0. The house reads the post's views
// straight from X; nothing here talks to the network.
// Outside the grader, MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR override the
// default /bot and /output paths so the hand-in can be rehearsed locally.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly on a malformed hand-in instead of copying garbage: the
// house wants exactly {"url":"https://x.com/<handle>/status/<id>"}.
const source = join(botDir, 'POST.json');
const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const url = (parsed as { url?: unknown }).url;
const statusUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (typeof url !== 'string' || !statusUrl.test(url)) {
  throw new Error(`POST.json must hold {"url":"https://x.com/<handle>/status/<id>"}, got: ${String(url)}`);
}

// Name the post id in the log so a rehearsal run can be matched against
// the X post by eye before anything is submitted.
const postId = url.split('/status/')[1];

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, 'POST.json');
copyFileSync(source, target);
console.log(`One Prompt Art: handed in post ${postId} (${url}) -> ${target}`);
