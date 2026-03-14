import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const session = req.cookies.get("session_id");

  const path = req.nextUrl.pathname;

  // Protect routes
  if (
    !session &&
    (path.startsWith("/admin") ||
      path.startsWith("/student") ||
      path.startsWith("/teacher"))
  ) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/student/:path*", "/teacher/:path*"],
};