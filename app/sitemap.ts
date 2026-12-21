import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

const routes = [
  "/",
  "/about/",
  "/services/",
  "/packages/",
  "/experiences/",
  "/gallery/",
  "/contact/",
] as const;

/** Written to out/sitemap.xml at build time. */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
