"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, X, ArrowUpRight } from "lucide-react";
import { lines } from "@/lib/content";

function Slider({ label, v, set, min, max, step, unit }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; unit: string }) {
  return    <label className="flex flex-col gap-3"><span className="flex justify-between text-sm"><span className="text-steel-300">{label}</span><span className="font-mono text-white">{v} {unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="accent-[#E4572E] w-full" />
      <input type="number" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} aria-label={`${label} in ${unit}`} className="field !py-2 font-mono text-sm" /></label>;
}

// Enter a sheet size; see which lines can process it.
export function SpecFinder() {
  const [t, setT] = useState(1.0), [w, setW] = useState(600), [len, setLen] = useState(1200);
  const res = useMemo(() => lines.map((l) => {
    const ok = { t: t >= l.thickness[0] && t <= l.thickness[1], w: w >= l.width[0] && w <= l.width[1], l: len >= l.length[0] && len <= l.length[1] };
    return { l, ok, all: ok.t && ok.w && ok.l };
  }), [t, w, len]);
  const fits = res.filter((r) => r.all);
  return <div className="grid gap-6 lg:grid-cols-12">
    <div className="lg:col-span-5 panel p-8 flex flex-col gap-7">
      <div><span className="kick-e">Spec finder</span><h3 className="h3 mt-2">Which line fits your part?</h3><p className="text-steel-400 mt-2 text-sm">Move the sliders to your material size.</p></div>
      <Slider label="Thickness" v={t} set={setT} min={0.3} max={4.5} step={0.1} unit="mm" />
      <Slider label="Width" v={w} set={setW} min={10} max={2500} step={10} unit="mm" />
      <Slider label="Length" v={len} set={setLen} min={100} max={4500} step={50} unit="mm" />
    </div>
    <div className="lg:col-span-7 flex flex-col gap-4">
      <div aria-live="polite" className={`rounded-2xl px-6 py-5 border ${fits.length ? "border-emerald-400/30 bg-emerald-400/10" : "border-ember/40 bg-ember/10"}`}>
        {fits.length ? <p className="text-lg"><span className="font-semibold">{fits.length} line{fits.length > 1 ? "s" : ""} can process this:</span> {fits.map((f) => f.l.name).join(", ")}.</p>
          : <p className="text-lg">No single line matches this size. <Link href="/contact#quote" className="underline decoration-ember underline-offset-4">Ask our engineers</Link> about a multi-step route.</p>}
      </div>
      {res.map(({ l, ok, all }) => <div key={l.id} className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${all ? "border-white/30 bg-white/[0.04]" : "border-white/10 opacity-60"}`}>
        <div className="flex items-center gap-3">{all ? <Check className="text-emerald-400" /> : <X className="text-steel-500" />}<span className="font-display text-xl">{l.name}</span></div>
        <div className="flex gap-2 font-mono text-xs">{([["T", ok.t], ["W", ok.w], ["L", ok.l]] as const).map(([k, v]) => <span key={k} className={`rounded-md px-2 py-1 ${v ? "bg-emerald-400/15 text-emerald-300" : "bg-white/5 text-steel-500"}`}>{k} {v ? "✓" : "–"}</span>)}</div>
      </div>)}
      <Link href={`/contact?t=${t}&w=${w}&l=${len}#quote`} className="btn self-start mt-2">Quote this size <ArrowUpRight size={18} /></Link>
    </div>
  </div>;
}
