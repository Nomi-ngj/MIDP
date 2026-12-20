import Link from "next/link";
import { company, contact, nav, socials } from "@/lib/content";
import { Logo } from "./logo";
export function Footer() {
  return <footer className="relative border-t border-white/10 bg-ink-2 overflow-hidden">
    <div className="wrap py-20 grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5 flex flex-col gap-6"><Logo /><p className="text-steel-400 max-w-sm">{company.tagline}</p><p className="kick">A Marubeni-Itochu Steel × Dawood Engineering company</p></div>
      <div className="lg:col-span-2 flex flex-col gap-3"><span className="kick mb-2">Explore</span>{nav.map((n) => <Link key={n.href} href={n.href} className="text-steel-300 hover:text-white">{n.label}</Link>)}</div>
      <div className="lg:col-span-3 flex flex-col gap-3"><span className="kick mb-2">Contact</span><a href={`mailto:${contact.sales}`} className="text-steel-300 hover:text-white">{contact.sales}</a><a href={`mailto:${contact.hr}`} className="text-steel-300 hover:text-white">{contact.hr}</a><p className="text-steel-400 text-sm mt-2">{contact.office.lines.join(", ")}</p></div>
      <div className="lg:col-span-2 flex flex-col gap-3"><span className="kick mb-2">Follow</span>{socials.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-steel-300 hover:text-white">{s.name}</a>)}</div>
    </div>
    <div className="wrap pb-10 flex flex-col md:flex-row justify-between gap-4 text-xs text-steel-500 font-mono"><span>© {new Date().getFullYear()} {company.legal}</span><span>ISO 9001 · ISO 14001 · IATF 16949</span></div>
    <div aria-hidden className="pointer-events-none select-none font-display font-semibold text-[22vw] leading-[0.8] tracking-tighter text-white/[0.03] text-center -mb-[4vw]">MIDP</div>
  </footer>;
}
