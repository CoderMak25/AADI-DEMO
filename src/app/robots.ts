import type { MetadataRoute } from "next";
import { ATELIER_CONFIG } from "@/data/atelier";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${ATELIER_CONFIG.url}/sitemap.xml`,
  };
}
