"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useI18n } from "./i18n";

// Runs in <head> before the page paints: the visitor's saved choice, otherwise their system setting.
export const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next; setDark(!dark);
    try { localStorage.setItem("theme", next); } catch {}
  };
  return <button type="button" onClick={flip} aria-label={dark ? t.ui.toLight : t.ui.toDark} title={dark ? t.ui.toLight : t.ui.toDark}
    className={`grid h-10 w-10 place-items-center rounded-full border border-line text-fg transition hover:border-accent hover:text-accent ${className}`}>
    {dark === null ? <span className="h-[18px] w-[18px]" /> : dark ? <Sun size={18} /> : <Moon size={18} />}
  </button>;
}
