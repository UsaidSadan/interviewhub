import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js middleware for route protection.
 *
 * Strategy:
 * - Check for the presence of a refresh token cookie (access token may be expired)
 * - If no cookie → redirect to login for protected routes
 * - If cookie exists → redirect away from auth pages (already logged in)
 *
 * Note: We only check cookie presence here, not validity.
 * The actual token validation happens server-side via the API.
 * This is a UX optimization, not a security boundary.
 */

const publicRoutes = [
  "/",
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
];

const authRoutes = ["/login", "/signup"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for refresh token cookie
  const hasRefreshToken = request.cookies.has("refreshToken");

  // Skip middleware for static files and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // If user has a token and tries to access auth pages → redirect to dashboard
  if (hasRefreshToken && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // If user has no token and tries to access protected routes → redirect to login
  if (!hasRefreshToken && !publicRoutes.includes(pathname)) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
