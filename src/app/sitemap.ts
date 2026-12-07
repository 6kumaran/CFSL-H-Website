import type { MetadataRoute } from "next";
import { navigation } from "../data/site-content";
import { policies } from "../data/policies";
import { siteConfig } from "../lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(["/", "/search", "/feedback"]);
  for (const item of navigation) {
    paths.add(item.href);
    item.children?.forEach((c) => paths.add(c.href));
  }
  policies.forEach((p) => paths.add(`/policies/${p.slug}`));
  return [...paths].map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: new Date() }));
}
