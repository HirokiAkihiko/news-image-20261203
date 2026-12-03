// Entry for news-image-20261203: a one-page newspaper front page that sums
// up Thursday 3 December 2026. The image lives beside this file as
// entry.png, and this program copies it to the grader's output folder.
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The copy is byte-identical on every run: no network, no randomness,
// no drawing at run time.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
// The gate reads the file by its first bytes, so refuse anything that is
// not a PNG before it ever reaches /output: a JPEG would need a .jpg name
// and a different copy, and this entry ships one PNG only.
const head = readFileSync(src).subarray(0, 8);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((v, i) => head[i] === v)) {
  throw new Error('entry.png is not a PNG by its first bytes');
}
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
const bytes = statSync(dest).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, past the 1 MiB gate cap`);
}
console.log(`wrote ${dest} (${bytes} bytes)`);
