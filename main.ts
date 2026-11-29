// news-image-20261129 entry (Node 22, standard library only).
// The entry is the PNG beside this file; the program copies it to the output
// directory and reports on stderr if the picture would miss the gate limits
// (at most 1 MiB, at most 1024x1024 px).
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dst = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
try { chmodSync(dst, 0o644); } catch { /* best effort only: the copy is the deliverable, and a chmod failure must never fail the run */ }

// Gate check (local only; the gate itself decides): PNG signature, IHDR size, byte cap.
const buf = readFileSync(dst);
const bytes = statSync(dst).size;
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngSig.every((v, i) => buf[i] === v) && buf.toString('ascii', 12, 16) === 'IHDR';
if (!isPng) console.error('main.ts: entry.png is not a PNG');
else {
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (bytes > 1048576) console.error(`main.ts: entry.png is ${bytes} bytes (max 1048576)`);
  if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} pixels (max 1024x1024)`);
  if (bytes <= 1048576 && width <= 1024 && height <= 1024) console.error(`main.ts: copied entry.png (${bytes} bytes, ${width}x${height})`);
}
if (!existsSync(dst)) throw new Error('main.ts: copy failed, no output file');
