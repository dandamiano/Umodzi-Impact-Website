import { withBasePath } from "@/lib/paths";

/**
 * Smaller copies made by scripts/resize-photos.mjs, in public/photos/w<width>/.
 * Keep in step with WIDTHS in that script.
 */
const PHOTO_WIDTHS = [480, 960] as const;

/** Top-level photos only (`/photos/IMG_1234.jpg`), not brand files or subfolders. */
const RESIZABLE_PHOTO = /^\/photos\/([^/]+\.jpe?g)$/i;

/**
 * Static-export loader. There is no image server, so:
 * - photos are served from the smallest pre-made copy that covers the
 *   requested srcset width, falling back to the original;
 * - public folder files are not rewritten by basePath / assetPrefix, so the
 *   GitHub Pages subpath is added here.
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  const match = RESIZABLE_PHOTO.exec(src);
  const size = match ? PHOTO_WIDTHS.find((candidate) => width <= candidate) : undefined;
  return withBasePath(size ? `/photos/w${size}/${match![1]}` : src);
}
