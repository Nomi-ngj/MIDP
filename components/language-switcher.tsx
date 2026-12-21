"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Globe } from "lucide-react";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { useI18n } from "./i18n";

// Switches language and stays on the same page. The choice is remembered (cookie) for the next visit.
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, t } = useI18n(), path = usePathname();
  const [open, setOpen] = useState(false), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);
  const go = (l: Locale) => {
    setOpen(false);
    if (l === lang) return;
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    // A full page load, not a client-side route change: the whole document (lang, dir, fonts) changes,
    // and it keeps the theme script in <head> running only on real page loads.
    window.location.assign(path.replace(new RegExp(`^/${lang}(?=/|$)`), `/${l}`) + window.location.search + window.location.hash);
  };
  return <div ref={box} className={`relative ${className}`}>
    <button type="button" onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open} aria-label={t.ui.language}
      className="flex h-10 items-center gap-2 rounded-full border border-line px-3 text-sm text-fg transition hover:border-accent hover:text-accent">
      <Globe size={16} /><span>{localeNames[lang]}</span>
    </button>
    {open && <ul role="menu" className="absolute end-0 top-12 min-w-40 rounded-2xl border border-line bg-surface p-1.5 shadow-[0_20px_50px_-20px_rgb(var(--fg)/0.35)]">
      {locales.map((l) => <li key={l}><button type="button" role="menuitemradio" aria-checked={l === lang} lang={l} onClick={() => go(l)}
        className={`flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-start text-sm transition hover:bg-fg/5 ${l === lang ? "text-accent" : "text-fg"}`}>
        {localeNames[l]}{l === lang && <Check size={15} />}</button></li>)}
    </ul>}
  </div>;
}
