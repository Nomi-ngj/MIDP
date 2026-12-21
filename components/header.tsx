"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/data";
import { href } from "@/lib/i18n";
import { useI18n } from "./i18n";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";

export function Header() {
  const { lang, t } = useI18n();
  const path = usePathname(); const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => setOpen(false), [path]);
  const links = nav.map((n) => ({ ...n, url: href(lang, n.path), label: t.nav[n.id] }));
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || open ? "bg-surface/80 backdrop-blur-xl border-b border-line" : "border-b border-transparent"}`}>
    <div className="wrap flex h-20 items-center justify-between gap-4">
      <Link href={href(lang)} aria-label={t.ui.home}><Logo /></Link>
      <nav className="hidden lg:flex items-center gap-1">{links.map((n) => <Link key={n.id} href={n.url} className={`relative px-4 py-2 text-sm transition ${path.startsWith(n.url) ? "text-fg" : "text-muted hover:text-fg"}`}>{n.label}{path.startsWith(n.url) && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-accent" />}</Link>)}</nav>
      <div className="flex items-center gap-2 sm:gap-3"><LanguageSwitcher /><ThemeToggle />
        <Link href={href(lang, "/contact#quote")} className="hidden xl:inline-flex items-center gap-2 rounded-full bg-fg text-bg px-5 py-2.5 text-sm font-semibold hover:bg-accent hover:text-on-accent transition">{t.ui.requestQuote} <ArrowUpRight size={16} className="rtl:-scale-x-100" /></Link>
        <button className="lg:hidden p-2" aria-label={open ? t.ui.closeMenu : t.ui.openMenu} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
    </div>
    {open && <nav className="lg:hidden wrap pb-8 flex flex-col">{links.map((n) => <Link key={n.id} href={n.url} className="py-4 border-b border-line font-display text-3xl">{n.label}</Link>)}<Link href={href(lang, "/contact#quote")} className="btn mt-6 self-start">{t.ui.requestQuote}</Link></nav>}
  </header>;
}
