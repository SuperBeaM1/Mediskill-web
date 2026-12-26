import type { Metadata } from "next";
import { APP_KICKER, ChildSwitcher, PageHead } from "@/components/ChildSwitcher";
import { SixIReport } from "@/components/SixIReport";
import { getFamily } from "@/lib/data";
import { fmtMonth, nowMs } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { computeSixI, lastMonths, loadSixIData, SIX_KEYS } from "@/lib/sixI";
import { requireUser } from "@/lib/supabase/server";

const T = dict({
  th: {
    title: "รายงาน 6-I",
    noKids: "ยังไม่มีผู้เรียนในบัญชีนี้ เพิ่มได้ที่หน้าภาพรวม",
    sub: (n: string, cur: string, prev: string) => `${n} · เดือน${cur} เทียบ${prev} · คำนวณอัตโนมัติจากเกมและการเช็กชื่อ`,
    noData: "ยังไม่มีข้อมูลเดือนนี้ เล่นเกมฝึกสมองในเมนู “เกม” หรือเข้าเรียนกับครู แล้วรายงานจะขึ้นอัตโนมัติ",
  },
  en: {
    title: "6-I report",
    noKids: "No learners on this account yet. Add one on the Overview page",
    sub: (n: string, cur: string, prev: string) => `${n} · ${cur} vs ${prev} · calculated automatically from games and roll call`,
    noData: "No data this month yet. Play brain games under “Games” or attend class and the report will appear automatically",
  },
  zh: {
    title: "6-I 报告",
    noKids: "此账户还没有学员，可在概览页添加",
    sub: (n: string, cur: string, prev: string) => `${n} · ${cur} 对比 ${prev} · 根据游戏与点名自动计算`,
    noData: "本月尚无数据。在“游戏”菜单中玩大脑训练游戏或跟老师上课后，报告会自动生成",
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function ReportPage({ searchParams }: PageProps<"/[lang]/app/report">) {
  const l = await getLocale();
  const t = T[l];
  const sp = await searchParams;
  const { supabase } = await requireUser();
  const { kids, current } = await getFamily(supabase, typeof sp.child === "string" ? sp.child : undefined);
  if (!current) return <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.noKids} />;

  const months = lastMonths(nowMs(), 6);
  const { rounds, calls, groups } = await loadSixIData(supabase, current.id, `${months[0]}-01T00:00:00+07:00`);
  const byMonth = months.map((m) => ({ month: m, ...computeSixI(rounds, calls, m, l, groups) }));
  const cur = byMonth[5];
  const prev = byMonth[4];
  const hasData = SIX_KEYS.some((k) => cur.scores[k] != null);

  return (
    <>
      <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.sub(current.nickname, fmtMonth(cur.month, l), fmtMonth(prev.month, l))}>
        <ChildSwitcher kids={kids} current={current} base="/app/report" />
      </PageHead>

      {!hasData && <p className="panel rounded-3xl border-[#FDA85A]/30 text-soft">{t.noData}</p>}

      <div className="reveal">
        <SixIReport byMonth={byMonth} nickname={current.nickname} l={l} dark />
      </div>
    </>
  );
}
