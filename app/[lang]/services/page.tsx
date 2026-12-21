import { lines } from "@/lib/data";
import { getDict } from "@/lib/dictionaries";
import { num } from "@/lib/i18n";
import { langOf, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { SpecFinder } from "@/components/spec-finder";
import { Cta } from "@/components/cta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) { return pageMeta((await params).lang, "services"); }

export default async function Services({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await langOf(params), t = getDict(lang), s = t.services, c = s.cols;
  return <>
    <PageHero kick={s.kick} title={s.title} text={s.text} />
    <section className="wrap py-section overflow-x-auto"><table className="w-full min-w-[720px] text-start">
      <thead><tr className="border-b border-fg/15 kick">{[c.line, c.type, c.thickness, c.width, c.length].map((h) => <th key={h} className="py-4 pe-6 font-normal text-start">{h}</th>)}</tr></thead>
      <tbody>{lines.map((l) => <tr key={l.id} data-reveal className="border-b border-line hover:bg-fg/[0.03] transition"><td className="py-6 pe-6 font-display text-2xl">{t.lines[l.id].name}</td><td className="pe-6 text-muted">{t.lines[l.id].kind}</td>{[l.thickness, l.width, l.length].map((r, i) => <td key={i} className="pe-6 font-mono"><bdi>{num(lang, r[0])} – {num(lang, r[1])} {t.ui.mm}</bdi></td>)}</tr>)}</tbody>
    </table></section>
    <section className="wrap pb-section grid gap-6 md:grid-cols-2">{lines.map((l, i) => { const x = t.lines[l.id]; return <article key={l.id} data-reveal data-delay={i * 0.06} className="panel p-10 flex flex-col gap-4"><span className="font-mono text-sm text-accent">0{i + 1} · {x.kind}</span><h2 className="h3">{x.name}</h2><p className="text-muted">{x.summary}</p><div className="flex flex-wrap gap-2 pt-2">{x.uses.map((u) => <span key={u} className="rounded-full border border-fg/15 px-3 py-1 text-sm">{u}</span>)}</div></article>; })}</section>
    <section className="bg-surface border-y border-line py-section"><div className="wrap flex flex-col gap-14"><SectionHead kick={s.finderKick} title={s.finderTitle} /><SpecFinder /></div></section>
    <Cta />
  </>;
}
