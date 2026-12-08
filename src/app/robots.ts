import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin/" },
      // Keep the decorative hero globe out of Google Images so searches for
      // the name show the headshot. Googlebot-Image follows only its own
      // group, so /admin/ is repeated here.
      { userAgent: "Googlebot-Image", allow: "/", disallow: ["/admin/", "/hero-circle-bg.webp"] },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
