import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ChildSwitcher";
import { AGE_GROUP_LABEL, fmtDate, fmtTime, nowMs, type AgeGroup } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { assignTeacher } from "../actions";

type Cls = {
  id: string;
  title: string;
  room: string | null;
  capacity: number;
  teacher_id: string | null;
  age_group: AgeGroup;
  course: { name: string; sessions: number } | null;
  enrollments: { status: string }[];
  class_sessions: { session_no: number; topic: string; starts_at: string }[];
};

const T = dict({
  th: {
    title: "คลาสเรียน",
    sub: (n: number) => `${n} คลาส · นับเฉพาะที่นั่งของคนที่ยังไม่ยกเลิก`,
    create: "+ สร้างคลาส", none: "ยังไม่มีคลาส", seats: "ที่นั่ง", full: " เต็ม",
    booked: (s: number, c: number) => `จองแล้ว ${s} จาก ${c} ที่นั่ง`,
    paid: (a: number, p: number) => `ชำระแล้ว ${a} · รอชำระ ${p}`,
    done: (d: number, n: number) => `เรียนไปแล้ว ${d}/${n} คาบ`,
    next: "คาบถัดไป:", session: (n: number, topic: string) => `คาบ ${n} ${topic}`, noNext: "ไม่มีคาบที่จะถึง",
    teacherOf: (c: string) => `ครูประจำคลาส ${c}`, noTeacher: "ยังไม่มีครู", teacher: (n: string) => `ครู${n}`, assign: "มอบหมาย",
  },
  en: {
    title: "Classes",
    sub: (n: number) => `${n} classes · seats count only non-cancelled enrolments`,
    create: "+ Create class", none: "No classes yet", seats: "Seats", full: " full",
    booked: (s: number, c: number) => `${s} of ${c} seats booked`,
    paid: (a: number, p: number) => `${a} paid · ${p} unpaid`,
    done: (d: number, n: number) => `${d}/${n} sessions done`,
    next: "Next session:", session: (n: number, topic: string) => `Session ${n} ${topic}`, noNext: "No upcoming sessions",
    teacherOf: (c: string) => `Teacher for ${c}`, noTeacher: "No teacher yet", teacher: (n: string) => n, assign: "Assign",
  },
  zh: {
    title: "班级",
    sub: (n: number) => `${n} 个班级 · 座位只计算未取消的报名`,
    create: "+ 创建班级", none: "还没有班级", seats: "座位", full: " 已满",
    booked: (s: number, c: number) => `已预订 ${s}/${c} 个座位`,
    paid: (a: number, p: number) => `已付款 ${a} · 待付款 ${p}`,
    done: (d: number, n: number) => `已上 ${d}/${n} 节`,
    next: "下一节课：", session: (n: number, topic: string) => `第 ${n} 节 ${topic}`, noNext: "暂无即将开始的课",
    teacherOf: (c: string) => `${c} 的班级老师`, noTeacher: "尚未指派老师", teacher: (n: string) => `${n} 老师`, assign: "指派",
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function ClassesPage() {
  const l = await getLocale();
  const t = T[l];
  const { supabase } = await requireAdmin();
  const { data: teachers } = await supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).order("full_name");
  const { data } = await supabase
    .from("classes")
    .select("id, title, room, capacity, teacher_id, age_group, course:courses(name, sessions), enrollments(status), class_sessions(session_no, topic, starts_at)")
    .order("title");
  const classes = (data ?? []) as unknown as Cls[];
  const now = nowMs();

  return (
    <>
      <PageHead title={t.title} sub={t.sub(classes.length)}>
        <Link href="/admin/classes/new" className="btn-primary">{t.create}</Link>
      </PageHead>
      {classes.length === 0 && <p className="panel hint">{t.none}</p>}
      <div className="grid gap-4 xl:grid-cols-3 md:grid-cols-2">
        {classes.map((c) => {
          const seats = c.enrollments.filter((e) => e.status !== "cancelled").length;
          const active = c.enrollments.filter((e) => e.status === "active").length;
          const sessions = [...c.class_sessions].sort((a, b) => a.session_no - b.session_no);
          const next = sessions.find((s) => Date.parse(s.starts_at) > now);
          const done = sessions.filter((s) => Date.parse(s.starts_at) <= now).length;
          const full = seats >= c.capacity;
          return (
            <article key={c.id} className="panel">
              <div>
                <span className="text-sm font-medium text-orange">{c.course?.name ?? "–"}</span>
                <h2 className="text-lg font-semibold">{c.title}</h2>
                <span className="hint">{AGE_GROUP_LABEL[l][c.age_group]}{c.room ? ` · ${c.room}` : ""}</span>
              </div>
              <div>
                <div className="flex items-baseline justify-between text-sm">
                  <span>{t.seats}</span>
                  <b className={`tabular-nums ${full ? "text-coral" : ""}`}>{seats}/{c.capacity}{full ? t.full : ""}</b>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-mute" role="img" aria-label={t.booked(seats, c.capacity)}>
                  <span className={`block h-full rounded-full ${full ? "bg-coral" : "bg-brand"}`} style={{ width: `${Math.min((seats / c.capacity) * 100, 100)}%` }} />
                </div>
                <span className="hint">{t.paid(active, seats - active)}</span>
              </div>
              <p className="border-t border-dashed border-line pt-3 text-[0.9375rem]">
                <span className="text-soft">{t.done(done, sessions.length || c.course?.sessions || 0)}</span>
                <br />
                {next ? (
                  <>{t.next} <b className="font-medium">{fmtDate(next.starts_at, l)} {fmtTime(next.starts_at, l)}</b> · {t.session(next.session_no, next.topic)}</>
                ) : (
                  t.noNext
                )}
              </p>
              <form action={assignTeacher} className="flex gap-2 border-t border-dashed border-line pt-3">
                <input type="hidden" name="class_id" value={c.id} />
                <label htmlFor={`t-${c.id}`} className="sr-only">{t.teacherOf(c.title)}</label>
                <select id={`t-${c.id}`} name="teacher_id" defaultValue={c.teacher_id ?? ""} className="input min-h-11 flex-1">
                  <option value="">{t.noTeacher}</option>
                  {(teachers ?? []).map((x) => (
                    <option key={x.id} value={x.id}>{t.teacher(x.full_name)}</option>
                  ))}
                </select>
                <button className="btn-ghost min-h-11">{t.assign}</button>
              </form>
            </article>
          );
        })}
      </div>
    </>
  );
}
