import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export function proxy(request: Parameters<typeof intlMiddleware>[0]) {
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/",
    "/(en|fa)/:path*",
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
