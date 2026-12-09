import Link from "next/link";
import { PageHead } from "@/components/ChildSwitcher";
import { AGE_GROUP_LABEL, bkkParts, fmtDate, fmtTime, nowMs, type AgeGroup } from "@/lib/format";
import { dict, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireTeacher } from "@/lib/supabase/server";

type Cls = {
  id: string;
  title: string;
  room: string | null;
  age_group: AgeGroup;
  course: { name: string } | null;
  enrollments: { status: string; child: { id: string; nickname: string } | null }[];
  class_sessions: { id: string; session_no: number; topic: string; starts_at: string; ends_at: string }[];
};

const T = dict({
  th: {
    hello: (n: string) => `สวัสดี ครู${n}`,
    classes: (n: number) => `ดูแล ${n} คลาส`,
    noClasses: "ยังไม่มีคลาสที่ได้รับมอบหมาย แอดมินเป็นคนมอบคลาสให้ครู",
    today: "วันนี้", noToday: "วันนี้ไม่มีคาบสอน",
    week: "7 วันข้างหน้า", noWeek: "ไม่มีคาบสอนในสัปดาห์นี้",
    mine: "คลาสของฉัน",
    stats: (s: number, d: number, n: number) => `ผู้เรียน ${s} คน · สอนไปแล้ว ${d}/${n} คาบ`,
    session: (n: number, topic: string) => `คาบ ${n} · ${topic}`,
    rollCall: "เช็กชื่อ",
    learners: "ผู้เรียน (กดเพื่อดูรายงาน 6-I)",
  },
  en: {
    hello: (n: string) => `Hello, ${n}`,
    classes: (n: number) => `Teaching ${n} classes`,
    noClasses: "No classes assigned yet. An admin assigns classes to teachers",
    today: "Today", noToday: "No sessions today",
    week: "Next 7 days", noWeek: "No sessions this week",
    mine: "My classes",
    stats: (s: number, d: number, n: number) => `${s} learners · ${d}/${n} sessions taught`,
    session: (n: number, topic: string) => `Session ${n} · ${topic}`,
    rollCall: "Roll call",
    learners: "Learners (tap for the 6-I report)",
  },
  zh: {
    hello: (n: string) => `${n} 老师，您好`,
    classes: (n: number) => `负责 ${n} 个班级`,
    noClasses: "尚未分配班级，班级由管理员分配给老师",
    today: "今天", noToday: "今天没有课",
    week: "未来 7 天", noWeek: "本周没有课",
    mine: "我的班级",
    stats: (s: number, d: number, n: number) => `学员 ${s} 人 · 已上 ${d}/${n} 节`,
    session: (n: number, topic: string) => `第 ${n} 节 · ${topic}`,
    rollCall: "点名",
    learners: "学员（点击查看 6-I 报告）",
  },
});
type Text = (typeof T)["th"];

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export default async function TeacherHome() {
  const l = await getLocale();
  const t = T[l];
  const { supabase, user, name } = await requireTeacher();
  const { data } = await supabase
    .from("classes")
    .select("id, title, room, age_group, course:courses(name), enrollments(status, child:children(id, nickname)), class_sessions(id, session_no, topic, starts_at, ends_at)")
    .eq("teacher_id", user.id)
    .order("title");
  const classes = (data ?? []) as unknown as Cls[];

  const now = nowMs();
  const todayKey = bkkParts(new Date(now)).key;
  const weekEnd = now + 7 * 864e5;
  const sessions = classes
    .flatMap((c) => c.class_sessions.map((s) => ({ ...s, cls: c })))
    .filter((s) => Date.parse(s.ends_at) > now - 864e5 && Date.parse(s.starts_at) < weekEnd)
    .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at));
  const today = sessions.filter((s) => bkkParts(new Date(s.starts_at)).key === todayKey);
  const later = sessions.filter((s) => bkkParts(new Date(s.starts_at)).key > todayKey);

  return (
    <>
      <PageHead title={t.hello(name.split(" ")[0])} sub={classes.length ? t.classes(classes.length) : t.noClasses} />

      <section className="panel" aria-labelledby="h-today">
        <h2 id="h-today" className="text-lg font-semibold">{t.today}</h2>
        {today.length === 0 ? <p className="hint">{t.noToday}</p> : <SessionList items={today} t={t} l={l} />}
      </section>

      <section className="panel" aria-labelledby="h-week">
        <h2 id="h-week" className="text-lg font-semibold">{t.week}</h2>
        {later.length === 0 ? <p className="hint">{t.noWeek}</p> : <SessionList items={later} t={t} l={l} />}
      </section>

      {classes.length > 0 && (
        <section aria-labelledby="h-classes" className="grid gap-3">
          <h2 id="h-classes" className="text-lg font-semibold">{t.mine}</h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {classes.map((c) => {
              const active = c.enrollments.filter((e) => e.status !== "cancelled");
              const seats = active.length;
              const learners = active
                .flatMap((e) => (e.child ? [e.child] : []))
                .sort((a, b) => a.nickname.localeCompare(b.nickname, l));
              const done = c.class_sessions.filter((s) => Date.parse(s.starts_at) <= now).length;
              return (
                <article key={c.id} className="rounded-xl border border-line bg-surface p-5">
                  <span className="text-sm font-medium text-orange">{c.course?.name}</span>
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <p className="hint">{AGE_GROUP_LABEL[l][c.age_group]}{c.room ? ` · ${c.room}` : ""}</p>
                  <p className="mt-2 text-[0.9375rem]">{t.stats(seats, done, c.class_sessions.length)}</p>
                  {learners.length > 0 && (
                    <div className="mt-3 grid gap-2 border-t border-dashed border-line pt-3">
                      <span className="hint">{t.learners}</span>
                      <ul className="flex flex-wrap gap-2">
                        {learners.map((k) => (
                          <li key={k.id}>
                            <Link
                              href={`/teacher/learners/${k.id}`}
                              className="inline-flex min-h-9 items-center rounded-full border border-line px-3 text-sm text-ink no-underline transition hover:border-brand hover:bg-brand-tint"
                            >
                              {k.nickname}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}

function SessionList({ items, t, l }: { items: (Cls["class_sessions"][number] & { cls: Cls })[]; t: Text; l: Locale }) {
  return (
    <ul className="grid gap-2">
      {items.map((s) => (
        <li key={s.id}>
          <Link
            href={`/teacher/sessions/${s.id}`}
            className="grid grid-cols-[84px_1fr_auto] items-center gap-3 rounded-[10px] border border-line px-3.5 py-3 no-underline transition hover:border-brand hover:bg-brand-tint"
          >
            <span className="text-sm tabular-nums">
              <b className="block font-medium text-ink">{fmtTime(s.starts_at, l)}</b>
              <span className="text-soft">{fmtDate(s.starts_at, l)}</span>
            </span>
            <span className="min-w-0">
              <b className="block truncate font-medium text-ink">{s.cls.title}</b>
              <span className="hint block truncate">{t.session(s.session_no, s.topic)}{s.cls.room ? ` · ${s.cls.room}` : ""}</span>
            </span>
            <span className="text-sm font-medium text-brand">{t.rollCall}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
