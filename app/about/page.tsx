import type { Metadata } from "next";
import { company, shareholders } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { Cta } from "@/components/cta";
export const metadata: Metadata = { title: "About", description: company.intro };
const facts = [["Legal name", company.legal], ["Incorporated", company.incorporated], ["Operations since", company.operating], ["Chief Executive", company.ceo], ["Plant site", company.siteArea], ["Location", company.park]];
export default function About() {
  return <>
    <PageHero kick="About MIDP" title={<>Building Pakistan&apos;s <span className="sheen">steel supply chain.</span></>} text={company.mission} />
    <section className="wrap py-section grid gap-16 lg:grid-cols-12">
      <div className="lg:col-span-7 flex flex-col gap-6"><p data-reveal className="lead !text-2xl text-steel-100">{company.intro}</p><p data-reveal className="lead">{company.intro2}</p></div>
      <dl className="lg:col-span-5 panel p-8 divide-y divide-white/10">{facts.map(([k, v]) => <div key={k} className="py-4 flex justify-between gap-6"><dt className="text-steel-400 text-sm">{k}</dt><dd className="text-right">{v}</dd></div>)}</dl>
    </section>
    <section className="bg-ink-2 border-y border-white/10 py-section"><div className="wrap flex flex-col gap-14"><SectionHead kick="Our shareholders" title="Global scale, local roots." />
      <div className="grid gap-6 md:grid-cols-2">{shareholders.map((s) => <article key={s.name} data-reveal className="panel p-10 flex flex-col gap-4"><span className="kick-e">{s.role} · {s.country}</span><h3 className="h3">{s.name}</h3><p className="text-steel-400">{s.body}</p></article>)}</div></div></section>
    <Cta />
  </>;
}
