import { ShieldCheck, Leaf, Cog, Users } from "lucide-react";
import { certifications } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { langOf, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { Rich } from "@/components/rich";
import { Cta } from "@/components/cta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) { return pageMeta((await params).lang, "quality"); }
const icons = [Cog, Users, ShieldCheck, Leaf]; // one per pillar, in dictionary order

export default async function Quality({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await langOf(params), t = getDict(lang), q = t.quality;
  return <>
    <PageHero kick={q.kick} title={<Rich parts={q.title} />} text={q.text} />
    <section className="wrap py-section grid gap-6 md:grid-cols-3">{certifications.map((c, i) => <article key={c.id} data-reveal data-delay={i * 0.08} className="panel p-10 flex flex-col gap-5 aspect-[4/5] justify-between"><ShieldCheck size={44} className="text-accent" /><div><div className="font-display text-3xl"><bdi>{c.code}</bdi></div><h2 className="text-lg mt-2">{t.certifications[c.id].title}</h2><p className="text-muted mt-3">{t.certifications[c.id].body}</p></div></article>)}</section>
    <section className="bg-surface border-y border-line py-section"><div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{q.pillars.map(({ t: title, b }, i) => { const I = icons[i] ?? ShieldCheck; return <div key={title} data-reveal data-delay={i * 0.06} className="flex flex-col gap-4"><I className="text-accent" size={28} /><h3 className="h3 !text-2xl">{title}</h3><p className="text-muted">{b}</p></div>; })}</div></section>
    <Cta />
  </>;
}
