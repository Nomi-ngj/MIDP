"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { href } from "@/lib/i18n";
import { useI18n } from "./i18n";
import { Rich } from "./rich";

export function Cta() {
  const { lang, t } = useI18n(), c = t.cta;
  return <section className="wrap py-section">
    <div className="relative overflow-hidden rounded-[2rem] brushed border border-line px-8 py-16 md:px-16 md:py-24">
      <div aria-hidden className="absolute -end-24 -top-24 h-96 w-96 rounded-full bg-accent/30 blur-[100px]" />
      <div className="relative grid gap-10 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8 flex flex-col gap-5"><span className="kick-e">{c.kick}</span><h2 data-reveal className="d2"><Rich parts={c.title} className="text-muted" /></h2></div>
        <div className="lg:col-span-4 flex flex-wrap gap-4 lg:justify-end"><Link href={href(lang, "/contact#quote")} className="btn">{t.ui.requestQuote} <ArrowUpRight size={18} className="rtl:-scale-x-100" /></Link><Link href={href(lang, "/services")} className="btn2">{c.capabilities}</Link></div>
      </div>
    </div>
  </section>;
}
