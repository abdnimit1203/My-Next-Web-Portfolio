import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${siteConfig.url}/abdullah-ibne-ali-full-stack-web-developer.jpg`],
    },
  ];
}
