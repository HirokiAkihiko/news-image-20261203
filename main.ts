// Entry for news-image-20261203: a one-page newspaper front page that sums
// up Thursday 3 December 2026. The image lives beside this file as
// entry.png, and this program copies it to the grader's output folder.
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The copy is byte-identical on every run: no network, no randomness,
// no drawing at run time.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), dest);
const bytes = statSync(dest).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, past the 1 MiB gate cap`);
}
console.log(`wrote ${dest} (${bytes} bytes)`);
