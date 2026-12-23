import { CursorGlow } from "@/components/CursorGlow";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/Logo";
import { getLocale } from "@/lib/locale";
import { signOut } from "../(auth)/actions";
import { Suspense } from "react";
import { AppNav } from "./AppNav";
import { StaffLink } from "./StaffLink";

const OUT = { th: "ออกจากระบบ", en: "Log out", zh: "退出登录" };

/** The parent app wears the public site's dark navy theme: theme-dark remaps every token, so panels, pills and inputs follow. */
export default async function AppLayout({ children }: LayoutProps<"/[lang]/app">) {
  const l = await getLocale();
  return (
    <div className="theme-dark page-glow flex min-h-screen flex-1 flex-col bg-bg text-ink">
      <CursorGlow />
      {/* Light bar like the public SiteHeader, over the dark page */}
      <header className="theme-light sticky top-0 z-50 border-b border-line bg-bg/95 text-ink backdrop-blur">
        <div className="wrap-wide flex items-center gap-2 py-3.5 sm:gap-4">
          <Logo href="/app" />
          <div className="ml-auto flex items-center gap-2 sm:gap-5">
            <AppNav
              menuEnd={
                <form action={signOut}>
                  <button type="submit" className="w-full cursor-pointer rounded-lg px-3 py-2.5 text-left font-medium hover:bg-brand-tint">{OUT[l]}</button>
                </form>
              }
            />
            <Suspense fallback={null}>
              <StaffLink />
            </Suspense>
            <LanguageSwitcher />
            <form action={signOut} className="hidden sm:block">
              <button type="submit" className="btn-ghost whitespace-nowrap">{OUT[l]}</button>
            </form>
          </div>
        </div>
      </header>
      <main className="wrap-wide grid gap-8 py-10 md:py-14">{children}</main>
    </div>
  );
}
