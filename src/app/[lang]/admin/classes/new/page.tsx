import type { Metadata } from "next";
import { PageHead } from "@/components/ChildSwitcher";
import { bkkParts, nowMs } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { ClassForm } from "./ClassForm";

const T = dict({
  th: { title: "สร้างคลาส", sub: "ตั้งค่าครั้งเดียว ระบบสร้างคาบเรียนครบทั้งคอร์สให้อัตโนมัติ (เวลาไทย)" },
  en: { title: "Create class", sub: "Set it up once and every session of the course is created automatically (Thailand time)" },
  zh: { title: "创建班级", sub: "设置一次，系统会自动生成整个课程的所有课时（泰国时间）" },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function NewClassPage() {
  const t = T[await getLocale()];
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("courses").select("level, name, sessions").order("level");
  return (
    <>
      <PageHead title={t.title} sub={t.sub} />
      <ClassForm courses={data ?? []} today={bkkParts(new Date(nowMs())).key} />
    </>
  );
}
