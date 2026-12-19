// Intrinsic size of a WebP under public/, read at build time so every <img> can carry
// width/height and reserve its space before it loads (no layout shift).
import { openSync, readSync, closeSync } from "node:fs";
import path from "node:path";

const cache = new Map<string, { width: number; height: number } | undefined>();

export function imageSize(src: string): { width: number; height: number } | undefined {
  if (cache.has(src)) return cache.get(src);
  let size: { width: number; height: number } | undefined;
  try {
    const fd = openSync(path.join(process.cwd(), "public", src), "r");
    const b = Buffer.alloc(32);
    readSync(fd, b, 0, 32, 0);
    closeSync(fd);
    if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const chunk = b.toString("ascii", 12, 16);
      if (chunk === "VP8X") size = { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
      else if (chunk === "VP8 ") size = { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      else if (chunk === "VP8L") {
        const v = b.readUInt32LE(21);
        size = { width: (v & 0x3fff) + 1, height: ((v >> 14) & 0x3fff) + 1 };
      }
    }
  } catch {
    size = undefined;
  }
  cache.set(src, size);
  return size;
}
