import type { Metadata } from "next";
import { lines } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { SpecFinder } from "@/components/spec-finder";
import { Cta } from "@/components/cta";
export const metadata: Metadata = { title: "Processing Lines", description: "Slitter line, leveler shear line, mini leveler and re-shear machine: steel coil processing from 0.3 to 4.5 mm in Karachi." };
export default function Services() {
  return <>
    <PageHero kick="Capabilities" title="Processing lines & specifications." text="Published ranges for each line (thickness × width × length, in millimetres). Need something outside these? Talk to our engineers." />
    <section className="wrap py-section overflow-x-auto"><table className="w-full min-w-[720px] text-left">
      <thead><tr className="border-b border-fg/15 kick">{["Line", "Type", "Thickness", "Width", "Length"].map((h) => <th key={h} className="py-4 pr-6 font-normal">{h}</th>)}</tr></thead>
      <tbody>{lines.map((l) => <tr key={l.id} data-reveal className="border-b border-line hover:bg-fg/[0.03] transition"><td className="py-6 pr-6 font-display text-2xl">{l.name}</td><td className="pr-6 text-muted">{l.kind}</td>{[l.thickness, l.width, l.length].map((r, i) => <td key={i} className="pr-6 font-mono">{r[0]} – {r[1].toLocaleString()} mm</td>)}</tr>)}</tbody>
    </table></section>
    <section className="wrap pb-section grid gap-6 md:grid-cols-2">{lines.map((l, i) => <article key={l.id} data-reveal data-delay={i * 0.06} className="panel p-10 flex flex-col gap-4"><span className="font-mono text-sm text-accent">0{i + 1} · {l.kind}</span><h2 className="h3">{l.name}</h2><p className="text-muted">{l.summary}</p><div className="flex flex-wrap gap-2 pt-2">{l.uses.map((u) => <span key={u} className="rounded-full border border-fg/15 px-3 py-1 text-sm">{u}</span>)}</div></article>)}</section>
    <section className="bg-surface border-y border-line py-section"><div className="wrap flex flex-col gap-14"><SectionHead kick="Spec finder" title="Check your size." /><SpecFinder /></div></section>
    <Cta />
  </>;
}
