import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, YEARS } from "@/components/ChildSwitcher";
import { SixIReport } from "@/components/SixIReport";
import { AGE_GROUP_LABEL, ageOf, fmtMonth, nowMs, type AgeGroup } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { computeSixI, lastMonths, loadSixIData, SIX_KEYS } from "@/lib/sixI";
import { requireTeacher } from "@/lib/supabase/server";

const T = dict({
  th: {
    title: "รายงาน 6-I ของผู้เรียน",
    back: "← ตารางสอน",
    backSession: "← กลับไปหน้าเช็กชื่อ",
    sub: (age: string, cur: string, prev: string) => `${age} · เดือน${cur} เทียบ${prev}`,
    classes: (c: string) => `เรียนกับคุณ: ${c}`,
    scope: "คะแนนจดจ่อ การมาเรียน และคะแนนกิจกรรมกลุ่ม นับเฉพาะคาบที่คุณสอน ส่วนด้านที่มาจากเกมนับจากเกมทั้งหมดที่ผู้เรียนเล่น",
    noData: "ยังไม่มีข้อมูลเดือนนี้ เช็กชื่อและให้คะแนนในคาบเรียน หรือรอให้ผู้เรียนเล่นเกมฝึกสมอง แล้วรายงานจะขึ้นอัตโนมัติ",
  },
  en: {
    title: "Learner 6-I report",
    back: "← Teaching schedule",
    backSession: "← Back to roll call",
    sub: (age: string, cur: string, prev: string) => `${age} · ${cur} vs ${prev}`,
    classes: (c: string) => `In your class: ${c}`,
    scope: "Focus, attendance and group activity scores count only the sessions you teach. Game-based areas count every game the learner played",
    noData: "No data this month yet. Take roll call and give scores in class, or wait for the learner to play brain games, and the report will appear automatically",
  },
  zh: {
    title: "学员 6-I 报告",
    back: "← 授课表",
    backSession: "← 返回点名",
    sub: (age: string, cur: string, prev: string) => `${age} · ${cur} 对比 ${prev}`,
    classes: (c: string) => `在您的班级：${c}`,
    scope: "专注评分、出勤与团体活动评分只计算您所授的课；来自游戏的维度计算学员玩过的所有游戏",
    noData: "本月尚无数据。在课上点名并评分，或等学员玩大脑训练游戏后，报告会自动生成",
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

const UUID = /^[0-9a-f-]{36}$/i;

export default async function TeacherLearnerPage({ params, searchParams }: PageProps<"/[lang]/teacher/learners/[id]">) {
  const l = await getLocale();
  const t = T[l];
  const { id } = await params;
  const sp = await searchParams;
  if (!UUID.test(id)) notFound();
  const from = typeof sp.from === "string" && UUID.test(sp.from) ? sp.from : null;
  const { supabase, user } = await requireTeacher();

  // RLS only returns a learner to their parent, an admin, or a teacher of one of their classes.
  const [{ data: child }, { data: enr }] = await Promise.all([
    supabase.from("children").select("id, nickname, birth_year, age_group").eq("id", id).maybeSingle(),
    supabase
      .from("enrollments")
      .select("status, class:classes(title, teacher_id)")
      .eq("child_id", id)
      .neq("status", "cancelled"),
  ]);
  if (!child) notFound();
  const mine = ((enr ?? []) as unknown as { class: { title: string; teacher_id: string | null } | null }[])
    .flatMap((e) => (e.class && e.class.teacher_id === user.id ? [e.class.title] : []));

  const months = lastMonths(nowMs(), 6);
  const { rounds, calls, groups } = await loadSixIData(supabase, id, `${months[0]}-01T00:00:00+07:00`);
  const byMonth = months.map((m) => ({ month: m, ...computeSixI(rounds, calls, m, l, groups) }));
  const cur = byMonth[5];
  const prev = byMonth[4];
  const hasData = SIX_KEYS.some((k) => cur.scores[k] != null);
  const age = `${YEARS[l](ageOf(child.birth_year as number))} · ${AGE_GROUP_LABEL[l][child.age_group as AgeGroup]}`;

  return (
    <>
      <Link href={from ? `/teacher/sessions/${from}` : "/teacher"} className="text-sm text-brand">{from ? t.backSession : t.back}</Link>
      <div>
        <span className="text-sm font-medium text-orange">{t.title}</span>
        <PageHead title={child.nickname as string} sub={t.sub(age, fmtMonth(cur.month, l), fmtMonth(prev.month, l))} />
      </div>
      <div className="grid gap-1">
        {mine.length > 0 && <p className="text-[0.9375rem]">{t.classes(mine.join(", "))}</p>}
        <p className="hint">{t.scope}</p>
      </div>

      {!hasData && <p className="panel text-soft">{t.noData}</p>}

      <SixIReport byMonth={byMonth} nickname={child.nickname as string} l={l} />
    </>
  );
}
