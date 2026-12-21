"use client";
import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { contact, lines } from "@/lib/data";
import { useI18n } from "./i18n";

// Builds an email to the sales team. No server needed; the visitor's email app opens with everything filled in.
export function ContactForm() {
  const { t } = useI18n(), f = t.form;
  const [v, setV] = useState({ name: "", company: "", email: "", phone: "", service: t.lines[lines[0].id].name, spec: "", tonnage: "", message: "" });
  useEffect(() => { const q = new URLSearchParams(window.location.search); const a = q.get("t"), b = q.get("w"), c = q.get("l"); if (a && b && c) setV((x) => ({ ...x, spec: `${a} × ${b} × ${c} mm` })); }, []);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [`${f.name}: ${v.name}`, `${f.company}: ${v.company}`, `${f.email}: ${v.email}`, `${f.phone}: ${v.phone}`, `${f.service}: ${v.service}`, `${f.size}: ${v.spec}`, `${f.volume}: ${v.tonnage}`, "", v.message].join("\n");
    window.location.href = `mailto:${contact.sales}?subject=${encodeURIComponent(`${f.subject} – ${v.company || v.name}`)}&body=${encodeURIComponent(body)}`;
  };
  const L = "flex flex-col gap-2 text-sm text-muted";
  return <form onSubmit={submit} className="panel p-8 md:p-10 grid gap-5 md:grid-cols-2">
    <label className={L}>{f.name}<input required className="field" value={v.name} onChange={set("name")} autoComplete="name" /></label>
    <label className={L}>{f.company}<input className="field" value={v.company} onChange={set("company")} autoComplete="organization" /></label>
    <label className={L}>{f.email}<input required type="email" dir="ltr" className="field text-start" value={v.email} onChange={set("email")} autoComplete="email" /></label>
    <label className={L}>{f.phone}<input type="tel" dir="ltr" className="field text-start" value={v.phone} onChange={set("phone")} autoComplete="tel" /></label>
    <label className={L}>{f.service}<select className="field" value={v.service} onChange={set("service")}>{lines.map((l) => <option key={l.id} className="bg-surface">{t.lines[l.id].name}</option>)}<option className="bg-surface">{f.notSure}</option></select></label>
    <label className={L}>{f.size}<input dir="ltr" className="field font-mono text-start" placeholder="1.0 × 600 × 1200" value={v.spec} onChange={set("spec")} /></label>
    <label className={`${L} md:col-span-2`}>{f.volume}<input className="field" placeholder={f.volumeHint} value={v.tonnage} onChange={set("tonnage")} /></label>
    <label className={`${L} md:col-span-2`}>{f.message}<textarea rows={5} className="field" value={v.message} onChange={set("message")} placeholder={f.messageHint} /></label>
    <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><p className="text-xs text-muted/70">{f.opens} <bdi>{contact.sales}</bdi></p><button className="btn">{f.send} <Send size={16} className="rtl:-scale-x-100" /></button></div>
  </form>;
}
