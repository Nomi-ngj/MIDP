import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/noto-nastaliq-urdu";
import "@fontsource-variable/noto-sans-jp";
import "../globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Motion } from "@/components/motion";
import { I18nProvider } from "@/components/i18n";
import { themeInit } from "@/components/theme-toggle";
import { company } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { dirOf, isLocale, locales } from "@/lib/i18n";

// One static version of every page per language.
export const dynamicParams = false;
export function generateStaticParams() { return locales.map((lang) => ({ lang })); }

export const metadata: Metadata = {
  metadataBase: new URL(company.domain),
  title: { default: company.name, template: `%s | ${company.short}` },
};

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <html lang={lang} dir={dirOf(lang)} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
    <body suppressHydrationWarning><I18nProvider lang={lang} t={getDict(lang)}><Header /><Motion /><main id="main">{children}</main><Footer /></I18nProvider></body>
  </html>;
}
