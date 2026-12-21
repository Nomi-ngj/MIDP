"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { finishOnce } from "./motion";
import { lines } from "@/lib/data";
import { num } from "@/lib/i18n";
import { useI18n } from "./i18n";

const MAX = { thickness: 4.5, width: 2500, length: 4500 };
function Bar({ label, unit, range, max, d, fmt }: { label: string; unit: string; range: [number, number]; max: number; d: number; fmt: (n: number) => string }) {
  return <div className="lx flex flex-col gap-2" style={{ animationDelay: `${d}ms` }}>
    <div className="flex justify-between text-sm"><span className="text-muted">{label}</span><bdi className="font-mono text-fg">{fmt(range[0])} – {fmt(range[1])} {unit}</bdi></div>
    <div className="relative h-2 rounded-full bg-fg/5 overflow-hidden"><span className="absolute inset-y-0 rounded-full ltr:bg-gradient-to-r rtl:bg-gradient-to-l from-accent2/70 via-accent2 to-accent lx-bar" style={{ animationDelay: `${d + 120}ms`, insetInlineStart: `${(range[0] / max) * 100}%`, width: `${Math.max(((range[1] - range[0]) / max) * 100, 2)}%` }} /></div>
  </div>;
}

// Tabs for the four processing lines, with their published size ranges drawn as bars on one shared scale.
export function LineExplorer() {
  const { lang, t } = useI18n(), e = t.explorer, fmt = (n: number) => num(lang, n);
  const [i, setI] = useState(0); const l = lines[i], x = t.lines[l.id];
  const root = useRef<HTMLDivElement>(null), st = useRef<ScrollTrigger | null>(null), done = useRef(false);
  // Big screens: the section stays in place while scrolling steps through lines 1 to 4, the first time only.
  useEffect(() => {
    const sec = root.current?.closest<HTMLElement>("[data-lines]");
    if (!sec || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (done.current) return; // already played once: tabs only
      st.current = ScrollTrigger.create({ trigger: sec, start: "top top", end: "+=" + lines.length * 60 + "%", pin: true, refreshPriority: 1,
        onUpdate: (t) => setI(Math.min(lines.length - 1, Math.floor(t.progress * lines.length))),
        // After line 4 the first time, stop pinning so scrolling back up and down again doesn't replay it.
        onLeave: (t) => finishOnce(t, () => { done.current = true; st.current = null; setI(lines.length - 1); }) });
      ScrollTrigger.sort(); ScrollTrigger.refresh();
      return () => { st.current = null; };
    });
    return () => mm.revert();
  }, []);
  // A click shows that line; while pinned, it also scrolls to that line's place so scrolling carries on from there.
  const pick = (k: number) => { setI(k); const t = st.current; if (t) window.scrollTo({ top: t.start + ((k + 0.5) / lines.length) * (t.end - t.start), behavior: "smooth" }); };
  return <div ref={root} className="grid gap-6 lg:grid-cols-12">
    <div role="tablist" aria-label={e.label} className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
      {lines.map((y, k) => <button key={y.id} role="tab" aria-selected={k === i} onClick={() => pick(k)} className={`group shrink-0 text-start rounded-2xl border px-5 py-5 lg:py-3.5 transition ${k === i ? "border-accent bg-accent/10" : "border-line hover:border-fg/30"}`}>
        <span className="font-mono text-xs text-muted">0{k + 1}</span>
        <span className="block font-display text-xl mt-1 lg:mt-0 lg:inline lg:ms-3">{t.lines[y.id].name}</span>
        <span className="hidden lg:block text-sm text-muted mt-0.5 lg:ms-8">{t.lines[y.id].kind}</span>
      </button>)}
    </div>
    <div role="tabpanel" className="lg:col-span-8 panel p-8 md:p-10 lg:p-8"><div key={l.id} className="flex flex-col gap-8 lg:gap-6">
      <div className="flex flex-col gap-3"><span className="lx kick-e">{x.kind}</span><h3 className="lx d2 !text-4xl md:!text-5xl lg:!text-4xl" style={{ animationDelay: "70ms" }}>{x.name}</h3><p className="lx lead !text-lg" style={{ animationDelay: "140ms" }}>{x.summary}</p></div>
      <div className="flex flex-col gap-5">
        <Bar d={220} label={e.thickness} unit={t.ui.mm} fmt={fmt} range={l.thickness} max={MAX.thickness} />
        <Bar d={290} label={e.width} unit={t.ui.mm} fmt={fmt} range={l.width} max={MAX.width} />
        <Bar d={360} label={e.length} unit={t.ui.mm} fmt={fmt} range={l.length} max={MAX.length} />
      </div>
      <div className="flex flex-wrap gap-2">{x.uses.map((u, k) => <span key={u} style={{ animationDelay: `${440 + k * 60}ms` }} className="lx rounded-full border border-fg/15 px-4 py-1.5 text-sm text-fg">{u}</span>)}</div>
    </div></div>
    {/* Each new line's content rises in piece by piece, and its size bars grow from the start side. */}
    <style>{`.lx{animation:lx-in .7s cubic-bezier(.16,1,.3,1) both}.lx-bar{transform-origin:left;}[dir=rtl] .lx-bar{transform-origin:right;}.lx-bar{animation:lx-bar .9s cubic-bezier(.16,1,.3,1) both}@keyframes lx-in{from{opacity:0;transform:translateY(18px);filter:blur(6px)}}@keyframes lx-bar{from{transform:scaleX(0)}}@media (prefers-reduced-motion:reduce){.lx,.lx-bar{animation:none}}`}</style>
  </div>;
}
