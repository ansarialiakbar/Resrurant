import type { MetadataRoute } from "next";
import { restaurantConfig } from "@/config/restaurant.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: restaurantConfig.seo.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
