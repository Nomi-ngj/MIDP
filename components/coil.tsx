// The hero visual: a steel coil drawn in SVG, slowly turning, with a strip unrolling from it.
export function Coil() {
  const rings = Array.from({ length: 22 }, (_, i) => 60 + i * 9);
  return <div className="relative aspect-square w-full max-w-[640px]">
    <div className="absolute inset-[12%] rounded-full bg-ember/20 blur-[90px]" />
    <svg viewBox="0 0 520 520" className="relative w-full h-full" aria-label="Illustration of a steel coil">
      <defs>
        <radialGradient id="face" cx="50%" cy="50%" r="50%"><stop offset="0.2" stopColor="#0A0D12" /><stop offset="0.35" stopColor="#4A5566" /><stop offset="0.7" stopColor="#C9D1DB" /><stop offset="0.85" stopColor="#6B7889" /><stop offset="1" stopColor="#E6EAEF" /></radialGradient>
        <linearGradient id="strip" x1="0" x2="1"><stop offset="0" stopColor="#C9D1DB" /><stop offset=".5" stopColor="#F4F6F8" /><stop offset="1" stopColor="#6B7889" stopOpacity="0" /></linearGradient>
        <linearGradient id="hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M260 450 L520 450 L520 470 L260 470 Z" fill="url(#strip)" opacity=".9"><animate attributeName="opacity" values=".6;1;.6" dur="5s" repeatCount="indefinite" /></path>
      <circle cx="260" cy="260" r="255" fill="url(#face)" />
      <g style={{ transformOrigin: "260px 260px", animation: "spin 40s linear infinite" }}>
        {rings.map((r, i) => <circle key={r} cx="260" cy="260" r={r} fill="none" stroke={i % 3 ? "#0A0D12" : "#F4F6F8"} strokeOpacity={i % 3 ? 0.35 : 0.18} strokeWidth={i % 3 ? 1 : 0.6} />)}
        <path d="M260 5 A255 255 0 0 1 515 260" fill="none" stroke="#E4572E" strokeWidth="2" strokeOpacity=".7" />
      </g>
      <circle cx="260" cy="260" r="255" fill="url(#hl)" />
      <circle cx="260" cy="260" r="58" fill="#0A0D12" stroke="#4A5566" strokeWidth="2" />
      <circle cx="260" cy="260" r="10" fill="#E4572E" />
    </svg>
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){g{animation:none!important}}`}</style>
  </div>;
}
