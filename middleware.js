import { NextResponse } from "next/server";

const locales = ["fr", "en"];

export function middleware(req) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const accept = (req.headers.get("accept-language") || "").toLowerCase();
  const lang = accept.startsWith("en") ? "en" : "fr";
  req.nextUrl.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(req.nextUrl);
}

export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
