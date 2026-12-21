// The hero visual: a steel coil, slowly turning, with a strip unrolling from it.
// Layers: drop shadow, accent glow, the coil face (SVG), a brushed-metal reflection that sweeps around the rings,
// and the centre hole. All colors come from design tokens (metal-*, accent, bg, shadow, sheen, glow), so it follows the theme.
const v = (t: string, a = 1) => ({ stopColor: `rgb(var(--${t}))`, stopOpacity: a });
const ring = "radial-gradient(circle, transparent 22.6%, #000 23.2%, #000 97.6%, transparent 98.2%)"; // limits a layer to the rings
export function Coil() {
  const rings = Array.from({ length: 24 }, (_, i) => 62 + i * 8);
  return <div className="relative aspect-square w-full max-w-[640px]">
    <div aria-hidden className="absolute inset-[12%] rounded-full bg-accent blur-[90px]" style={{ opacity: "var(--glow)" }} />
    <div aria-hidden className="absolute left-[8%] right-[8%] bottom-[2%] h-[12%] rounded-[50%] blur-2xl" style={{ background: "rgb(var(--shadow) / 0.28)" }} />
    <div className="relative w-full h-full">
      <svg viewBox="0 0 520 520" className="absolute inset-0 w-full h-full" aria-label="Illustration of a steel coil">
        <defs>
          <radialGradient id="face" cx="50%" cy="50%" r="50%"><stop offset="0.22" style={v("metal-lo")} /><stop offset="0.3" style={v("metal-mid")} /><stop offset="0.55" style={v("metal-hi")} /><stop offset="0.8" style={v("metal-mid")} /><stop offset="0.95" style={v("metal-lo")} /><stop offset="1" style={v("metal-mid")} /></radialGradient>
          <linearGradient id="strip" x1="0" x2="1"><stop offset="0" style={v("metal-mid")} /><stop offset=".5" style={v("metal-hi")} /><stop offset="1" style={v("metal-lo", 0)} /></linearGradient>
          <linearGradient id="hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={v("metal-hi", 0.6)} /><stop offset=".5" style={v("metal-hi", 0)} /><stop offset="1" style={v("metal-lo", 0.35)} /></linearGradient>
        </defs>
        <path d="M260 452 L520 452 L520 470 L260 470 Z" fill="url(#strip)"><animate attributeName="opacity" values=".7;1;.7" dur="5s" repeatCount="indefinite" /></path>
        <circle cx="260" cy="260" r="255" fill="url(#face)" />
        {rings.map((r, i) => <circle key={r} cx="260" cy="260" r={r} fill="none" className={i % 2 ? "stroke-metal-lo" : "stroke-metal-hi"} strokeOpacity={i % 2 ? 0.28 : 0.5} strokeWidth={i % 2 ? 0.8 : 0.6} />)}
        <circle cx="260" cy="260" r="255" fill="url(#hl)" />
        <circle cx="260" cy="260" r="254" fill="none" className="stroke-metal-lo" strokeOpacity=".55" strokeWidth="2" />
      </svg>
      {/* brushed-metal reflection: bright and dark bands sweep around the rings */}
      <div aria-hidden className="coil-sheen absolute inset-0 rounded-full mix-blend-overlay" style={{ opacity: "var(--sheen)", WebkitMaskImage: ring, maskImage: ring,
        background: "conic-gradient(from 20deg, transparent 0deg, rgb(var(--metal-hi)) 35deg, transparent 75deg, rgb(var(--metal-lo)) 130deg, transparent 170deg, rgb(var(--metal-hi)) 215deg, transparent 255deg, rgb(var(--metal-lo)) 310deg, transparent 360deg)" }} />
      <svg viewBox="0 0 520 520" className="coil-spin absolute inset-0 w-full h-full" aria-hidden><path d="M260 5 A255 255 0 0 1 515 260" fill="none" className="stroke-accent" strokeWidth="2.5" strokeLinecap="round" /></svg>
      <svg viewBox="0 0 520 520" className="absolute inset-0 w-full h-full" aria-hidden>
        <defs><radialGradient id="hole"><stop offset="0.75" style={v("bg")} /><stop offset="1" style={v("shadow", 0.18)} /></radialGradient></defs>
        <circle cx="260" cy="260" r="58" fill="url(#hole)" className="stroke-metal-lo" strokeWidth="2.5" />
        <circle cx="260" cy="260" r="10" className="fill-accent" />
      </svg>
    </div>
    <style>{`.coil-spin,.coil-sheen{animation:coil-spin 40s linear infinite}.coil-sheen{animation-duration:24s}@keyframes coil-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.coil-spin,.coil-sheen{animation:none}}`}</style>
  </div>;
}
