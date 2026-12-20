export function SectionHead({ kick, title, text, center }: { kick: string; title: React.ReactNode; text?: string; center?: boolean }) {
  return <div className={`flex flex-col gap-5 ${center ? "items-center text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>
    <span data-reveal className="kick-e flex items-center gap-3"><span className="h-px w-8 bg-accent" />{kick}</span>
    <h2 data-reveal className="d2">{title}</h2>
    {text && <p data-reveal className="lead">{text}</p>}
  </div>;
}
