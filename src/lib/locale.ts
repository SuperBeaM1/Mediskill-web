import { lang } from "next/root-params";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./i18n";

/** Current locale in Server Components, from the [lang] root segment. For actions and route handlers use actionLocale(). */
export async function getLocale(): Promise<Locale> {
  const l = await lang();
  return isLocale(l) ? l : DEFAULT_LOCALE;
}
