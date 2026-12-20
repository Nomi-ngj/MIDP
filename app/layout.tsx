import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Motion } from "@/components/motion";
import { themeInit } from "@/components/theme-toggle";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.midp.com.pk"),
  title: { default: `${company.name} | Steel Coil Processing in Karachi`, template: `%s | ${company.short}` },
  description: "Pakistan's first professional steel coil center: slitting, levelling, cut-to-length and re-shearing. IATF 16949, ISO 9001 and ISO 14001 certified. Backed by Marubeni-Itochu Steel and Dawood Engineering.",
  openGraph: { type: "website", siteName: company.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
    <body suppressHydrationWarning><Header /><Motion /><main id="main">{children}</main><Footer /></body>
  </html>;
}
