"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { isLocale } from "@/lib/i18n";

const HREFS = ["/app", "/app/schedule", "/app/missions", "/app/games", "/app/report", "/app/billing", "/app/account"] as const;
const T = {
  th: { nav: "เมนูผู้ปกครอง", links: ["ภาพรวม", "ตารางเรียน", "ภารกิจ", "เกม", "รายงาน 6-I", "ชำระเงิน", "บัญชี"] },
  en: { nav: "Parent menu", links: ["Overview", "Schedule", "Missions", "Games", "6-I report", "Payments", "Account"] },
  zh: { nav: "家长菜单", links: ["概览", "课表", "任务", "游戏", "6-I 报告", "付款", "账户"] },
};

/** Browser path without an explicit /en or /zh prefix. */
function usePlainPath() {
  const path = usePathname();
  const [, first, ...rest] = path.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : path;
}

function Links() {
  const t = T[useLocale()];
  const path = usePlainPath();
  const child = useSearchParams().get("child");
  return (
    <nav aria-label={t.nav} className="-mx-1 flex max-w-full gap-4 overflow-x-auto px-1 text-sm whitespace-nowrap sm:gap-5 sm:text-base">
      {HREFS.map((href, i) => (
        <Link
          key={href}
          href={child && href !== "/app/billing" && href !== "/app/account" ? `${href}?child=${child}` : href}
          aria-current={path === href ? "page" : undefined}
          className={`py-1 font-medium no-underline ${path === href ? "text-ink shadow-[inset_0_-2px_0_var(--brand)]" : "text-soft hover:text-ink"}`}
        >
          {t.links[i]}
        </Link>
      ))}
    </nav>
  );
}

export function AppNav() {
  return (
    <Suspense fallback={<nav className="h-8" />}>
      <Links />
    </Suspense>
  );
}
