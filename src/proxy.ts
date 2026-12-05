import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE } from "@/lib/i18n";

export async function proxy(request: NextRequest) {
  // Every route lives under app/[lang]. Links stay unprefixed (/courses) and are rewritten to
  // /{lang}/courses from the cookie; an explicit /en/... URL also works and updates the cookie.
  const path = request.nextUrl.pathname;
  const first = path.split("/")[1];
  const prefixed = isLocale(first);
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = prefixed ? first : isLocale(cookie) ? cookie : DEFAULT_LOCALE;
  const route = prefixed ? path.slice(first.length + 1) || "/" : path;

  const pass = () => {
    if (prefixed) return NextResponse.next({ request });
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${path}`;
    return NextResponse.rewrite(url, { request });
  };
  let response = pass();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = pass();
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  // Refreshes the session cookie; do not run code between client creation and this call.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && (route.startsWith("/app") || route.startsWith("/admin") || route.startsWith("/teacher"))) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return withLocale(NextResponse.redirect(url));
  }
  if (user && (route === "/login" || route === "/register")) {
    const url = request.nextUrl.clone();
    url.pathname = "/app";
    return withLocale(NextResponse.redirect(url));
  }
  return withLocale(response);

  function withLocale(res: NextResponse) {
    if (cookie !== locale) res.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return res;
  }
}

export const config = {
  // brain-gym/ is the static game site in public/brain-gym; serve it as-is without the locale rewrite.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brain-gym/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4)$).*)"],
};
