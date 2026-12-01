import type { Metadata } from "next";
import { PageHead } from "@/components/ChildSwitcher";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { PriceForm } from "./PriceForm";

const T = dict({
  th: {
    title: "ราคา", sub: "ราคาใหม่ใช้กับบิลที่สร้างหลังจากนี้ บิลเดิมไม่เปลี่ยน",
    courses: "คอร์สรายเลเวล", hours: (n: number) => `${n} ชั่วโมง`, packages: "แพ็กเกจ",
    unit: { one_time: "จ่ายครั้งเดียว", month: "ต่อเดือน", classroom: "ต่อห้อง" } as Record<string, string>,
    note: "หน้าเว็บหลักยังแสดงราคาที่เขียนไว้ในโค้ด ถ้าเปลี่ยนราคาที่นี่ ต้องแก้หน้าแรกให้ตรงกันด้วย",
  },
  en: {
    title: "Prices", sub: "New prices apply to bills created from now on; existing bills don't change",
    courses: "Courses by level", hours: (n: number) => `${n} hours`, packages: "Packages",
    unit: { one_time: "one-time", month: "per month", classroom: "per class" },
    note: "The public website still shows prices written in the code. If you change prices here, update the home page to match",
  },
  zh: {
    title: "价格", sub: "新价格适用于此后生成的账单，已有账单不变",
    courses: "各级别课程", hours: (n: number) => `${n} 小时`, packages: "套餐",
    unit: { one_time: "一次性付款", month: "每月", classroom: "每班" },
    note: "网站首页仍显示代码中写定的价格。如在此修改价格，也需同步修改首页",
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function PricesPage() {
  const t = T[await getLocale()];
  const { supabase } = await requireAdmin();
  const [{ data: courses }, { data: packages }] = await Promise.all([
    supabase.from("courses").select("level, name, hours, price").order("level"),
    supabase.from("packages").select("code, name, unit, price, description").order("price"),
  ]);

  return (
    <>
      <PageHead title={t.title} sub={t.sub} />
      <section className="panel" aria-labelledby="h-courses">
        <h2 id="h-courses" className="text-lg font-semibold">{t.courses}</h2>
        <div>
          {(courses ?? []).map((c) => (
            <PriceForm key={c.level} kind="course" itemKey={String(c.level)} name={c.name} sub={t.hours(c.hours)} price={c.price} />
          ))}
        </div>
      </section>
      <section className="panel" aria-labelledby="h-packages">
        <h2 id="h-packages" className="text-lg font-semibold">{t.packages}</h2>
        <div>
          {(packages ?? []).map((p) => (
            <PriceForm key={p.code} kind="package" itemKey={p.code} name={p.name} sub={[t.unit[p.unit], p.description].filter(Boolean).join(" · ")} price={p.price} />
          ))}
        </div>
      </section>
      <p className="hint">{t.note}</p>
    </>
  );
}
