import type { MetadataRoute } from "next";
import { company } from "@/lib/data";
import { href, locales } from "@/lib/i18n";

// Every page in every language, each listing its other-language versions.
const paths = ["/", "/about", "/services", "/quality", "/careers", "/contact"];
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) => locales.map((l) => ({
    url: company.domain + href(l, p), lastModified: new Date(),
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, company.domain + href(x, p)])) },
  })));
}
