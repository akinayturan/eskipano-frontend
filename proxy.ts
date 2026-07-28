import { NextResponse, type NextRequest } from "next/server";

const localizedSegments = new Set(["tr", "pt"]);

export function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/")[1];
  const locale = localizedSegments.has(segment) ? segment : "en";
  const requestHeaders = new Headers(request.headers);

  requestHeaders.set("x-site-locale", locale);

  return NextResponse.next({
    request: {
      headers: requestHeaders
    }
  });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|rss.xml).*)"]
};
