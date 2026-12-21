/**
 * Makes smaller copies of every photo in public/photos so phones and
 * thumbnails don't download the full 1600px files.
 *
 *   public/photos/IMG_1234.jpg  ->  public/photos/w480/IMG_1234.jpg
 *                                   public/photos/w960/IMG_1234.jpg
 *
 * lib/image-loader.ts picks the right copy for each srcset width.
 * Run after adding or replacing photos:  node scripts/resize-photos.mjs
 * Uses sharp, which ships with Next.js.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Keep in step with PHOTO_WIDTHS in lib/image-loader.ts.
const WIDTHS = [480, 960];
const photosDir = path.resolve("public/photos");

const files = (await readdir(photosDir)).filter((name) => /\.jpe?g$/i.test(name));

for (const width of WIDTHS) {
  const outDir = path.join(photosDir, `w${width}`);
  await mkdir(outDir, { recursive: true });

  for (const name of files) {
    const source = path.join(photosDir, name);
    const target = path.join(outDir, name);
    const existing = await stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= (await stat(source)).mtimeMs) continue;

    await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true })
      .toFile(target);
  }
}

console.log(`Resized ${files.length} photos to ${WIDTHS.join(", ")}px wide.`);
