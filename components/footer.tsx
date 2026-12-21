"use client";
import Link from "next/link";
import { company, contact, nav, socials } from "@/lib/data";
import { href } from "@/lib/i18n";
import { useI18n } from "./i18n";
import { Logo } from "./logo";

export function Footer() {
  const { lang, t } = useI18n(), f = t.footer;
  return <footer className="relative border-t border-line bg-surface overflow-hidden">
    <div className="wrap py-20 grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5 flex flex-col gap-6"><Logo /><p className="text-muted max-w-sm">{t.company.tagline}</p><p className="kick">{f.group}</p></div>
      <div className="lg:col-span-2 flex flex-col gap-3"><span className="kick mb-2">{f.explore}</span>{nav.map((n) => <Link key={n.id} href={href(lang, n.path)} className="text-muted hover:text-fg">{t.nav[n.id]}</Link>)}</div>
      <div className="lg:col-span-3 flex flex-col gap-3"><span className="kick mb-2">{f.contact}</span><a href={`mailto:${contact.sales}`} className="text-muted hover:text-fg">{contact.sales}</a><a href={`mailto:${contact.hr}`} className="text-muted hover:text-fg">{contact.hr}</a><p className="text-muted text-sm mt-2"><bdi>{contact.office.join(", ")}</bdi></p></div>
      <div className="lg:col-span-2 flex flex-col gap-3"><span className="kick mb-2">{f.follow}</span>{socials.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">{s.name}</a>)}</div>
    </div>
    <div className="wrap pb-10 flex flex-col md:flex-row justify-between gap-4 text-xs text-muted/70 font-mono"><bdi>© {new Date().getFullYear()} {company.legal}</bdi><bdi>ISO 9001 · ISO 14001 · IATF 16949</bdi></div>
    <div aria-hidden className="pointer-events-none select-none font-display font-semibold text-[22vw] leading-[0.8] tracking-tighter text-fg/[0.04] text-center -mb-[4vw]">MIDP</div>
  </footer>;
}
