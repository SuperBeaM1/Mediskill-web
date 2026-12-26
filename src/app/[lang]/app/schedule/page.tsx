import type { Metadata } from "next";
import Link from "next/link";
import { APP_KICKER, ChildSwitcher, PageHead } from "@/components/ChildSwitcher";
import { getEnrollment, getFamily, getSessions, type SessionRow } from "@/lib/data";
import { DOW, bkkParts, fmtDate, fmtMonthLong, fmtTime, nowMs } from "@/lib/format";
import { dict, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireUser } from "@/lib/supabase/server";
import { cancelLeave, requestLeave } from "../actions";

const HOUR = 3600e3;

const T = dict({
  th: {
    title: "ตารางเรียน",
    noKids: "ยังไม่มีผู้เรียนในบัญชีนี้ เพิ่มได้ที่หน้าภาพรวม",
    notEnrolled: (n: string) => `${n}ยังไม่ได้ลงทะเบียนรอบเรียน`,
    pickHere: "เลือกรอบเรียนได้ที่หน้าภาพรวม",
    pick: "เลือกรอบเรียน",
    prev: "เดือนก่อน", next: "เดือนถัดไป",
    present: "มาเรียน", absent: "ขาด", upcoming: "คาบที่จะถึง", leaveReq: "แจ้งลา", leave: "ลา", waiting: "รอเช็กชื่อ",
    upTitle: "คาบที่กำลังจะมาถึง",
    upHint: "แจ้งลาได้ก่อนเรียน 24 ชม.",
    noUp: "ไม่มีคาบที่จะถึงในรอบนี้",
    session: (n: number, topic: string) => `คาบ ${n} · ${topic}`,
    leaveDone: "แจ้งลาแล้ว",
    askLeave: "แจ้งลา",
    cancelLeave: "ยกเลิกลา",
    tooLate: "ใกล้เวลาเรียนแล้ว",
    makeup: "เรียนชดเชย",
    makeupHave: (n: string, c: number) => `${n}มีสิทธิ์เรียนชดเชย ${c} คาบ ทีมดูแลผู้ปกครองจะติดต่อนัดรอบชดเชยทาง LINE`,
    makeupHow: "แจ้งลาล่วงหน้า 24 ชม. ได้สิทธิ์เรียนชดเชย ทีมดูแลผู้ปกครองจะติดต่อนัดรอบให้",
  },
  en: {
    title: "Schedule",
    noKids: "No learners on this account yet. Add one on the Overview page",
    notEnrolled: (n: string) => `${n} isn't enrolled in a class yet`,
    pickHere: "Choose a class on the Overview page",
    pick: "Choose a class",
    prev: "Previous month", next: "Next month",
    present: "Present", absent: "Absent", upcoming: "Upcoming", leaveReq: "Leave requested", leave: "Leave", waiting: "Awaiting roll call",
    upTitle: "Upcoming sessions",
    upHint: "Request leave at least 24 hrs before class",
    noUp: "No upcoming sessions in this class",
    session: (n: number, topic: string) => `Session ${n} · ${topic}`,
    leaveDone: "Leave requested",
    askLeave: "Request leave",
    cancelLeave: "Cancel leave",
    tooLate: "Too close to class",
    makeup: "Make-up classes",
    makeupHave: (n: string, c: number) => `${n} is entitled to ${c} make-up session(s). Our parent-care team will contact you on LINE to arrange them`,
    makeupHow: "Request leave 24 hrs ahead to get a make-up session. Our parent-care team will arrange it with you",
  },
  zh: {
    title: "课表",
    noKids: "此账户还没有学员，可在概览页添加",
    notEnrolled: (n: string) => `${n} 尚未报名班级`,
    pickHere: "可在概览页选择班级",
    pick: "选择班级",
    prev: "上个月", next: "下个月",
    present: "出席", absent: "缺席", upcoming: "即将上课", leaveReq: "已请假", leave: "请假", waiting: "待点名",
    upTitle: "即将开始的课",
    upHint: "须在上课前 24 小时请假",
    noUp: "本期没有即将开始的课",
    session: (n: number, topic: string) => `第 ${n} 节 · ${topic}`,
    leaveDone: "已请假",
    askLeave: "请假",
    cancelLeave: "取消请假",
    tooLate: "临近上课",
    makeup: "补课",
    makeupHave: (n: string, c: number) => `${n} 可补课 ${c} 节，家长服务团队会通过 LINE 联系您安排补课时间`,
    makeupHow: "提前 24 小时请假即可获得补课资格，家长服务团队会为您安排",
  },
});
type Text = (typeof T)["th"];

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function SchedulePage({ searchParams }: PageProps<"/[lang]/app/schedule">) {
  const l = await getLocale();
  const t = T[l];
  const sp = await searchParams;
  const { supabase } = await requireUser();
  const { kids, current } = await getFamily(supabase, typeof sp.child === "string" ? sp.child : undefined);
  if (!current) return <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.noKids} />;

  const enrollment = await getEnrollment(supabase, current.id);
  const today = bkkParts(new Date());
  const m = typeof sp.m === "string" && /^\d{4}-\d{2}$/.test(sp.m) ? sp.m : today.key.slice(0, 7);
  const [y, mo] = m.split("-").map(Number);

  const head = (
    <PageHead kicker={APP_KICKER[l]} title={t.title} sub={enrollment ? `${enrollment.class.title} · ${enrollment.class.room ?? ""}` : t.notEnrolled(current.nickname)}>
      <ChildSwitcher kids={kids} current={current} base="/app/schedule" />
    </PageHead>
  );
  if (!enrollment) {
    return (
      <>
        {head}
        <section className="panel">
          <p>{t.pickHere}</p>
          <Link href={`/app?child=${current.id}`} className="btn-primary justify-self-start">{t.pick}</Link>
        </section>
      </>
    );
  }

  const sessions = await getSessions(supabase, enrollment.class.id, current.id);
  const now = nowMs();
  const upcoming = sessions.filter((s) => new Date(s.starts_at).getTime() > now).slice(0, 4);
  const byDay = new Map<string, SessionRow[]>();
  for (const s of sessions) {
    const k = bkkParts(new Date(s.starts_at)).key;
    byDay.set(k, [...(byDay.get(k) ?? []), s]);
  }
  const leaves = sessions.filter((s) => s.leave && new Date(s.starts_at).getTime() > now).length;

  const first = new Date(Date.UTC(y, mo - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7; // Monday-first
  const daysIn = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const shift = (d: number) => {
    const x = new Date(Date.UTC(y, mo - 1 + d, 1));
    return `${x.getUTCFullYear()}-${String(x.getUTCMonth() + 1).padStart(2, "0")}`;
  };
  const q = (month: string) => `/app/schedule?child=${current.id}&m=${month}`;
  const mondayFirst = [...DOW[l].slice(1), DOW[l][0]];

  return (
    <>
      {head}
      <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <section className="panel" aria-labelledby="h-cal">
          <div className="flex items-center justify-between gap-3">
            <Link href={q(shift(-1))} className="btn-ghost min-h-10 px-3" aria-label={t.prev}>‹</Link>
            <h2 id="h-cal" className="text-lg font-semibold">{fmtMonthLong(m, l)}</h2>
            <Link href={q(shift(1))} className="btn-ghost min-h-10 px-3" aria-label={t.next}>›</Link>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {mondayFirst.map((d) => (
              <div key={d} className="text-center text-xs text-soft">{d}</div>
            ))}
            {Array.from({ length: offset }, (_, i) => <div key={`e${i}`} />)}
            {Array.from({ length: daysIn }, (_, i) => {
              const d = i + 1;
              const key = `${m}-${String(d).padStart(2, "0")}`;
              const isToday = key === today.key;
              return (
                <div key={key} className={`flex min-h-12 min-w-0 flex-col justify-between gap-1 rounded-lg border p-1 text-[0.8125rem] tabular-nums sm:min-h-[60px] sm:p-1.5 ${isToday ? "border-2 border-ink font-semibold" : "border-line"} ${key < today.key ? "text-soft" : ""}`}>
                  <span>{d}</span>
                  {byDay.get(key)?.map((s) => <DayTag key={s.id} s={s} now={now} t={t} l={l} />)}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-4 text-[0.8125rem] text-soft">
            <span><i className="mr-1.5 inline-block size-3 rounded bg-brand-tint align-[-1px]" />{t.present}</span>
            <span><i className="mr-1.5 inline-block size-3 rounded bg-coral-tint align-[-1px]" />{t.absent}</span>
            <span><i className="mr-1.5 inline-block size-3 rounded bg-brand align-[-1px]" />{t.upcoming}</span>
            <span><i className="mr-1.5 inline-block size-3 rounded bg-sun-tint align-[-1px]" />{t.leaveReq}</span>
          </div>
        </section>

        <div className="grid min-w-0 content-start gap-5">
          <section className="panel" aria-labelledby="h-up">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="h-up" className="text-lg font-semibold">{t.upTitle}</h2>
              <span className="hint">{t.upHint}</span>
            </div>
            {upcoming.length === 0 && <p className="text-soft">{t.noUp}</p>}
            <div className="grid">
              {upcoming.map((s) => {
                const canChange = new Date(s.starts_at).getTime() - now > 24 * HOUR;
                return (
                  <form key={s.id} action={s.leave ? cancelLeave : requestLeave} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-line py-2.5 text-[0.9375rem] first:border-t-0">
                    <input type="hidden" name="session_id" value={s.id} />
                    <input type="hidden" name="child_id" value={current.id} />
                    <div className="min-w-0">
                      {t.session(s.session_no, s.topic)}
                      <small className="block text-[0.8125rem] text-soft">
                        {fmtDate(s.starts_at, l)} · {fmtTime(s.starts_at, l)}–{fmtTime(s.ends_at, l)} {s.leave && <span className="pill-wait ml-1">{t.leaveDone}</span>}
                      </small>
                    </div>
                    {canChange ? (
                      <button type="submit" className="btn-ghost min-h-10 px-3.5 text-sm">{s.leave ? t.cancelLeave : t.askLeave}</button>
                    ) : (
                      <span className="hint">{t.tooLate}</span>
                    )}
                  </form>
                );
              })}
            </div>
          </section>
          <section className="panel bg-brand-tint" aria-labelledby="h-mk">
            <h2 id="h-mk" className="text-lg font-semibold">{t.makeup}</h2>
            <p className="text-[0.9375rem] text-soft">{leaves ? t.makeupHave(current.nickname, leaves) : t.makeupHow}</p>
          </section>
        </div>
      </div>
    </>
  );
}

function DayTag({ s, now, t, l }: { s: SessionRow; now: number; t: Text; l: Locale }) {
  const [cls, text] = s.leave
    ? ["bg-sun-tint text-sun", t.leave]
    : s.attendance
      ? s.attendance.present
        ? ["bg-brand-tint text-brand", t.present]
        : ["bg-coral-tint text-coral", t.absent]
      : new Date(s.starts_at).getTime() > now
        ? ["bg-brand text-brand-ink", fmtTime(s.starts_at, l)]
        : ["bg-mute text-soft", t.waiting];
  return <span className={`truncate rounded px-1 text-center text-[0.625rem] leading-normal sm:text-[0.6875rem] ${cls}`}>{text}</span>;
}
