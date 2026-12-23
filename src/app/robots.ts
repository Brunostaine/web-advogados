import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Na demonstração (escritório fictício) nada deve ser indexado.
export default function robots(): MetadataRoute.Robots {
  if (siteConfig.isDemo) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
