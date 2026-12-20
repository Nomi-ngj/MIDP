# MIDP: MID Pakistan Coil Center

Premium, interactive website for **MID Pakistan Coil Center (Pvt.) Ltd.**, Pakistan's first professional steel coil processing center (Bin Qasim, Karachi), backed by Marubeni-Itochu Steel Inc. and Dawood Engineering.

![Home](docs/screenshots/home.jpg)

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

| Processing | Mobile |
| --- | --- |
| ![Processing](docs/screenshots/services.jpg) | <img src="docs/screenshots/mobile.jpg" width="260"> |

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
