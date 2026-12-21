import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n";

// Sends visitors without a language in the URL to their language:
// the one they picked before (cookie), else their browser's language, else English.
function pick(req: NextRequest): Locale {
  const saved = req.cookies.get("lang")?.value;
  if (saved && isLocale(saved)) return saved;
  const prefs = (req.headers.get("accept-language") ?? "").split(",").map((p) => {
    const [tag, q] = p.trim().split(";q=");
    return { code: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
  }).sort((a, b) => b.q - a.q);
  return prefs.map((p) => p.code).find(isLocale) ?? defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const url = req.nextUrl.clone();
  url.pathname = `/${pick(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

// Skip Next.js internals, files with an extension, and the sitemap/robots routes.
export const config = { matcher: ["/((?!_next|api|.*\\..*|sitemap|robots).*)"] };
