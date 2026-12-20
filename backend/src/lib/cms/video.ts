import { readFile } from "node:fs/promises";

export const MAX_CMS_VIDEO_SECONDS = 180;
export const MAX_CMS_VIDEO_BYTES = 80 * 1024 * 1024;

const VIDEO_MIMES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

export function isCmsVideoMime(mime: string): boolean {
  return VIDEO_MIMES.has(mime);
}

export async function isAllowedVideoFile(
  filePath: string,
  mime: string,
): Promise<boolean> {
  if (!isCmsVideoMime(mime)) return false;
  const header = await readFile(filePath);
  if (header.length < 12) return false;
  if (mime === "video/webm") {
    return (
      header[0] === 0x1a &&
      header[1] === 0x45 &&
      header[2] === 0xdf &&
      header[3] === 0xa3
    );
  }
  return header.toString("ascii", 4, 8) === "ftyp";
}

function readBoxes(
  buf: Buffer,
  start: number,
  end: number,
  visit: (type: string, dataStart: number, dataEnd: number) => void,
) {
  let offset = start;
  while (offset + 8 <= end) {
    let size = buf.readUInt32BE(offset);
    const type = buf.toString("ascii", offset + 4, offset + 8);
    let header = 8;
    if (size === 1) {
      if (offset + 16 > end) break;
      const large = buf.readBigUInt64BE(offset + 8);
      if (large > BigInt(Number.MAX_SAFE_INTEGER)) break;
      size = Number(large);
      header = 16;
    } else if (size === 0) {
      size = end - offset;
    }
    if (size < header || offset + size > end) break;
    visit(type, offset + header, offset + size);
    offset += size;
  }
}

function mp4DurationSeconds(buf: Buffer): number | null {
  let duration: number | null = null;

  function walk(start: number, end: number) {
    readBoxes(buf, start, end, (type, dataStart, dataEnd) => {
      if (type === "moov" || type === "trak" || type === "mdia") {
        walk(dataStart, dataEnd);
        return;
      }
      if (type !== "mvhd" || dataEnd - dataStart < 20) return;
      const version = buf[dataStart];
      if (version === 1) {
        if (dataEnd - dataStart < 32) return;
        const timescale = buf.readUInt32BE(dataStart + 20);
        const ticks = Number(buf.readBigUInt64BE(dataStart + 24));
        if (timescale > 0) duration = ticks / timescale;
        return;
      }
      const timescale = buf.readUInt32BE(dataStart + 12);
      const ticks = buf.readUInt32BE(dataStart + 16);
      if (timescale > 0) duration = ticks / timescale;
    });
  }

  walk(0, buf.length);
  return duration;
}

function webmDurationSeconds(buf: Buffer): number | null {
  // Duration element id 0x4489, typically followed by a 4- or 8-byte float (ms).
  for (let i = 0; i < buf.length - 6; i += 1) {
    if (buf[i] !== 0x44 || buf[i + 1] !== 0x89) continue;
    const sizeByte = buf[i + 2];
    const size = sizeByte & 0x7f;
    if (size !== 4 && size !== 8) continue;
    if (i + 3 + size > buf.length) continue;
    const value =
      size === 4 ? buf.readFloatBE(i + 3) : buf.readDoubleBE(i + 3);
    if (Number.isFinite(value) && value > 0) return value / 1000;
  }
  return null;
}

export async function readVideoDurationSeconds(
  filePath: string,
  mime: string,
): Promise<number | null> {
  const buf = await readFile(filePath);
  if (mime === "video/webm") return webmDurationSeconds(buf);
  return mp4DurationSeconds(buf);
}
