# MIDP: MID Pakistan Coil Center

Premium, interactive website for **MID Pakistan Coil Center (Pvt.) Ltd.**, Pakistan's first professional steel coil processing center (Bin Qasim, Karachi), backed by Marubeni-Itochu Steel Inc. and Dawood Engineering.

| Light | Dark |
| --- | --- |
| ![Home, light](docs/screenshots/home-light.jpg) | ![Home, dark](docs/screenshots/home-dark.jpg) |

## Pages
- **Home**: animated coil hero, industries marquee, animated stats, line explorer, spec finder, process timeline, shareholders, certifications
- **About**: company story, key facts, shareholders
- **Processing**: spec table for all four lines, plus the spec finder
- **Quality**: IATF 16949, ISO 9001, ISO 14001
- **Careers**: departments, Karachi and Lahore
- **Contact**: quote form that opens an email to sales@midp.com.pk, pre-filled from the spec finder

## Interactive features
- **Line explorer**: Slitter, Leveler Shear, Mini Leveler and Re-Shear, with size ranges drawn on one scale
- **Spec finder**: enter thickness × width × length, see which lines can process it, and quote that size in one click
- Smooth scrolling (Lenis), scroll reveals, counters and parallax (GSAP). All motion respects "reduce motion".
- Light and dark mode with a toggle in the header (follows the visitor's system setting until they choose)

## Theme & colors (design system)

The theme is **Emerald steel**. Every color on the site comes from one set of design tokens in
[`app/globals.css`](app/globals.css): `:root` holds the light values, `[data-theme="dark"]` the dark ones.
**Change a value there and it changes everywhere it is used**: pages, components, the coil and logo drawings.
No component contains a color code of its own.

| Token | Used for | Light | Dark |
| --- | --- | --- | --- |
| `--bg` | Page background | `#F4F7F6` | `#08110F` |
| `--surface` | Sections, header, panels | `#FFFFFF` | `#0F1C19` |
| `--raised` | Cards on a surface | `#E9F0EE` | `#162724` |
| `--fg` | Main text | `#0C1A17` | `#ECF3F0` |
| `--muted` | Supporting text | `#55685F` | `#93A8A2` |
| `--line` | Borders, dividers | `#D8E2DF` | `#1E322E` |
| `--accent` | Brand color: buttons, links, highlights | `#137A5B` | `#2FBF8F` |
| `--accent2` | Second highlight, gradients | `#6E8A82` | `#B8C7C2` |
| `--on-accent` | Text on accent buttons | `#FFFFFF` | `#04140F` |
| `--success` / `--warning` | Spec finder "fits" / "no fit" | `#137A5B` / `#B25E14` | `#2FBF8F` / `#F0A05A` |
| `--metal-hi` / `--metal-mid` / `--metal-lo` | Steel coil and logo | `#F7FAF9` / `#A9BAB5` / `#3F4F4A` | `#DDE6E3` / `#8FA39D` / `#3A4A46` |
| `--shadow` | Drop shadows | `#0C1A17` | `#000000` |
| `--sheen` / `--glow` | Strength (0–1) of the coil's metal reflection / accent glow | `0.9` / `0.12` | `0.45` / `0.25` |

Tokens are stored as `R G B` (e.g. `--accent: 19 122 91;`) so Tailwind can add opacity.
[`tailwind.config.ts`](tailwind.config.ts) turns each token into a Tailwind color with the same name, so
components use classes such as `bg-surface`, `text-muted`, `border-line`, `bg-accent/10`.

**Rules:** use these token classes only. No hex codes, no `text-white` or `black`, and no Tailwind palette colors
(`emerald-400`, `gray-500`, and so on) in components. A new color is added as a token in both modes first.

| Processing | Mobile |
| --- | --- |
| ![Processing](docs/screenshots/services-dark.jpg) | <img src="docs/screenshots/mobile-light.jpg" width="260"> |

## Stack
Next.js 15 (App Router, fully static), React 19, TypeScript, Tailwind CSS, GSAP, Lenis, lucide-react, self-hosted variable fonts. Same stack and conventions as the Asli Hair Oil site.

## Run
```bash
npm install
npm run dev              # http://localhost:3000
npm run build && npm start
```

## Editing content
All text, lines, specs, certifications and contacts live in [`lib/content.ts`](lib/content.ts).

## Structure
```
app/            pages (home, about, services, quality, careers, contact), sitemap, robots
components/     header, footer, motion, coil, line-explorer, spec-finder, contact-form, ...
lib/content.ts  all site content
```

Content source: midp.com.pk and the MIDP LinkedIn page.
