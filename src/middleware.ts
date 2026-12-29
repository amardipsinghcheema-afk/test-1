import { NextResponse, type NextRequest } from "next/server";

export const LOCALE_COOKIE_NAME = "ranja_locale";
export const LOCALE_HEADER_NAME = "x-ranja-locale";

const STATE_MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * Bilingual URL middleware (EN default `/...` & PA `/pa/...`) + CSRF Same-Origin enforcement
 * on state-mutating API endpoints.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // CSRF Same-Origin protection for mutating API routes
  if (pathname.startsWith("/api/") && STATE_MUTATING_METHODS.has(request.method)) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return NextResponse.json(
            { ok: false, error: "Forbidden: Cross-origin state mutation rejected." },
            { status: 403 }
          );
        }
      } catch {
        return NextResponse.json(
          { ok: false, error: "Forbidden: Malformed Origin header." },
          { status: 403 }
        );
      }
    }
    return NextResponse.next();
  }

  // Exclude internal Next.js assets, APIs, static public files, and admin console
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/brand") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  const requestHeaders = new Headers(request.headers);

  // Punjabi locale-prefixed URL (`/pa` or `/pa/...`)
  if (pathname === "/pa" || pathname.startsWith("/pa/")) {
    const strippedPath = pathname === "/pa" ? "/" : pathname.slice(3);
    requestHeaders.set(LOCALE_HEADER_NAME, "pa");
    requestHeaders.set("x-ranja-logical-path", strippedPath);

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = strippedPath;

    const response = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
    response.cookies.set(LOCALE_COOKIE_NAME, "pa", {
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  }

  // Default English URL (`/...`)
  requestHeaders.set(LOCALE_HEADER_NAME, "en");
  requestHeaders.set("x-ranja-logical-path", pathname);
  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
