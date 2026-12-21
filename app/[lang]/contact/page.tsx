import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { langOf, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Rich } from "@/components/rich";
import { ContactForm } from "@/components/contact-form";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) { return pageMeta((await params).lang, "contact"); }

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await langOf(params), c = getDict(lang).contact;
  const addresses: [string, string[]][] = [[c.office, contact.office], [c.factory, contact.factory]];
  return <>
    <PageHero kick={c.kick} title={<Rich parts={c.title} />} text={c.text} />
    <section id="quote" className="wrap py-section grid gap-10 lg:grid-cols-12 scroll-mt-24">
      <div className="lg:col-span-4 flex flex-col gap-6">
        {([[c.sales, contact.sales], [c.careers, contact.hr]] as const).map(([label, mail]) => <a key={mail} href={`mailto:${mail}`} className="panel p-7 flex gap-4 hover:border-fg/30 transition"><Mail className="text-accent shrink-0" /><div><div className="kick">{label}</div><div className="mt-1">{mail}</div></div></a>)}
        {/* Postal addresses stay in English, as written on MIDP's own documents. */}
        {addresses.map(([label, lines]) => <div key={label} className="panel p-7 flex gap-4"><MapPin className="text-accent shrink-0" /><div><div className="kick">{label}</div>{lines.map((l) => <div key={l} className="mt-1"><bdi>{l}</bdi></div>)}</div></div>)}
        <a href={contact.map} target="_blank" rel="noopener noreferrer" className="btn2 self-start">{c.openMaps} <ArrowUpRight size={16} className="rtl:-scale-x-100" /></a>
      </div>
      <div className="lg:col-span-8"><ContactForm /></div>
    </section>
  </>;
}
