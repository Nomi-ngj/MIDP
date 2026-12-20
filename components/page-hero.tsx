export function PageHero({ kick, title, text }: { kick: string; title: React.ReactNode; text?: string }) {
  return <section className="relative pt-40 pb-20 overflow-hidden border-b border-line">
    <div aria-hidden className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
    <div aria-hidden className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[120px]" />
    <div className="wrap relative flex flex-col gap-6">
      <span data-reveal className="kick-e flex items-center gap-3"><span className="h-px w-8 bg-accent" />{kick}</span>
      <h1 data-reveal className="d1 max-w-5xl">{title}</h1>
      {text && <p data-reveal data-delay=".1" className="lead max-w-2xl">{text}</p>}
    </div>
  </section>;
}
