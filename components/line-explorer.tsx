"use client";
import { useState } from "react";
import { lines } from "@/lib/content";

const MAX = { thickness: 4.5, width: 2500, length: 4500 };
function Bar({ label, unit, range, max }: { label: string; unit: string; range: [number, number]; max: number }) {
  return <div className="flex flex-col gap-2">
    <div className="flex justify-between text-sm"><span className="text-steel-400">{label}</span><span className="font-mono text-white">{range[0]} – {range[1].toLocaleString()} {unit}</span></div>
    <div className="relative h-2 rounded-full bg-white/5 overflow-hidden"><span className="absolute inset-y-0 rounded-full bg-gradient-to-r from-steel-300 via-white to-ember transition-all duration-700 ease-out" style={{ left: `${(range[0] / max) * 100}%`, width: `${Math.max(((range[1] - range[0]) / max) * 100, 2)}%` }} /></div>
  </div>;
}

// Tabs for the four processing lines, with their published size ranges drawn as bars on one shared scale.
export function LineExplorer() {
  const [i, setI] = useState(0); const l = lines[i];
  return <div className="grid gap-6 lg:grid-cols-12">
    <div role="tablist" aria-label="Processing lines" className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
      {lines.map((x, k) => <button key={x.id} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`group shrink-0 text-left rounded-2xl border px-5 py-5 transition ${k === i ? "border-ember bg-ember/10" : "border-white/10 hover:border-white/30"}`}>
        <span className="font-mono text-xs text-steel-400">0{k + 1}</span>
        <span className="block font-display text-xl mt-1">{x.name}</span>
        <span className="hidden lg:block text-sm text-steel-400 mt-1">{x.kind}</span>
      </button>)}
    </div>
    <div role="tabpanel" key={l.id} className="lg:col-span-8 panel p-8 md:p-10 flex flex-col gap-8 animate-[fade_.5s_ease]">
      <div className="flex flex-col gap-3"><span className="kick-e">{l.kind}</span><h3 className="d2 !text-4xl md:!text-5xl">{l.name}</h3><p className="lead !text-lg">{l.summary}</p></div>
      <div className="flex flex-col gap-5">
        <Bar label="Thickness" unit="mm" range={l.thickness} max={MAX.thickness} />
        <Bar label="Width" unit="mm" range={l.width} max={MAX.width} />
        <Bar label="Length" unit="mm" range={l.length} max={MAX.length} />
      </div>
      <div className="flex flex-wrap gap-2">{l.uses.map((u) => <span key={u} className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-steel-200">{u}</span>)}</div>
    </div>
    <style>{`@keyframes fade{from{opacity:0;transform:translateY(10px)}}`}</style>
  </div>;
}
