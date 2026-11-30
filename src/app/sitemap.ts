import type { MetadataRoute } from "next";
import { ATELIER_CONFIG } from "@/data/atelier";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: ATELIER_CONFIG.url,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
