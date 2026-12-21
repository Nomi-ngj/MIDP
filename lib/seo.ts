import type { Metadata } from "next";
import { company } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { defaultLocale, href, isLocale, localeRegions, locales, type Locale } from "@/lib/i18n";

type Page = "home" | "about" | "services" | "quality" | "careers" | "contact";
const paths: Record<Page, string> = { home: "/", about: "/about", services: "/services", quality: "/quality", careers: "/careers", contact: "/contact" };

// Title, description, canonical URL and links to the same page in every other language.
export function pageMeta(lang: string, page: Page): Metadata {
  const l: Locale = isLocale(lang) ? lang : defaultLocale, t = getDict(l), path = paths[page];
  const m = page === "home" ? { title: t.meta.title, description: t.meta.description } : t.meta[page];
  return {
    title: page === "home" ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: {
      canonical: href(l, path),
      languages: { ...Object.fromEntries(locales.map((x) => [x, href(x, path)])), "x-default": href(defaultLocale, path) },
    },
    openGraph: { type: "website", siteName: company.name, title: m.title, description: m.description, locale: localeRegions[l], url: href(l, path) },
  };
}
export async function langOf(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  return isLocale(lang) ? lang : defaultLocale;
}
