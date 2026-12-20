import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0A0D12", 2: "#11161E", 3: "#1A212C" },
        steel: { 50: "#F4F6F8", 100: "#E6EAEF", 200: "#C9D1DB", 300: "#9AA6B5", 400: "#6B7889", 500: "#4A5566" },
        ember: { DEFAULT: "#E4572E", soft: "#FF8A5B" },
        brass: "#C8A96A",
      },
      fontFamily: { display: ["var(--f-display)"], body: ["var(--f-body)"], mono: ["var(--f-mono)"] },
      spacing: { section: "clamp(72px, 10vw, 148px)" },
    },
  },
} satisfies Config;
