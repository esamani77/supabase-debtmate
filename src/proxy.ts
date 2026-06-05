import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { updateSession } from "./lib/supabase/middleware";

const intlMiddleware = createMiddleware(routing);

export async function proxy(request: NextRequest) {
  // Step 1: Refresh the Supabase session (rotates token, writes new cookies).
  // Must happen before intl middleware so refreshed cookies aren't lost.
  const { supabaseResponse, user } = await updateSession(request);

  // Step 2: Protect dashboard routes — redirect unauthenticated users.
  const { pathname } = request.nextUrl;
  const isDashboard = /^\/(en|fa)\/dashboard/.test(pathname);
  if (isDashboard && !user) {
    const locale = pathname.startsWith("/fa") ? "fa" : "en";
    return NextResponse.redirect(new URL(`/${locale}/auth/login`, request.url));
  }

  // Step 3: Run next-intl middleware for locale routing.
  const intlResponse = intlMiddleware(request);

  // Step 4: Copy Supabase session cookies onto the intl response so they
  // aren't discarded when we return the intl response instead of supabaseResponse.
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    intlResponse.cookies.set(cookie);
  });

  return intlResponse;
}

export const config = {
  matcher: [
    "/",
    "/(en|fa)/:path*",
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
