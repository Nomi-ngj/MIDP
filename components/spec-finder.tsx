"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, X, ArrowUpRight } from "lucide-react";
import { lines } from "@/lib/data";
import { href } from "@/lib/i18n";
import { useI18n } from "./i18n";

function Slider({ label, v, set, min, max, step, unit, inUnit }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; unit: string; inUnit: string }) {
  return <label className="flex flex-col gap-3"><span className="flex justify-between text-sm"><span className="text-muted">{label}</span><bdi className="font-mono text-fg">{v} {unit}</bdi></span>
    <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="accent-[rgb(var(--accent))] w-full" />
    <input type="number" dir="ltr" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} aria-label={`${label} ${inUnit} ${unit}`} className="field !py-2 font-mono text-sm text-start" /></label>;
}

// Enter a sheet size; see which lines can process it.
export function SpecFinder() {
  const { lang, t } = useI18n(), f = t.finder, e = t.explorer, mm = t.ui.mm;
  const [th, setT] = useState(1.0), [w, setW] = useState(600), [len, setLen] = useState(1200);
  const res = useMemo(() => lines.map((l) => {
    const ok = { t: th >= l.thickness[0] && th <= l.thickness[1], w: w >= l.width[0] && w <= l.width[1], l: len >= l.length[0] && len <= l.length[1] };
    return { l, ok, all: ok.t && ok.w && ok.l };
  }), [th, w, len]);
  const fits = res.filter((r) => r.all), name = (id: (typeof lines)[number]["id"]) => t.lines[id].name;
  return <div className="grid gap-6 lg:grid-cols-12">
    <div className="lg:col-span-5 panel p-8 flex flex-col gap-7">
      <div><span className="kick-e">{f.kick}</span><h3 className="h3 mt-2">{f.title}</h3><p className="text-muted mt-2 text-sm">{f.hint}</p></div>
      <Slider label={e.thickness} v={th} set={setT} min={0.3} max={4.5} step={0.1} unit={mm} inUnit={f.inUnit} />
      <Slider label={e.width} v={w} set={setW} min={10} max={2500} step={10} unit={mm} inUnit={f.inUnit} />
      <Slider label={e.length} v={len} set={setLen} min={100} max={4500} step={50} unit={mm} inUnit={f.inUnit} />
    </div>
    <div className="lg:col-span-7 flex flex-col gap-4">
      <div aria-live="polite" className={`rounded-2xl px-6 py-5 border ${fits.length ? "border-success/30 bg-success/10" : "border-warning/40 bg-warning/10"}`}>
        {fits.length ? <p className="text-lg"><span className="font-semibold">{fits.length === 1 ? f.fitsOne : f.fitsMany.replace("{n}", String(fits.length))}</span> {fits.map((x) => name(x.l.id)).join(lang === "ja" ? "、" : lang === "ur" ? "، " : ", ")}</p>
          : <p className="text-lg">{f.none} <Link href={href(lang, "/contact#quote")} className="underline decoration-accent underline-offset-4">{f.ask}</Link> {f.noneAfter}</p>}
      </div>
      {res.map(({ l, ok, all }) => <div key={l.id} className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${all ? "border-fg/30 bg-fg/[0.03]" : "border-line opacity-60"}`}>
        <div className="flex items-center gap-3">{all ? <Check className="text-success" /> : <X className="text-muted/70" />}<span className="font-display text-xl">{name(l.id)}</span></div>
        <div className="flex gap-2 text-xs">{([[e.thickness, ok.t], [e.width, ok.w], [e.length, ok.l]] as const).map(([k, v]) => <span key={k} className={`rounded-md px-2 py-1 ${v ? "bg-success/15 text-success" : "bg-fg/5 text-muted/70"}`}>{k} {v ? "✓" : "–"}</span>)}</div>
      </div>)}
      <Link href={href(lang, `/contact?t=${th}&w=${w}&l=${len}#quote`)} className="btn self-start mt-2">{f.quote} <ArrowUpRight size={18} className="rtl:-scale-x-100" /></Link>
    </div>
  </div>;
}
