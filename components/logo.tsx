export function Logo({ className = "" }: { className?: string }) {
  return <span className={`flex items-center gap-3 ${className}`}>
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden>
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "rgb(var(--metal-mid))" }} /><stop offset=".5" style={{ stopColor: "rgb(var(--metal-lo))" }} /><stop offset="1" style={{ stopColor: "rgb(var(--metal-mid))" }} /></linearGradient></defs>
      <circle cx="18" cy="18" r="16" fill="none" stroke="url(#lg)" strokeWidth="3" />
      <circle cx="18" cy="18" r="10.5" fill="none" stroke="url(#lg)" strokeWidth="3" />
      <circle cx="18" cy="18" r="4" className="fill-accent" />
    </svg>
    <span className="leading-none"><span className="block font-display text-xl font-semibold tracking-tight">MIDP</span><span className="block font-mono text-[9px] tracking-[0.2em] text-muted uppercase mt-1">Coil Center</span></span>
  </span>;
}
