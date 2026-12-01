import type { MetadataRoute } from "next";
import { companyData } from "@/data/companyData";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = companyData.seo.canonicalBaseUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
