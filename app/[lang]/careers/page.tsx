import { ArrowUpRight, MapPin } from "lucide-react";
import { contact } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { langOf, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Rich } from "@/components/rich";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) { return pageMeta((await params).lang, "careers"); }

export default async function Careers({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await langOf(params), c = getDict(lang).careers;
  return <>
    <PageHero kick={c.kick} title={<Rich parts={c.title} />} text={c.text} />
    <section className="wrap py-section grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-4 flex flex-col gap-6"><span className="kick">{c.locationsKick}</span>{c.locations.map((l) => <div key={l} className="flex items-center gap-3 font-display text-3xl"><MapPin className="text-accent" />{l}</div>)}<a href={`mailto:${contact.hr}?subject=${encodeURIComponent(c.application)}`} className="btn self-start mt-4">{c.emailResume} <ArrowUpRight size={18} className="rtl:-scale-x-100" /></a><p className="text-sm text-muted">{contact.hr}</p></div>
      <ul className="lg:col-span-8 divide-y divide-line border-y border-line">{c.departments.map((d, i) => <li key={d} data-reveal><a href={`mailto:${contact.hr}?subject=${encodeURIComponent(`${c.application} – ${d}`)}`} className="group flex items-center justify-between py-7 hover:ps-4 transition-all"><span className="flex items-baseline gap-6"><span className="font-mono text-sm text-muted/70">{String(i + 1).padStart(2, "0")}</span><span className="font-display text-3xl md:text-4xl">{d}</span></span><ArrowUpRight className="text-muted/70 group-hover:text-accent group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45 transition" /></a></li>)}</ul>
    </section>
  </>;
}
