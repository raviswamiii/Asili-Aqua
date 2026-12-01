import type { MetadataRoute } from "next";
import { companyData } from "@/data/companyData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyData.seo.canonicalBaseUrl.replace(/\/$/, "");
  const pages = Object.values(companyData.seo.pages);

  return pages.map((page) => ({
    url: new URL(page.canonicalPath, baseUrl).toString(),
    changeFrequency: page.canonicalPath === "/" ? "weekly" : "monthly",
    priority: page.canonicalPath === "/" ? 1 : 0.8,
  }));
}
