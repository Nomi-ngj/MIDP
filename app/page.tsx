import Link from "next/link";
import { ArrowUpRight, ArrowDown, ShieldCheck } from "lucide-react";
import { company, stats, lines, certifications, process, industries, shareholders } from "@/lib/content";
import { Coil } from "@/components/coil";
import { SectionHead } from "@/components/section-head";
import { LineExplorer } from "@/components/line-explorer";
import { SpecFinder } from "@/components/spec-finder";
import { Cta } from "@/components/cta";

export default function Home() {
  return <>
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-24">
      <div aria-hidden className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <span data-reveal className="kick-e flex items-center gap-3"><span className="h-px w-8 bg-ember" />Est. Karachi · Since {company.operating}</span>
          <h1 data-reveal className="d1">Pakistan&apos;s <span className="sheen">first professional</span> coil center.</h1>
          <p data-reveal data-delay=".1" className="lead max-w-xl">Slitting, levelling and precision shearing of steel coil, delivered just-in-time to the manufacturers building Pakistan.</p>
          <div data-reveal data-delay=".2" className="flex flex-wrap gap-4"><Link href="/contact#quote" className="btn">Request a quote <ArrowUpRight size={18} /></Link><Link href="#lines" className="btn2">Explore our lines <ArrowDown size={18} /></Link></div>
          <div data-reveal data-delay=".3" className="flex items-center gap-3 text-sm text-steel-400"><ShieldCheck size={18} className="text-ember" />IATF 16949 · ISO 9001 · ISO 14001 certified</div>
        </div>
        <div className="lg:col-span-5 flex justify-center" data-parallax="-12"><Coil /></div>
      </div>
    </section>

    <section className="border-y border-white/10 py-5 overflow-hidden"><div className="marquee flex w-max gap-12 font-display text-2xl text-steel-400">{[...industries, ...industries, ...industries, ...industries].map((x, i) => <span key={i} className="flex items-center gap-12">{x}<span className="h-2 w-2 rounded-full bg-ember" /></span>)}</div></section>

    <section className="wrap py-section grid gap-16 lg:grid-cols-12">
      <div className="lg:col-span-6"><SectionHead kick="Who we are" title={<>Japanese precision. <span className="text-steel-400">Pakistani industry.</span></>} /></div>
      <div className="lg:col-span-6 flex flex-col gap-6"><p data-reveal className="lead">{company.intro}</p><p data-reveal className="text-steel-400">{company.intro2}</p><Link data-reveal href="/about" className="self-start inline-flex items-center gap-2 border-b border-ember pb-1 font-semibold">Our story <ArrowUpRight size={16} /></Link></div>
      <dl className="lg:col-span-12 grid grid-cols-2 lg:grid-cols-4 border-t border-white/10">{stats.map((s, i) => <div key={s.label} data-reveal data-delay={i * 0.08} className="py-10 pr-6 border-b lg:border-b-0 border-white/10 lg:border-r last:border-r-0 lg:pl-6 first:pl-0">
        <dd className="font-display text-5xl md:text-6xl font-medium tracking-tight whitespace-nowrap"><span data-count={s.value}>{s.value > 2100 ? s.value.toLocaleString("en-US") : s.value}</span><span className="text-ember text-3xl md:text-4xl">{s.suffix}</span></dd><dt className="mt-3 text-sm text-steel-400">{s.label}</dt></div>)}</dl>
    </section>

    <section id="lines" data-lines className="bg-ink-2 border-y border-white/10 py-section lg:py-0 lg:pt-24 lg:pb-8 lg:h-screen lg:flex lg:items-center"><div className="wrap w-full flex flex-col gap-14 lg:gap-8">
      <SectionHead kick="Processing lines" title="Four lines. Every cut, to spec." text="From thin 0.3 mm sheet to 4.5 mm heavy gauge, our lines turn master coils into the exact strips, sheets and blanks your production needs." />
      <LineExplorer />
    </div></section>

    <section className="wrap py-section flex flex-col gap-14"><SectionHead kick="Interactive" title="Find the right line in seconds." /><SpecFinder /></section>

    <section data-process className="bg-ink-2 border-y border-white/10 py-section overflow-hidden lg:min-h-screen lg:flex lg:items-center"><div className="wrap w-full flex flex-col gap-16">
      <div className="flex items-end justify-between gap-6"><SectionHead kick="How it works" title="From master coil to your line." /><span aria-hidden className="hidden lg:block font-mono text-5xl text-steel-500 tabular-nums"><span data-process-num className="text-white">01</span> / 0{process.length}</span></div>
      <ol className="relative grid gap-10 lg:grid-cols-5 pl-16 lg:pl-0">
        <span aria-hidden className="absolute left-6 top-6 bottom-6 w-px lg:left-0 lg:right-0 lg:bottom-auto lg:w-auto lg:h-px bg-white/10"><span data-process-bar className="block h-full w-full origin-top lg:origin-left scale-y-0 lg:scale-y-100 lg:scale-x-0 bg-gradient-to-b lg:bg-gradient-to-r from-ember via-ember-soft to-white" /></span>
        {process.map((p, i) => <li key={p.step} data-process-step className="group relative flex flex-col gap-4 opacity-40 transition-opacity duration-500 [&.is-on]:opacity-100"><span className="absolute -left-16 lg:static z-10 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-ink font-mono text-sm transition-all duration-500 group-[.is-on]:border-ember group-[.is-on]:bg-ember group-[.is-on]:text-white group-[.is-on]:shadow-[0_0_30px_rgba(228,87,46,.6)]">0{i + 1}</span><h3 className="h3">{p.step}</h3><p className="text-steel-400">{p.body}</p></li>)}
      </ol>
    </div></section>

    <section className="wrap py-section flex flex-col gap-14">
      <SectionHead kick="Backed by" title="Two industrial leaders behind every coil." />
      <div className="grid gap-6 md:grid-cols-2">{shareholders.map((s, i) => <article key={s.name} data-reveal data-delay={i * 0.1} className="panel p-10 flex flex-col gap-6 hover:border-white/25 transition">
        <div className="flex justify-between items-start"><span className="font-display text-6xl font-semibold text-white/10">{s.short}</span><span className="kick">{s.country}</span></div>
        <div><span className="kick-e">{s.role}</span><h3 className="h3 mt-2">{s.name}</h3></div><p className="text-steel-400">{s.body}</p>
        <div className="flex gap-10 pt-6 border-t border-white/10 mt-auto">{s.facts.map((f) => <div key={f.k}><div className="font-display text-3xl">{f.v}</div><div className="text-sm text-steel-400">{f.k}</div></div>)}</div>
      </article>)}</div>
    </section>

    <section className="bg-ink-2 border-y border-white/10 py-section"><div className="wrap grid gap-14 lg:grid-cols-12 items-start">
      <div className="lg:col-span-5 lg:sticky lg:top-32"><SectionHead kick="Certified quality" title="Built to automotive standards." text="Our quality, environmental and automotive systems are independently certified, so you can put our steel straight into demanding supply chains." /><Link href="/quality" className="btn2 mt-8">Quality & certifications</Link></div>
      <div className="lg:col-span-7 flex flex-col gap-4">{certifications.map((c, i) => <div key={c.code} data-reveal data-delay={i * 0.08} className="panel p-8 flex gap-6 items-start"><ShieldCheck className="text-ember shrink-0 mt-1" size={28} /><div><div className="font-mono text-sm text-ember">{c.code}</div><h3 className="h3 mt-1">{c.title}</h3><p className="text-steel-400 mt-2">{c.body}</p></div></div>)}</div>
    </div></section>

    <Cta />
  </>;
}
