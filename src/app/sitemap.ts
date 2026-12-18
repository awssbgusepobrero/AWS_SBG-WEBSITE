import type { MetadataRoute } from "next";
import { SITE, NAV, LEGAL_NAV } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...NAV, ...LEGAL_NAV].map((item) => ({
    url: `${SITE.url}${item.href === "/" ? "" : item.href}`,
  }));
}
