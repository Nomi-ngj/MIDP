import Link from "next/link";
import { ArrowUpRight, ArrowDown, ShieldCheck } from "lucide-react";
import { company, stats, certifications, shareholders } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { href, num } from "@/lib/i18n";
import { langOf, pageMeta } from "@/lib/seo";
import { Coil } from "@/components/coil";
import { Rich } from "@/components/rich";
import { SectionHead } from "@/components/section-head";
import { LineExplorer } from "@/components/line-explorer";
import { SpecFinder } from "@/components/spec-finder";
import { Cta } from "@/components/cta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) { return pageMeta((await params).lang, "home"); }

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await langOf(params), t = getDict(lang), h = t.home;
  return <>
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-24">
      <div aria-hidden className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <span data-reveal className="kick-e flex items-center gap-3"><span className="h-px w-8 bg-accent" />{h.kicker} {company.operating}</span>
          <h1 data-reveal className="d1"><Rich parts={h.title} /></h1>
          <p data-reveal data-delay=".1" className="lead max-w-xl">{h.lead}</p>
          <div data-reveal data-delay=".2" className="flex flex-wrap gap-4"><Link href={href(lang, "/contact#quote")} className="btn">{t.ui.requestQuote} <ArrowUpRight size={18} className="rtl:-scale-x-100" /></Link><Link href="#lines" className="btn2">{h.exploreLines} <ArrowDown size={18} /></Link></div>
          <div data-reveal data-delay=".3" className="flex items-center gap-3 text-sm text-muted"><ShieldCheck size={18} className="text-accent" />{h.certified}</div>
        </div>
        <div className="lg:col-span-5 flex justify-center" data-parallax="-12"><Coil label={t.ui.coilAlt} /></div>
      </div>
    </section>

    {/* The marquee always runs left to right; each label keeps its own reading direction. */}
    <section dir="ltr" className="border-y border-line py-5 overflow-hidden"><div className="marquee flex w-max gap-12 font-display text-2xl text-muted">{[...t.industries, ...t.industries, ...t.industries, ...t.industries].map((x, i) => <span key={i} dir="auto" className="flex items-center gap-12">{x}<span className="h-2 w-2 rounded-full bg-accent" /></span>)}</div></section>

    <section className="wrap py-section grid gap-16 lg:grid-cols-12">
      <div className="lg:col-span-6"><SectionHead kick={h.whoKick} title={<Rich parts={h.whoTitle} className="text-muted" />} /></div>
      <div className="lg:col-span-6 flex flex-col gap-6"><p data-reveal className="lead">{t.company.intro}</p><p data-reveal className="text-muted">{t.company.intro2}</p><Link data-reveal href={href(lang, "/about")} className="self-start inline-flex items-center gap-2 border-b border-accent pb-1 font-semibold">{h.ourStory} <ArrowUpRight size={16} className="rtl:-scale-x-100" /></Link></div>
      <dl className="lg:col-span-12 grid grid-cols-2 lg:grid-cols-4 border-t border-line">{stats.map((s, i) => <div key={s.id} data-reveal data-delay={i * 0.08} className="py-10 pe-6 border-b lg:border-b-0 border-line lg:border-e last:border-e-0 lg:ps-6 first:ps-0">
        <dd className="font-display text-5xl md:text-6xl font-medium tracking-tight whitespace-nowrap"><span data-count={s.value}>{s.value > 2100 ? num(lang, s.value) : s.value}</span><span className="text-accent text-3xl md:text-4xl">{s.suffix}</span></dd><dt className="mt-3 text-sm text-muted">{t.stats[s.id]}</dt></div>)}</dl>
    </section>

    <section id="lines" data-lines className="bg-surface border-y border-line py-section lg:py-0 lg:pt-24 lg:pb-8 lg:h-screen lg:flex lg:items-center"><div className="wrap w-full flex flex-col gap-14 lg:gap-8">
      <SectionHead kick={h.linesKick} title={h.linesTitle} text={h.linesText} />
      <LineExplorer />
    </div></section>

    <section className="wrap py-section flex flex-col gap-14"><SectionHead kick={h.finderKick} title={h.finderTitle} /><SpecFinder /></section>

    <section data-process className="bg-surface border-y border-line py-section overflow-hidden lg:min-h-screen lg:flex lg:items-center"><div className="wrap w-full flex flex-col gap-16">
      <div className="flex items-end justify-between gap-6"><SectionHead kick={h.processKick} title={h.processTitle} /><span aria-hidden dir="ltr" className="hidden lg:block font-mono text-5xl text-muted/70 tabular-nums"><span data-process-num className="text-fg">01</span> / 0{t.process.length}</span></div>
      <ol className="relative grid gap-10 lg:grid-cols-5 ps-16 lg:ps-0">
        <span aria-hidden className="absolute start-6 top-6 bottom-6 w-px lg:start-0 lg:end-0 lg:bottom-auto lg:w-auto lg:h-px bg-fg/10"><span data-process-bar className="block h-full w-full origin-top lg:ltr:origin-left lg:rtl:origin-right scale-y-0 lg:scale-y-100 lg:scale-x-0 bg-gradient-to-b lg:ltr:bg-gradient-to-r lg:rtl:bg-gradient-to-l from-accent via-accent2 to-fg/40" /></span>
        {t.process.map((p, i) => <li key={p.step} data-process-step className="group relative flex flex-col gap-4 opacity-40 transition-opacity duration-500 [&.is-on]:opacity-100"><span className="absolute -start-16 lg:static z-10 grid h-12 w-12 place-items-center rounded-full border border-fg/15 bg-bg font-mono text-sm transition-all duration-500 group-[.is-on]:border-accent group-[.is-on]:bg-accent group-[.is-on]:text-on-accent group-[.is-on]:shadow-[0_0_30px_rgb(var(--accent)/0.6)]">0{i + 1}</span><h3 className="h3">{p.step}</h3><p className="text-muted">{p.body}</p></li>)}
      </ol>
    </div></section>

    <section className="wrap py-section flex flex-col gap-14">
      <SectionHead kick={h.backedKick} title={h.backedTitle} />
      <div className="grid gap-6 md:grid-cols-2">{shareholders.map((s, i) => { const x = t.shareholders[s.id]; return <article key={s.id} data-reveal data-delay={i * 0.1} className="panel p-10 flex flex-col gap-6 hover:border-fg/30 transition">
        <div className="flex justify-between items-start"><span className="font-display text-6xl font-semibold text-fg/10">{s.short}</span><span className="kick">{x.country}</span></div>
        <div><span className="kick-e">{x.role}</span><h3 className="h3 mt-2"><bdi>{s.name}</bdi></h3></div><p className="text-muted">{x.body}</p>
        <div className="flex gap-10 pt-6 border-t border-line mt-auto">{x.facts.map((f) => <div key={f.k}><div className="font-display text-3xl"><bdi>{f.v}</bdi></div><div className="text-sm text-muted">{f.k}</div></div>)}</div>
      </article>; })}</div>
    </section>

    <section className="bg-surface border-y border-line py-section"><div className="wrap grid gap-14 lg:grid-cols-12 items-start">
      <div className="lg:col-span-5 lg:sticky lg:top-32"><SectionHead kick={h.qualityKick} title={h.qualityTitle} text={h.qualityText} /><Link href={href(lang, "/quality")} className="btn2 mt-8">{h.qualityLink}</Link></div>
      <div className="lg:col-span-7 flex flex-col gap-4">{certifications.map((c, i) => <div key={c.id} data-reveal data-delay={i * 0.08} className="panel p-8 flex gap-6 items-start"><ShieldCheck className="text-accent shrink-0 mt-1" size={28} /><div><div className="font-mono text-sm text-accent"><bdi>{c.code}</bdi></div><h3 className="h3 mt-1">{t.certifications[c.id].title}</h3><p className="text-muted mt-2">{t.certifications[c.id].body}</p></div></div>)}</div>
    </div></section>

    <Cta />
  </>;
}
