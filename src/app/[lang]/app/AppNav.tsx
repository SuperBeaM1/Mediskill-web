"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { isLocale } from "@/lib/i18n";

const HREFS = ["/app", "/app/schedule", "/app/missions", "/app/games", "/app/report", "/app/billing", "/app/account"] as const;
const T = {
  th: { nav: "เมนูผู้ปกครอง", open: "เปิดเมนู", links: ["ภาพรวม", "ตารางเรียน", "ภารกิจ", "เกม", "รายงาน 6-I", "ชำระเงิน", "บัญชี"] },
  en: { nav: "Parent menu", open: "Open menu", links: ["Overview", "Schedule", "Missions", "Games", "6-I report", "Payments", "Account"] },
  zh: { nav: "家长菜单", open: "打开菜单", links: ["概览", "课表", "任务", "游戏", "6-I 报告", "付款", "账户"] },
};

/** Browser path without an explicit /en or /zh prefix. */
function usePlainPath() {
  const path = usePathname();
  const [, first, ...rest] = path.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : path;
}

function Links({ menuEnd }: { menuEnd: React.ReactNode }) {
  const t = T[useLocale()];
  const path = usePlainPath();
  const child = useSearchParams().get("child");
  const links = HREFS.map((href, i) => ({ href: child && href !== "/app/billing" && href !== "/app/account" ? `${href}?child=${child}` : href, label: t.links[i], on: path === href }));
  // Same look as the public SiteHeader: plain text links from xl, a hamburger dropdown (always last in the row) below.
  return (
    <>
      <nav aria-label={t.nav} className="hidden items-center gap-5 xl:flex">
        {links.map((k) => (
          <Link key={k.href} href={k.href} aria-current={k.on ? "page" : undefined} className={`font-medium whitespace-nowrap no-underline ${k.on ? "text-brand" : "text-soft hover:text-ink"}`}>
            {k.label}
          </Link>
        ))}
      </nav>
      <details className="relative order-last xl:hidden">
        <summary className="btn-ghost list-none px-3 [&::-webkit-details-marker]:hidden" aria-label={t.open}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </summary>
        <div className="absolute right-0 z-50 mt-2 grid w-56 gap-1 rounded-xl border border-line bg-surface p-2 shadow-lg">
          {links.map((k) => (
            // The header stays mounted across client navigation, so close the menu by hand
            <Link key={k.href} href={k.href} aria-current={k.on ? "page" : undefined} onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className={`rounded-lg px-3 py-2.5 font-medium no-underline hover:bg-brand-tint ${k.on ? "bg-brand-tint text-brand" : ""}`}>
              {k.label}
            </Link>
          ))}
          <hr className="my-1 border-line sm:hidden" />
          <div className="sm:hidden">{menuEnd}</div>
        </div>
      </details>
    </>
  );
}

/** menuEnd: shown at the bottom of the dropdown on phones, where the header has no room for it (the log-out button). */
export function AppNav({ menuEnd }: { menuEnd: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Links menuEnd={menuEnd} />
    </Suspense>
  );
}
