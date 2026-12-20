import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/quality", "/careers", "/contact"].map((p) => ({ url: `https://www.midp.com.pk${p}`, lastModified: new Date() }));
}
