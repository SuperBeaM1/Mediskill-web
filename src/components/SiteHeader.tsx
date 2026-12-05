import Link from "next/link";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

/** Public add-friend link for the center's LINE Official Account. */
export const LINE_URL = "https://line.me/R/ti/p/@meditskill";

const T = dict({
  th: {
    nav: [["/courses", "หลักสูตร"], ["/games", "เกมฝึกสมาธิ"], ["/report-6i", "รายงาน 6-I"], ["/about", "เกี่ยวกับเรา"]],
    main: "เมนูหลัก",
    open: "เปิดเมนู",
    login: "เข้าสู่ระบบ",
    trial: "จองคลาสทดลอง",
    footerNav: "เมนูท้ายเว็บ",
    tagline: "สมาธิ คือ นวัตกรรมของชีวิต",
    privacy: "นโยบายความเป็นส่วนตัว (PDPA)",
  },
  en: {
    nav: [["/courses", "Courses"], ["/games", "Focus games"], ["/report-6i", "6-I report"], ["/about", "About us"]],
    main: "Main menu",
    open: "Open menu",
    login: "Log in",
    trial: "Book a trial class",
    footerNav: "Footer menu",
    tagline: "Focus is life's innovation",
    privacy: "Privacy policy (PDPA)",
  },
  zh: {
    nav: [["/courses", "课程"], ["/games", "专注力游戏"], ["/report-6i", "6-I 报告"], ["/about", "关于我们"]],
    main: "主菜单",
    open: "打开菜单",
    login: "登录",
    trial: "预约体验课",
    footerNav: "页脚菜单",
    tagline: "专注力，是生命的创新",
    privacy: "隐私政策（PDPA）",
  },
});

export async function SiteHeader() {
  const t = T[await getLocale()];
  return (
    <header className="theme-light sticky top-0 z-50 border-b border-line bg-bg/95 text-ink backdrop-blur">
      <div className="wrap-wide flex items-center gap-4 py-3.5">
        <Logo />
        <nav aria-label={t.main} className="ml-auto flex items-center gap-5">
          {t.nav.map(([href, label]) => (
            <Link key={href} href={href} className="hidden font-medium whitespace-nowrap text-soft hover:text-ink xl:inline">{label}</Link>
          ))}
          <LanguageSwitcher />
          <Link href="/login" className="btn-ghost hidden sm:inline-flex">{t.login}</Link>
          <Link href="/trial" className="btn-primary hidden sm:inline-flex">{t.trial}</Link>
          <details className="relative xl:hidden">
            <summary className="btn-ghost list-none px-3 [&::-webkit-details-marker]:hidden" aria-label={t.open}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="absolute right-0 mt-2 grid w-56 gap-1 rounded-xl border border-line bg-surface p-2 shadow-lg">
              {t.nav.map(([href, label]) => (
                <Link key={href} href={href} className="rounded-lg px-3 py-2.5 font-medium no-underline hover:bg-brand-tint">{label}</Link>
              ))}
              <hr className="my-1 border-line sm:hidden" />
              <Link href="/login" className="rounded-lg px-3 py-2.5 font-medium no-underline hover:bg-brand-tint sm:hidden">{t.login}</Link>
              <Link href="/trial" className="btn-primary sm:hidden">{t.trial}</Link>
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}

export async function SiteFooter() {
  const t = T[await getLocale()];
  return (
    <footer className="mt-10 border-t border-line py-7 text-sm text-soft">
      <div className="wrap-wide grid gap-4">
        <nav aria-label={t.footerNav} className="flex flex-wrap gap-x-5 gap-y-2">
          {t.nav.map(([href, label]) => (
            <Link key={href} href={href} className="hover:text-ink">{label}</Link>
          ))}
        </nav>
        <div className="flex flex-wrap justify-between gap-4">
          <span>
            MeditSkill · {t.tagline} ·{" "}
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-brand">LINE @meditskill</a>
          </span>
          <Link href="/privacy" className="hover:text-ink">{t.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
