// The hero visual: a steel coil drawn in SVG, slowly turning, with a strip unrolling from it.
// All colors come from the design tokens (metal-*, accent, bg), so it follows the theme.
const v = (t: string, a = 1) => ({ stopColor: `rgb(var(--${t}))`, stopOpacity: a });
export function Coil({ label }: { label: string }) {
  const rings = Array.from({ length: 22 }, (_, i) => 60 + i * 9);
  return <div className="relative aspect-square w-full max-w-[640px]">
    <div className="absolute inset-[12%] rounded-full bg-accent/25 blur-[90px]" />
    <svg viewBox="0 0 520 520" className="relative w-full h-full" aria-label={label}>
      <defs>
        <radialGradient id="face" cx="50%" cy="50%" r="50%"><stop offset="0.2" style={v("bg")} /><stop offset="0.35" style={v("metal-lo")} /><stop offset="0.7" style={v("metal-mid")} /><stop offset="0.85" style={v("metal-lo")} /><stop offset="1" style={v("metal-hi")} /></radialGradient>
        <linearGradient id="strip" x1="0" x2="1"><stop offset="0" style={v("metal-mid")} /><stop offset=".5" style={v("metal-hi")} /><stop offset="1" style={v("metal-lo", 0)} /></linearGradient>
        <linearGradient id="hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={v("metal-hi", 0.55)} /><stop offset=".45" style={v("metal-hi", 0)} /></linearGradient>
      </defs>
      <path d="M260 450 L520 450 L520 470 L260 470 Z" fill="url(#strip)" opacity=".9"><animate attributeName="opacity" values=".6;1;.6" dur="5s" repeatCount="indefinite" /></path>
      <circle cx="260" cy="260" r="255" fill="url(#face)" />
      <g style={{ transformOrigin: "260px 260px", animation: "spin 40s linear infinite" }}>
        {rings.map((r, i) => <circle key={r} cx="260" cy="260" r={r} fill="none" className={i % 3 ? "stroke-bg" : "stroke-metal-hi"} strokeOpacity={i % 3 ? 0.35 : 0.3} strokeWidth={i % 3 ? 1 : 0.6} />)}
        <path d="M260 5 A255 255 0 0 1 515 260" fill="none" className="stroke-accent" strokeWidth="2" strokeOpacity=".8" />
      </g>
      <circle cx="260" cy="260" r="255" fill="url(#hl)" />
      <circle cx="260" cy="260" r="254" fill="none" className="stroke-metal-lo" strokeOpacity=".35" strokeWidth="1.5" />
      <circle cx="260" cy="260" r="58" className="fill-bg stroke-metal-lo" strokeWidth="2" />
      <circle cx="260" cy="260" r="10" className="fill-accent" />
    </svg>
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){g{animation:none!important}}`}</style>
  </div>;
}
