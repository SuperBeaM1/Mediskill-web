/** Locale config shared by server, client and proxy code. */
export const LOCALES = ["th", "en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "th";

/** Remembers the visitor's choice; the proxy reads it to serve /courses as /{lang}/courses. */
export const LOCALE_COOKIE = "lang";

export const isLocale = (v: unknown): v is Locale => typeof v === "string" && (LOCALES as readonly string[]).includes(v);

export const LOCALE_LABEL: Record<Locale, { short: string; name: string }> = {
  th: { short: "TH", name: "ไทย" },
  en: { short: "EN", name: "English" },
  zh: { short: "中文", name: "中文" },
};

export const HTML_LANG: Record<Locale, string> = { th: "th", en: "en", zh: "zh-CN" };
export const INTL_LOCALE: Record<Locale, string> = { th: "th-TH", en: "en-GB", zh: "zh-CN" };

/**
 * A translation table. Thai sets the shape; English and Chinese must match it,
 * so a missing or extra key is a type error.
 */
export function dict<T>(d: { th: T; en: NoInfer<T>; zh: NoInfer<T> }) {
  return d;
}
