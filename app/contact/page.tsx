import type { Metadata } from "next";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = { title: "Contact", description: "Contact MID Pakistan Coil Center sales team in Karachi." };
export default function Contact() {
  return <>
    <PageHero kick="Contact" title={<>Let&apos;s talk <span className="sheen">steel.</span></>} text="Send us your size, grade and volume and our sales team will come back with a quote." />
    <section id="quote" className="wrap py-section grid gap-10 lg:grid-cols-12 scroll-mt-24">
      <div className="lg:col-span-4 flex flex-col gap-6">
        <a href={`mailto:${contact.sales}`} className="panel p-7 flex gap-4 hover:border-white/30 transition"><Mail className="text-ember shrink-0" /><div><div className="kick">Sales</div><div className="mt-1">{contact.sales}</div></div></a>
        <a href={`mailto:${contact.hr}`} className="panel p-7 flex gap-4 hover:border-white/30 transition"><Mail className="text-ember shrink-0" /><div><div className="kick">Careers</div><div className="mt-1">{contact.hr}</div></div></a>
        {[contact.office, contact.factory].map((a) => <div key={a.label} className="panel p-7 flex gap-4"><MapPin className="text-ember shrink-0" /><div><div className="kick">{a.label}</div>{a.lines.map((l) => <div key={l} className="mt-1">{l}</div>)}</div></div>)}
        <a href={contact.map} target="_blank" rel="noopener noreferrer" className="btn2 self-start">Open in Maps <ArrowUpRight size={16} /></a>
      </div>
      <div className="lg:col-span-8"><ContactForm /></div>
    </section>
  </>;
}
