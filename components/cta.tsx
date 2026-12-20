import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Cta() {
  return <section className="wrap py-section">
    <div className="relative overflow-hidden rounded-[2rem] brushed border border-white/10 px-8 py-16 md:px-16 md:py-24">
      <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-ember/30 blur-[100px]" />
      <div className="relative grid gap-10 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8 flex flex-col gap-5"><span className="kick-e">Let&apos;s build together</span><h2 data-reveal className="d2">Steel, cut to your exact spec. <span className="text-steel-400">Delivered on time.</span></h2></div>
        <div className="lg:col-span-4 flex flex-wrap gap-4 lg:justify-end"><Link href="/contact#quote" className="btn">Request a quote <ArrowUpRight size={18} /></Link><Link href="/services" className="btn2">See capabilities</Link></div>
      </div>
    </div>
  </section>;
}
