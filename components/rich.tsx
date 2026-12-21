// Renders a headline stored as [before, highlight, after]; the highlight gets the given class (default: metal sheen).
// Each part is its own span, so languages without spaces (Japanese) can keep each part on one line (see globals.css).
export function Rich({ parts, className = "sheen" }: { parts: string[]; className?: string }) {
  const [a = "", b = "", c = ""] = parts;
  return <>{a && <span className="rp">{a}</span>}{b && <span className={`rp ${className}`}>{b}</span>}{c && <span className="rp">{c}</span>}</>;
}
