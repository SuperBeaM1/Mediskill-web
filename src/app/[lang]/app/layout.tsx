import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/Logo";
import { getLocale } from "@/lib/locale";
import { signOut } from "../(auth)/actions";
import { Suspense } from "react";
import { AppNav } from "./AppNav";
import { StaffLink } from "./StaffLink";

const OUT = { th: "ออกจากระบบ", en: "Log out", zh: "退出登录" };

export default async function AppLayout({ children }: LayoutProps<"/[lang]/app">) {
  const l = await getLocale();
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
        <div className="wrap flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
          <Logo href="/app" />
          <div className="ml-auto flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
            <AppNav />
            <Suspense fallback={null}>
              <StaffLink />
            </Suspense>
            <LanguageSwitcher />
            <form action={signOut}>
              <button type="submit" className="btn-ghost min-h-10 px-3.5 text-sm">{OUT[l]}</button>
            </form>
          </div>
        </div>
      </header>
      <main className="wrap grid gap-5 py-8">{children}</main>
    </>
  );
}
