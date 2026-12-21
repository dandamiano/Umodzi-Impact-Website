import type { Metadata } from "next";
import { heroPhoto } from "@/data/gallery";
import { site } from "@/lib/constants";

/**
 * Public address of the site, used for canonical links, social previews and
 * the sitemap. Includes the GitHub Pages subpath.
 */
export const siteUrl = "https://dandamiano.github.io/Umodzi-Impact-Website";

/** Photo shown when a page link is shared (WhatsApp, LinkedIn, Facebook…). */
const shareImage = heroPhoto
  ? {
      url: heroPhoto.src,
      width: heroPhoto.width,
      height: heroPhoto.height,
      alt: heroPhoto.alt,
    }
  : undefined;

/**
 * Title, description, canonical URL and link-preview tags for one page.
 * `path` is the route with a trailing slash, e.g. "/about/".
 * Pass no title for the home page, which uses the site name alone.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const shareTitle = title ? `${title} | ${site.name}` : site.name;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_MW",
      url: path,
      title: shareTitle,
      description,
      ...(shareImage ? { images: [shareImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      ...(shareImage ? { images: [shareImage.url] } : {}),
    },
  };
}
