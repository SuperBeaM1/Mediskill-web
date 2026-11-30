import { cookies } from "next/headers";
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, type Locale } from "./i18n";

/** Current locale in Server Actions and Route Handlers, where next/root-params is not available. */
export async function actionLocale(): Promise<Locale> {
  const l = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(l) ? l : DEFAULT_LOCALE;
}
