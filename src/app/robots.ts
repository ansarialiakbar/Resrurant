import type { MetadataRoute } from "next";
import { restaurantConfig } from "@/config/restaurant.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${restaurantConfig.seo.siteUrl}/sitemap.xml`,
  };
}
