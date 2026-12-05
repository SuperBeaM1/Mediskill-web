"use client";

import { LOCALE_COOKIE, LOCALE_LABEL, LOCALES, isLocale, type Locale } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";

const LABEL: Record<Locale, string> = { th: "เลือกภาษา", en: "Language", zh: "选择语言" };

/** Saves the choice in a cookie and reloads; the proxy then serves the page in that language. */
function switchTo(l: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  // Drop an explicit /en or /zh prefix so the cookie decides.
  const [, first, ...rest] = window.location.pathname.split("/");
  const path = isLocale(first) ? `/${rest.join("/")}` : window.location.pathname;
  const url = path + window.location.search + window.location.hash;
  // Same address with a #hash (e.g. /#research) is only an in-page jump, so assign() would not reload: reload instead
  if (window.location.origin + url === window.location.href) window.location.reload();
  else window.location.assign(url);
}

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const current = useLocale();

  function pick(l: Locale) {
    if (l !== current) switchTo(l);
  }

  return (
    <div role="group" aria-label={LABEL[current]} className={`flex shrink-0 rounded-[10px] border border-line bg-surface p-0.5 text-[0.8125rem] ${className}`}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => pick(l)}
          aria-pressed={l === current}
          title={LOCALE_LABEL[l].name}
          className={`min-h-9 min-w-10 cursor-pointer rounded-lg px-2 font-semibold transition ${l === current ? "bg-brand text-brand-ink" : "text-soft hover:text-ink"}`}
        >
          {LOCALE_LABEL[l].short}
        </button>
      ))}
    </div>
  );
}
