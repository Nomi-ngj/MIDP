import { company, shareholders } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { num } from "@/lib/i18n";
import { langOf, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { Rich } from "@/components/rich";
import { Cta } from "@/components/cta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) { return pageMeta((await params).lang, "about"); }

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await langOf(params), t = getDict(lang), a = t.about, f = a.facts;
  const facts: [string, string][] = [[f.legal, company.legal], [f.incorporated, t.company.incorporated], [f.operating, String(company.operating)], [f.ceo, t.company.ceo], [f.site, `${num(lang, company.siteArea)} m²`], [f.location, t.company.park]];
  return <>
    <PageHero kick={a.kick} title={<Rich parts={a.title} />} text={t.company.mission} />
    <section className="wrap py-section grid gap-16 lg:grid-cols-12">
      <div className="lg:col-span-7 flex flex-col gap-6"><p data-reveal className="lead !text-2xl text-fg">{t.company.intro}</p><p data-reveal className="lead">{t.company.intro2}</p></div>
      <dl className="lg:col-span-5 panel p-8 divide-y divide-line">{facts.map(([k, v]) => <div key={k} className="py-4 flex justify-between gap-6"><dt className="text-muted text-sm">{k}</dt><dd className="text-end"><bdi>{v}</bdi></dd></div>)}</dl>
    </section>
    <section className="bg-surface border-y border-line py-section"><div className="wrap flex flex-col gap-14"><SectionHead kick={a.shKick} title={a.shTitle} />
      <div className="grid gap-6 md:grid-cols-2">{shareholders.map((s) => { const x = t.shareholders[s.id]; return <article key={s.id} data-reveal className="panel p-10 flex flex-col gap-4"><span className="kick-e">{x.role} · {x.country}</span><h3 className="h3"><bdi>{s.name}</bdi></h3><p className="text-muted">{x.body}</p></article>; })}</div></div></section>
    <Cta />
  </>;
}
