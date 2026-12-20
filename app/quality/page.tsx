import type { Metadata } from "next";
import { ShieldCheck, Leaf, Cog, Users } from "lucide-react";
import { certifications } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { Cta } from "@/components/cta";
export const metadata: Metadata = { title: "Quality & Certifications", description: "IATF 16949:2016, ISO 9001:2015 and ISO 14001:2015 certified steel coil processing." };
const pillars = [
  { icon: Cog, t: "Modern technology", b: "Precision slitting, levelling and shearing equipment for flat, accurate material." },
  { icon: Users, t: "Trained technicians", b: "Professionally trained teams following Japanese process discipline." },
  { icon: ShieldCheck, t: "Traceability", b: "Every coil tagged and traced from receipt to dispatch." },
  { icon: Leaf, t: "Responsible", b: "Safe, environmentally responsible and durable products." },
];
export default function Quality() {
  return <>
    <PageHero kick="Quality" title={<>Certified to the <span className="sheen">highest standards.</span></>} text="Quality is not a department at MIDP. It is how every coil is received, processed, inspected and delivered." />
    <section className="wrap py-section grid gap-6 md:grid-cols-3">{certifications.map((c, i) => <article key={c.code} data-reveal data-delay={i * 0.08} className="panel p-10 flex flex-col gap-5 aspect-[4/5] justify-between"><ShieldCheck size={44} className="text-ember" /><div><div className="font-display text-3xl">{c.code}</div><h2 className="text-lg mt-2">{c.title}</h2><p className="text-steel-400 mt-3">{c.body}</p></div></article>)}</section>
    <section className="bg-ink-2 border-y border-white/10 py-section"><div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{pillars.map(({ icon: I, t, b }, i) => <div key={t} data-reveal data-delay={i * 0.06} className="flex flex-col gap-4"><I className="text-ember" size={28} /><h3 className="h3 !text-2xl">{t}</h3><p className="text-steel-400">{b}</p></div>)}</div></section>
    <Cta />
  </>;
}
