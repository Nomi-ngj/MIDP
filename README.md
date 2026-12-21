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
- English, Urdu (right-to-left) and Japanese, with a language switcher in the header
- Light and dark mode with a toggle in the header (follows the visitor's system setting until they choose)

## Languages

| Urdu (right to left) | Japanese |
| --- | --- |
| ![Home in Urdu](docs/screenshots/home-ur.jpg) | ![Home in Japanese](docs/screenshots/home-ja.jpg) |

Every page exists in **English (`/en`)**, **Urdu (`/ur`)** and **Japanese (`/ja`)**, built as static HTML.

- **Which language a visitor gets:** [`proxy.ts`](proxy.ts) sends `/` (or any path without a language) to the language they picked
  before (cookie), else their browser's language, else English.
- **Switcher:** the globe button in the header changes language and stays on the same page.
- **Urdu** is right to left: the layout mirrors (menu, arrows, timelines, bars) using start/end spacing instead of left/right.
  Text uses Noto Nastaliq Urdu (same font as Asli Hair Oil) with taller lines and no letter-spacing, which would break the joined letters.
- **Japanese** uses Noto Sans JP, keeps headline phrases together and follows Japanese line-break rules.
- Both fonts load only on pages that use them. Company names, standard codes (IATF, ISO), emails, numbers and
  postal addresses stay in Latin script, as on MIDP's own documents.
- **SEO:** each page has its own translated title and description, `hreflang` links to the other languages, and all
  18 pages are in the sitemap.

### Where text lives

| File | Holds |
| --- | --- |
| [`lib/i18n.ts`](lib/i18n.ts) | The language list, default language, right-to-left languages, switcher names |
| [`lib/dictionaries/en.ts`](lib/dictionaries/en.ts) | All English text: the reference shape |
| [`lib/dictionaries/ur.ts`](lib/dictionaries/ur.ts), [`ja.ts`](lib/dictionaries/ja.ts) | Urdu and Japanese text, typed against English |
| [`lib/data.ts`](lib/data.ts) | Facts that are the same in every language: machine ranges, codes, emails, addresses, links |

Urdu and Japanese are typed as the English shape, so **a missing or extra key fails the build**: no language can
silently fall behind. Headlines with a highlighted part are stored as `[before, highlight, after]` so each language can
put the highlight where its word order needs it.

**Edit text:** change it in the language's dictionary file.
**Add a language** (e.g. Arabic): add its code to `locales` in `lib/i18n.ts` (and to `rtlLocales` if right to left),
copy `en.ts` to `ar.ts` and translate it, then register it in `lib/dictionaries/index.ts`.

> The Urdu and Japanese translations were written for this site and should be reviewed by a native speaker at MIDP before launch.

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
| `--metal-hi` / `--metal-mid` / `--metal-lo` | Steel coil and logo | `#E9EFED` / `#9DB0AA` / `#55685F` | `#DDE6E3` / `#8FA39D` / `#3A4A46` |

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
Text lives in [`lib/dictionaries/`](lib/dictionaries) (one file per language); numbers, machine ranges, emails and addresses in [`lib/data.ts`](lib/data.ts). See [Languages](#languages).

## Structure
```
app/[lang]/     pages (home, about, services, quality, careers, contact) for each language
app/            globals.css (design tokens), sitemap, robots
proxy.ts        sends visitors to their language
components/     header, footer, language switcher, theme toggle, motion, coil, line explorer, spec finder, contact form, ...
lib/i18n.ts     languages
lib/dictionaries/  text per language (en, ur, ja)
lib/data.ts     facts shared by all languages
lib/seo.ts      translated titles, descriptions and hreflang links
```

Content source: midp.com.pk and the MIDP LinkedIn page.
