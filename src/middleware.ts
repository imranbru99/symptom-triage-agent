import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifySession } from "@/lib/session";

function isPrefetch(request: NextRequest) {
  const purpose = request.headers.get("purpose") ?? request.headers.get("sec-purpose") ?? "";
  return request.headers.get("next-router-prefetch") === "1" || purpose.includes("prefetch");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const session = token ? await verifySession(token) : null;
  const login = request.nextUrl.clone();
  login.pathname = "/login";
  login.search = "";
  login.searchParams.set("next", pathname);

  if (!session) {
    // A prefetch that misses the cookie must not be cached as a login redirect.
    if (isPrefetch(request)) {
      return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    }
    const response = NextResponse.redirect(login);
    if (token) response.cookies.set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 });
    return response;
  }

  const desk = session.role !== "USER";
  if (pathname.startsWith("/admin") && !desk) {
    const home = request.nextUrl.clone();
    home.pathname = "/desk";
    home.search = "";
    return NextResponse.redirect(home);
  }
  if (pathname.startsWith("/desk") && desk) {
    const home = request.nextUrl.clone();
    home.pathname = "/admin";
    home.search = "";
    return NextResponse.redirect(home);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/desk", "/desk/:path*", "/admin", "/admin/:path*"],
};
