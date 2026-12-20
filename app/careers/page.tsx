import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { careers } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
export const metadata: Metadata = { title: "Careers", description: "Join MID Pakistan Coil Center in Karachi or Lahore." };
export default function Careers() {
  return <>
    <PageHero kick="Careers" title={<>Shape the steel <span className="sheen">that shapes Pakistan.</span></>} text="We're always looking for driven people. Send your resume and tell us which team you'd like to join." />
    <section className="wrap py-section grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-4 flex flex-col gap-6"><span className="kick">Locations</span>{careers.locations.map((l) => <div key={l} className="flex items-center gap-3 font-display text-3xl"><MapPin className="text-ember" />{l}</div>)}<a href={`mailto:${careers.email}?subject=Application`} className="btn self-start mt-4">Email your resume <ArrowUpRight size={18} /></a><p className="text-sm text-steel-400">{careers.email}</p></div>
      <ul className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">{careers.departments.map((d, i) => <li key={d} data-reveal><a href={`mailto:${careers.email}?subject=${encodeURIComponent(`Application – ${d}`)}`} className="group flex items-center justify-between py-7 hover:pl-4 transition-all"><span className="flex items-baseline gap-6"><span className="font-mono text-sm text-steel-500">{String(i + 1).padStart(2, "0")}</span><span className="font-display text-3xl md:text-4xl">{d}</span></span><ArrowUpRight className="text-steel-500 group-hover:text-ember group-hover:rotate-45 transition" /></a></li>)}</ul>
    </section>
  </>;
}
