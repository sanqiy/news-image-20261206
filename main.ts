// One-page newspaper courier: proves the bundled front page is a real PNG, then delivers an exact copy.
// Validation proceeds from the outside in: total size, then the eight-byte signature, then the IHDR chunk and its dimensions, then the IEND trailer; the delivered copy is compared byte for byte so a silent truncation or rewrite cannot slip through.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HEADER_BYTES = [137, 80, 78, 71, 13, 10, 26, 10];
const CLOSING_BYTES = [0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130];
const SIZE_CEILING = 1024 * 1024;
const EDGE_CEILING = 1024;
const SMALLEST_PNG = 8 + 25 + 12;

function u32be(buf: Buffer, off: number): number {
  return ((buf[off] << 24) | (buf[off + 1] << 16) | (buf[off + 2] << 8) | buf[off + 3]) >>> 0;
}

function matchesAt(buf: Buffer, at: number, pattern: number[]): boolean {
  for (let k = 0; k < pattern.length; k += 1) {
    if (buf[at + k] !== pattern[k]) return false;
  }
  return true;
}

function checkPng(buf: Buffer): { width: number; height: number } {
  if (buf.length < SMALLEST_PNG) throw new Error(`only ${buf.length} bytes, far too short for a PNG image`);
  if (buf.length >= SIZE_CEILING) throw new Error(`${buf.length} bytes reaches the 1 MiB size ceiling`);
  if (!matchesAt(buf, 0, HEADER_BYTES)) throw new Error("opening bytes are not the PNG signature");
  if (u32be(buf, 8) !== 13) throw new Error("first chunk does not carry a 13-byte IHDR payload");
  if (buf.toString("latin1", 12, 16) !== "IHDR") throw new Error("first chunk is not named IHDR");
  const width = u32be(buf, 16);
  const height = u32be(buf, 20);
  if (width < 1 || width > EDGE_CEILING) throw new Error(`width of ${width} pixels is outside 1 to 1024`);
  if (height < 1 || height > EDGE_CEILING) throw new Error(`height of ${height} pixels is outside 1 to 1024`);
  if (!matchesAt(buf, buf.length - CLOSING_BYTES.length, CLOSING_BYTES)) throw new Error("closing bytes are not a valid IEND chunk");
  return { width, height };
}

function run(): void {
  const folder = dirname(fileURLToPath(import.meta.url));
  const source = resolve(folder, "entry.png");
  const original = readFileSync(source);
  const dims = checkPng(original);
  const destinationRoot = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
  mkdirSync(destinationRoot, { recursive: true });
  const destination = resolve(destinationRoot, "entry.png");
  copyFileSync(source, destination);
  const delivered = readFileSync(destination);
  if (delivered.length !== original.length) throw new Error("delivered copy has a different byte count");
  if (Buffer.compare(original, delivered) !== 0) throw new Error("delivered copy differs from the source bytes");
  console.log(`entry.png verified: ${dims.width} by ${dims.height} pixels, ${original.length} bytes delivered to ${destination}`);
}

try {
  run();
} catch (problem) {
  const detail = problem instanceof Error ? problem.message : String(problem);
  console.error(`entry.png rejected: ${detail}`);
  process.exit(1);
}
