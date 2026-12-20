import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Colors come from the design tokens in app/globals.css (light and dark values).
      colors: Object.fromEntries(
        ["bg", "surface", "raised", "fg", "muted", "line", "accent", "accent2", "on-accent", "success", "warning", "metal-hi", "metal-mid", "metal-lo"]
          .map((k) => [k, `rgb(var(--${k}) / <alpha-value>)`]),
      ),
      fontFamily: { display: ["var(--f-display)"], body: ["var(--f-body)"], mono: ["var(--f-mono)"] },
      spacing: { section: "clamp(72px, 10vw, 148px)" },
    },
  },
} satisfies Config;
