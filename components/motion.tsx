"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Smooth scrolling, reveal-on-scroll, counters and parallax. Off for people who ask for less motion.
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { document.documentElement.classList.add("reduced"); return; }
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay: Number(el.dataset.delay ?? 0), scrollTrigger: { trigger: el, start: "top 90%" } }));
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count), year = end > 1900 && end < 2100, o = { v: year ? end - 25 : 0 };
        gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => { el.textContent = year ? String(Math.round(o.v)) : Math.round(o.v).toLocaleString("en-US"); } });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) =>
        gsap.to(el, { yPercent: Number(el.dataset.parallax), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }));
      // "From master coil to your line": the line fills as you scroll and each step lights up when the line reaches it.
      // Big screens pin the section until the line is full; phones fill a vertical line as the steps pass.
      document.querySelectorAll<HTMLElement>("[data-process]").forEach((sec) => {
        const bar = sec.querySelector<HTMLElement>("[data-process-bar]"), steps = [...sec.querySelectorAll<HTMLElement>("[data-process-step]")], num = sec.querySelector<HTMLElement>("[data-process-num]");
        if (!bar || !steps.length) return;
        const light = (p: number) => { const on = Math.min(steps.length, Math.floor(p * (steps.length - 1) + 1.0001)); steps.forEach((s, i) => s.classList.toggle("is-on", i < on)); if (num) num.textContent = String(on).padStart(2, "0"); };
        light(0);
        gsap.matchMedia().add({ desk: "(min-width: 1024px)", mob: "(max-width: 1023px)" }, (c) => {
          const desk = c.conditions?.desk;
          gsap.fromTo(bar, desk ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 }, { scaleX: 1, scaleY: 1, ease: "none",
            scrollTrigger: desk ? { trigger: sec, start: "top top", end: "+=" + steps.length * 40 + "%", pin: true, scrub: 0.3, onUpdate: (st) => light(st.progress) }
              : { trigger: sec.querySelector("ol"), start: "top 70%", end: "bottom 60%", scrub: 0.6, onUpdate: (st) => light(st.progress) } });
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-strip]").forEach((el) =>
        gsap.fromTo(el, { scaleX: 0.15 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 30%", scrub: true } }));
    });
    return () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
  }, [path]);
  return null;
}
