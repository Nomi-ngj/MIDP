"use client";
import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { contact, lines } from "@/lib/content";

// Builds an email to the sales team. No server needed; the visitor's email app opens with everything filled in.
export function ContactForm() {
  const [f, setF] = useState({ name: "", company: "", email: "", phone: "", service: lines[0].name, spec: "", tonnage: "", message: "" });
  useEffect(() => { const q = new URLSearchParams(window.location.search); const t = q.get("t"), w = q.get("w"), l = q.get("l"); if (t && w && l) setF((x) => ({ ...x, spec: `${t} mm × ${w} mm × ${l} mm` })); }, []);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [`Name: ${f.name}`, `Company: ${f.company}`, `Email: ${f.email}`, `Phone: ${f.phone}`, `Service: ${f.service}`, `Size (T × W × L): ${f.spec}`, `Monthly volume: ${f.tonnage}`, "", f.message].join("\n");
    window.location.href = `mailto:${contact.sales}?subject=${encodeURIComponent(`Quote request – ${f.company || f.name}`)}&body=${encodeURIComponent(body)}`;
  };
  return <form onSubmit={submit} className="panel p-8 md:p-10 grid gap-5 md:grid-cols-2">
    <label className="flex flex-col gap-2 text-sm text-steel-300">Full name<input required className="field" value={f.name} onChange={set("name")} autoComplete="name" /></label>
    <label className="flex flex-col gap-2 text-sm text-steel-300">Company<input className="field" value={f.company} onChange={set("company")} autoComplete="organization" /></label>
    <label className="flex flex-col gap-2 text-sm text-steel-300">Email<input required type="email" className="field" value={f.email} onChange={set("email")} autoComplete="email" /></label>
    <label className="flex flex-col gap-2 text-sm text-steel-300">Phone<input type="tel" className="field" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
    <label className="flex flex-col gap-2 text-sm text-steel-300">Service<select className="field" value={f.service} onChange={set("service")}>{lines.map((l) => <option key={l.id} className="bg-ink">{l.name}</option>)}<option className="bg-ink">Not sure yet</option></select></label>
    <label className="flex flex-col gap-2 text-sm text-steel-300">Size (T × W × L, mm)<input className="field font-mono" placeholder="1.0 × 600 × 1200" value={f.spec} onChange={set("spec")} /></label>
    <label className="flex flex-col gap-2 text-sm text-steel-300 md:col-span-2">Monthly volume (tons)<input className="field" placeholder="e.g. 50" value={f.tonnage} onChange={set("tonnage")} /></label>
    <label className="flex flex-col gap-2 text-sm text-steel-300 md:col-span-2">Message<textarea rows={5} className="field" value={f.message} onChange={set("message")} placeholder="Grade, coating, tolerances, delivery schedule…" /></label>
    <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><p className="text-xs text-steel-500">Opens your email app, addressed to {contact.sales}.</p><button className="btn">Send request <Send size={16} /></button></div>
  </form>;
}
