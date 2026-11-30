import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/SectionHead";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { AGE_GROUP_LABEL, fmtLongDate, fmtTime, type AgeGroup } from "@/lib/format";
import { dict, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";
import { TrialForm, type OpenSlot } from "./TrialForm";

const T = dict({
  th: {
    title: "จองคลาสทดลอง",
    desc: "จองคลาสทดลองหลักสูตร PAC'C ที่ศูนย์หรือออนไลน์ ได้ทุกวัย ไม่ต้องสมัครบัญชีก่อน",
    eyebrow: "คลาสทดลอง",
    hero: "ลองฝึกสมาธิกับเรา 1 คาบ ก่อนตัดสินใจ",
    heroText: "เลือกรอบที่สะดวก ที่ศูนย์หรือออนไลน์ผ่าน Google Meet ไม่ต้องสมัครบัญชีก่อน ทีมงานจะโทรยืนยันภายใน 1 วันทำการ",
    loading: "กำลังโหลดรอบ",
  },
  en: {
    title: "Book a trial class",
    desc: "Book a PAC'C trial class at the center or online, for any age, no account needed",
    eyebrow: "Trial class",
    hero: "Try one focus session with us before you decide",
    heroText: "Pick a time that suits you, at the center or online via Google Meet. No account needed. Our team will call to confirm within 1 business day.",
    loading: "Loading sessions",
  },
  zh: {
    title: "预约体验课",
    desc: "在中心或线上预约 PAC'C 体验课，各年龄段均可，无需先注册账户",
    eyebrow: "体验课",
    hero: "先跟我们体验 1 节专注力课，再做决定",
    heroText: "选择方便的时段，在中心或通过 Google Meet 线上上课，无需先注册账户。工作人员会在 1 个工作日内致电确认。",
    loading: "正在加载时段",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

async function Slots({ l }: { l: Locale }) {
  const supabase = await createClient();
  const { data } = await supabase.rpc("trial_slots_open");
  const slots: OpenSlot[] = ((data ?? []) as { id: string; starts_at: string; minutes: number; format: "onsite" | "online"; age_group: AgeGroup | null; note: string | null; seats_left: number }[]).map((s) => ({
    id: s.id,
    dateLabel: fmtLongDate(s.starts_at, l),
    timeLabel: `${fmtTime(s.starts_at, l)}–${fmtTime(new Date(Date.parse(s.starts_at) + s.minutes * 6e4), l)}`,
    format: s.format,
    group: s.age_group ? AGE_GROUP_LABEL[l][s.age_group] : null,
    note: s.note,
    seats: s.seats_left,
  }));
  return <TrialForm slots={slots} />;
}

export default async function TrialPage() {
  const l = await getLocale();
  const t = T[l];
  return (
    <>
      <SiteHeader />
      <main className="wrap pb-6">
        <PageHero eyebrow={t.eyebrow} title={t.hero} text={t.heroText} />
        <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-line/60" aria-label={t.loading} />}>
          <Slots l={l} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
