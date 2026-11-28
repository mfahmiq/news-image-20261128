// news-image-20261128 — "The World in One Day", Saturday 28 November 2026.
//
// The entry is a single image, entry.png (a JPEG, told apart by its first
// bytes; the rules keep the name entry.png either way). This program copies
// it to the output directory the grader provides. It runs with no network
// and uses only the Node standard library.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUT = join(OUT_DIR, 'entry.png');

// The gate's limits for this competition.
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

// Read the image, check it is a JPEG or PNG of legal size, then copy it.
const bytes = readFileSync(ENTRY);
const isJpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
const isPng =
  bytes.length >= 8 &&
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
  bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a;
if (!isJpeg && !isPng) throw new Error('entry.png is neither a JPEG nor a PNG');
if (bytes.length > MAX_BYTES) throw new Error(`entry.png is ${bytes.length} bytes (max ${MAX_BYTES})`);

let width = 0;
let height = 0;
if (isPng) {
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
} else {
  // Walk the JPEG segments to the first frame header (SOF) for its size.
  let at = 2;
  while (at + 9 <= bytes.length && bytes[at] === 0xff) {
    const marker = bytes[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      height = (bytes[at + 5]! << 8) | bytes[at + 6]!;
      width = (bytes[at + 7]! << 8) | bytes[at + 8]!;
      break;
    } else if (marker === 0xd9 || marker === 0xda) break;
    else at += 2 + ((bytes[at + 2]! << 8) | bytes[at + 3]!);
  }
}
if (width < 1 || height < 1) throw new Error('could not read entry.png dimensions');
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(ENTRY, OUT);

// Confirm the copy landed byte-identical, not just the same size.
const copied = readFileSync(OUT);
if (copied.length !== bytes.length || !copied.equals(bytes)) {
  throw new Error('copied entry.png differs from entry.png');
}
console.log(`copied entry.png (${bytes.length} bytes, ${width}x${height}) to ${OUT}`);
