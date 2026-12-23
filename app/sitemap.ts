import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@config/site";
import { ALL_NAV_LEAVES } from "@config/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...ALL_NAV_LEAVES.map((leaf) => ({
      url: `${SITE_CONFIG.url}${leaf.href}`,
      changeFrequency: "weekly" as const,
      priority: leaf.href === "/dashboard" ? 0.9 : 0.8,
    })),
  ];
}
