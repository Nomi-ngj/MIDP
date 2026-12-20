"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/content";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const path = usePathname(); const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => setOpen(false), [path]);
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || open ? "bg-surface/80 backdrop-blur-xl border-b border-line" : "border-b border-transparent"}`}>
    <div className="wrap flex h-20 items-center justify-between">
      <Link href="/" aria-label="MIDP home"><Logo /></Link>
      <nav className="hidden lg:flex items-center gap-1">{nav.map((n) => <Link key={n.href} href={n.href} className={`relative px-4 py-2 text-sm transition ${path.startsWith(n.href) ? "text-fg" : "text-muted hover:text-fg"}`}>{n.label}{path.startsWith(n.href) && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-accent" />}</Link>)}</nav>
      <div className="flex items-center gap-3"><ThemeToggle />
        <Link href="/contact#quote" className="hidden lg:inline-flex items-center gap-2 rounded-full bg-fg text-bg px-5 py-2.5 text-sm font-semibold hover:bg-accent hover:text-on-accent transition">Request a quote <ArrowUpRight size={16} /></Link>
        <button className="lg:hidden p-2" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
    </div>
    {open && <nav className="lg:hidden wrap pb-8 flex flex-col">{nav.map((n) => <Link key={n.href} href={n.href} className="py-4 border-b border-line font-display text-3xl">{n.label}</Link>)}<Link href="/contact#quote" className="btn mt-6 self-start">Request a quote</Link></nav>}
  </header>;
}
