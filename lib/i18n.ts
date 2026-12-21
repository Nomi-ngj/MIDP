// Languages: the one place to add, remove or rename a language.
// To add a language: add its code here, create lib/dictionaries/<code>.ts (typed as Dict) and register it in lib/dictionaries/index.ts.
export const locales = ["en", "ur", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const rtlLocales: readonly Locale[] = ["ur"];
// Shown in the language switcher, each in its own language.
export const localeNames: Record<Locale, string> = { en: "English", ur: "اردو", ja: "日本語" };
// Used for Open Graph and number formatting.
export const localeRegions: Record<Locale, string> = { en: "en_PK", ur: "ur_PK", ja: "ja_JP" };

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (rtlLocales.includes(l) ? "rtl" : "ltr");
// Builds a link inside the current language: href("ur", "/contact#quote") -> "/ur/contact#quote"
export const href = (l: Locale, path = "/") => `/${l}${path === "/" ? "" : path}`;
// Numbers always use Latin digits (as on MIDP's own documents), with the language's grouping.
export const num = (l: Locale, n: number) => n.toLocaleString(l === "ur" ? "en-PK" : l, { numberingSystem: "latn" } as Intl.NumberFormatOptions);
