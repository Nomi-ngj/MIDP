"use client";
import { createContext, useContext } from "react";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries";

// Gives client components the current language and its text: const { lang, t } = useI18n();
const Ctx = createContext<{ lang: Locale; t: Dict } | null>(null);
export function I18nProvider({ lang, t, children }: { lang: Locale; t: Dict; children: React.ReactNode }) {
  return <Ctx.Provider value={{ lang, t }}>{children}</Ctx.Provider>;
}
export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used inside I18nProvider");
  return v;
}
