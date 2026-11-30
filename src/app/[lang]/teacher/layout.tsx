import type { Metadata } from "next";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Sphere } from "@/components/Logo";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { signOut } from "../(auth)/actions";

const T = dict({
  th: { title: "ครู", template: "ครู MeditSkill", home: "หน้าครู MeditSkill", nav: "เมนูครู", schedule: "ตารางสอน", out: "ออกจากระบบ" },
  en: { title: "Teacher", template: "MeditSkill teacher", home: "MeditSkill teacher home", nav: "Teacher menu", schedule: "Teaching schedule", out: "Log out" },
  zh: { title: "老师", template: "MeditSkill 老师", home: "MeditSkill 老师主页", nav: "老师菜单", schedule: "授课表", out: "退出登录" },
});

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: { default: t.title, template: `%s · ${t.template}` }, robots: { index: false } };
}

export default async function TeacherLayout({ children }: LayoutProps<"/[lang]/teacher">) {
  const t = T[await getLocale()];
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1120px] items-center gap-4 px-4 py-3">
          <Link href="/teacher" className="flex items-center gap-2.5 no-underline" aria-label={t.home}>
            <Sphere className="size-8" id="teacher-sphere" />
            <span className="leading-none">
              <span className="font-display text-lg font-semibold">
                <span className="text-brand">Medit</span>
                <span className="text-[#F5A800]">Skill</span>
              </span>
              <span className="mt-1 block text-[0.6875rem] font-semibold tracking-wide text-orange">TEACHER</span>
            </span>
          </Link>
          <nav aria-label={t.nav} className="ml-auto flex items-center gap-2">
            <Link href="/teacher" className="hidden min-h-11 items-center rounded-[10px] px-3 font-medium text-soft no-underline hover:text-ink sm:flex">{t.schedule}</Link>
            <LanguageSwitcher />
            <form action={signOut}>
              <button type="submit" className="btn-ghost min-h-10 px-3 text-sm">{t.out}</button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-[1120px] content-start gap-5 px-4 py-6 sm:py-8">{children}</main>
    </>
  );
}
