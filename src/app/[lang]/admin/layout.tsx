import type { Metadata } from "next";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Sphere } from "@/components/Logo";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { signOut } from "../(auth)/actions";
import { AdminNav } from "./AdminNav";

const T = dict({
  th: { title: "แอดมิน", home: "แอดมิน MeditSkill", out: "ออกจากระบบ", site: "ดูหน้าเว็บหลัก" },
  en: { title: "Admin", home: "MeditSkill admin", out: "Log out", site: "View main website" },
  zh: { title: "管理后台", home: "MeditSkill 管理后台", out: "退出登录", site: "查看网站首页" },
});

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: { default: t.title, template: `%s · ${t.home}` }, robots: { index: false } };
}

export default async function AdminLayout({ children }: LayoutProps<"/[lang]/admin">) {
  const t = T[await getLocale()];
  return (
    <div className="min-h-full lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="sticky top-0 z-10 border-b border-line bg-surface lg:h-dvh lg:border-r lg:border-b-0">
        <div className="flex flex-col gap-3 px-4 py-3 lg:h-full lg:gap-6 lg:py-6">
          <div className="flex items-center justify-between gap-3">
            <Link href="/admin" className="flex items-center gap-2.5 no-underline" aria-label={t.home}>
              <Sphere className="size-8" id="admin-sphere" />
              <span className="leading-none">
                <span className="font-display text-lg font-semibold">
                  <span className="text-brand">Medit</span>
                  <span className="text-[#F5A800]">Skill</span>
                </span>
                <span className="mt-1 block text-[0.6875rem] font-semibold tracking-wide text-orange">ADMIN</span>
              </span>
            </Link>
            <div className="flex items-center gap-2 lg:hidden">
              <LanguageSwitcher />
              <form action={signOut}>
                <button type="submit" className="btn-ghost min-h-10 px-3 text-sm">{t.out}</button>
              </form>
            </div>
          </div>
          <AdminNav />
          <div className="mt-auto hidden gap-2 lg:grid">
            <LanguageSwitcher className="justify-self-start" />
            <Link href="/" className="text-sm text-soft hover:text-ink">{t.site}</Link>
            <form action={signOut}>
              <button type="submit" className="btn-ghost w-full min-h-10 text-sm">{t.out}</button>
            </form>
          </div>
        </div>
      </aside>
      <main className="grid min-w-0 content-start gap-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
}
