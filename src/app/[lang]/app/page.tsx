import type { Metadata } from "next";
import Link from "next/link";
import { APP_KICKER, ChildSwitcher, PageHead } from "@/components/ChildSwitcher";
import { SixIBars } from "@/components/SixIBars";
import { getEnrollment, getFamily, getSessions, type Child } from "@/lib/data";
import { DOW, LIMIT_HINT, ageOf, bkkParts, fmtBaht, fmtDate, fmtLongDate, fmtTime, nowMs } from "@/lib/format";
import { dict, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { computeSixI, lastMonths, loadSixIData, SIX_KEYS } from "@/lib/sixI";
import { requireUser } from "@/lib/supabase/server";
import { enroll, setDailyLimit } from "./actions";
import { AddLearner } from "./AddLearner";
import { LimitForm } from "./LimitForm";

const T = dict({
  th: {
    title: "ภาพรวม",
    hello: (n: string) => `สวัสดี คุณ${n}`,
    startSub: "เริ่มจากเพิ่มผู้เรียน แล้วเลือกรอบเรียนได้เลย",
    addLearner: "เพิ่มผู้เรียน",
    addBtn: "+ เพิ่มผู้เรียน",
    editBtn: "แก้ไขข้อมูล",
    progress: (n: string, d: string) => `ความคืบหน้าของ${n} ณ ${d}`,
    pending: (c: string) => `รอยืนยันการชำระเงินสำหรับ ${c}`,
    toBilling: "ไปหน้าชำระเงิน",
    next: "คาบถัดไป",
    noNext: "ไม่มีคาบที่จะถึง",
    sessions: (a: number, t: number) => `${a}/${t} คาบ`,
    week: "เล่นเกม 7 วันล่าสุด",
    min: (n: number) => `${n} นาที`,
    goal: (n: number) => `เป้าหมายไม่เกิน ${n} นาที`,
    focus: "คะแนนจดจ่อเฉลี่ย",
    focusFrom: (n: number) => `จาก ${n} คาบที่ครูให้คะแนน`,
    focusNone: "ครูจะให้คะแนนหลังคาบแรก",
    weekTitle: "เวลาเล่นเกมฝึกสมอง 7 วันล่าสุด",
    weekSum: (s: number, a: number) => `รวม ${s} นาที · เฉลี่ย ${a} นาที/วัน`,
    limitTitle: "ตั้งเวลาเล่นต่อวัน",
    sixTitle: "รายงาน 6-I",
    sixOf: (n: string) => `คะแนน 6-I ของ${n}`,
    sixNone: "ยังไม่มีข้อมูลเดือนนี้ เล่นเกมฝึกสมองหรือเข้าเรียน แล้วคะแนนจะขึ้นอัตโนมัติ",
    sixFull: "ดูรายงาน 6-I ฉบับเต็ม",
    teacherNote: "บันทึกจากครู",
    recent: "คาบเรียนล่าสุด",
    allSchedule: "ดูตารางทั้งหมด",
    chartLabel: (n: number) => `เล่นเกม 7 วัน เกินเวลาที่ตั้ง ${n} วัน`,
    within: "ไม่เกินเวลาที่ตั้ง",
    over: "เกินเวลาที่ตั้ง",
    noPast: "ยังไม่มีคาบที่เรียนไปแล้ว",
    session: (n: number, topic: string) => `คาบ ${n} · ${topic}`,
    leave: "ลา", present: "มาเรียน", absent: "ขาด", waiting: "รอเช็กชื่อ",
    enrollTitle: (n: string) => `เลือกรอบเรียนให้${n}`,
    enrollText: (n: string) => `รอบที่เปิดสำหรับกลุ่มอายุของ${n} เลือกแล้วระบบจะสร้างรายการชำระเงินให้`,
    noClasses: "ยังไม่มีรอบเรียนที่เปิดรับ ทีมงานจะติดต่อกลับทาง LINE",
    starts: "เริ่ม",
    soon: "เร็ว ๆ นี้",
    count: (n: number) => `${n} คาบ`,
    baht: (n: string) => `${n} บาท`,
    enroll: (c: string) => `ลงทะเบียน ${c}`,
    bundle: (p: string) => `ซื้อ Bundle ระดับ 1–3 · ${p} บาท`,
  },
  en: {
    title: "Overview",
    hello: (n: string) => `Hello, ${n}`,
    startSub: "Start by adding a learner, then choose a class",
    addLearner: "Add a learner",
    addBtn: "+ Add learner",
    editBtn: "Edit details",
    progress: (n: string, d: string) => `${n}'s progress as of ${d}`,
    pending: (c: string) => `Awaiting payment confirmation for ${c}`,
    toBilling: "Go to payments",
    next: "Next session",
    noNext: "No upcoming sessions",
    sessions: (a: number, t: number) => `${a}/${t} sessions`,
    week: "Game time, last 7 days",
    min: (n: number) => `${n} min`,
    goal: (n: number) => `Goal: no more than ${n} min`,
    focus: "Average focus score",
    focusFrom: (n: number) => `From ${n} teacher-scored sessions`,
    focusNone: "The teacher scores after the first session",
    weekTitle: "Brain-game time, last 7 days",
    weekSum: (s: number, a: number) => `Total ${s} min · average ${a} min/day`,
    limitTitle: "Set daily game time",
    sixTitle: "6-I report",
    sixOf: (n: string) => `${n}'s 6-I scores`,
    sixNone: "No data this month yet. Play brain games or attend class and scores will appear automatically",
    sixFull: "See the full 6-I report",
    teacherNote: "Note from the teacher",
    recent: "Recent sessions",
    allSchedule: "See full schedule",
    chartLabel: (n: number) => `Game time over 7 days, over the limit on ${n} days`,
    within: "Within limit",
    over: "Over limit",
    noPast: "No sessions attended yet",
    session: (n: number, topic: string) => `Session ${n} · ${topic}`,
    leave: "Leave", present: "Present", absent: "Absent", waiting: "Awaiting roll call",
    enrollTitle: (n: string) => `Choose a class for ${n}`,
    enrollText: (n: string) => `Classes open for ${n}'s age group. Pick one and we'll create the payment for you`,
    noClasses: "No classes are open yet. Our team will contact you on LINE",
    starts: "Starts",
    soon: "soon",
    count: (n: number) => `${n} sessions`,
    baht: (n: string) => `${n} baht`,
    enroll: (c: string) => `Enroll in ${c}`,
    bundle: (p: string) => `Buy Bundle Level 1–3 · ${p} baht`,
  },
  zh: {
    title: "概览",
    hello: (n: string) => `${n}，您好`,
    startSub: "先添加学员，然后选择班级",
    addLearner: "添加学员",
    addBtn: "+ 添加学员",
    editBtn: "编辑资料",
    progress: (n: string, d: string) => `${n} 截至 ${d} 的进度`,
    pending: (c: string) => `${c} 等待付款确认`,
    toBilling: "前往付款页面",
    next: "下一节课",
    noNext: "暂无即将开始的课",
    sessions: (a: number, t: number) => `${a}/${t} 节`,
    week: "最近 7 天游戏时间",
    min: (n: number) => `${n} 分钟`,
    goal: (n: number) => `目标不超过 ${n} 分钟`,
    focus: "平均专注评分",
    focusFrom: (n: number) => `来自 ${n} 节老师评分的课`,
    focusNone: "老师会在第一节课后评分",
    weekTitle: "最近 7 天大脑训练游戏时间",
    weekSum: (s: number, a: number) => `共 ${s} 分钟 · 平均每天 ${a} 分钟`,
    limitTitle: "设定每日游戏时间",
    sixTitle: "6-I 报告",
    sixOf: (n: string) => `${n} 的 6-I 分数`,
    sixNone: "本月尚无数据。玩大脑训练游戏或上课后，分数会自动显示",
    sixFull: "查看完整 6-I 报告",
    teacherNote: "老师留言",
    recent: "最近的课",
    allSchedule: "查看全部课表",
    chartLabel: (n: number) => `7 天游戏时间，其中 ${n} 天超过设定`,
    within: "未超过设定",
    over: "超过设定",
    noPast: "尚无已上过的课",
    session: (n: number, topic: string) => `第 ${n} 节 · ${topic}`,
    leave: "请假", present: "出席", absent: "缺席", waiting: "待点名",
    enrollTitle: (n: string) => `为 ${n} 选择班级`,
    enrollText: (n: string) => `以下是面向 ${n} 年龄组开放的班级，选择后系统会自动生成付款单`,
    noClasses: "目前尚无开放的班级，工作人员会通过 LINE 联系您",
    starts: "开课",
    soon: "即将公布",
    count: (n: number) => `${n} 节`,
    baht: (n: string) => `${n} 泰铢`,
    enroll: (c: string) => `报名 ${c}`,
    bundle: (p: string) => `购买 Bundle Level 1–3 · ${p} 泰铢`,
  },
});
type Text = (typeof T)["th"];

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function Dashboard({ searchParams }: PageProps<"/[lang]/app">) {
  const l = await getLocale();
  const t = T[l];
  const { child } = await searchParams;
  const { supabase, user } = await requireUser();
  const [{ data: profile }, { kids, current }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).single(),
    getFamily(supabase, typeof child === "string" ? child : undefined),
  ]);
  const name = profile?.full_name?.split(" ")[0] ?? "";

  if (!current) {
    return (
      <>
        <PageHead kicker={APP_KICKER[l]} title={t.hello(name)} sub={t.startSub} />
        <section className="panel">
          <h2 className="text-lg font-semibold">{t.addLearner}</h2>
          <AddLearner first />
        </section>
      </>
    );
  }

  const enrollment = await getEnrollment(supabase, current.id);
  const head = (
    <PageHead kicker={APP_KICKER[l]} title={t.hello(name)} sub={t.progress(current.nickname, fmtLongDate(new Date(), l))}>
      <div className="flex flex-wrap items-center gap-2">
        <ChildSwitcher kids={kids} current={current} base="/app" />
        <details className="group relative">
          <summary className="btn-ghost min-h-12 list-none [&::-webkit-details-marker]:hidden">{t.editBtn}</summary>
          <div className="absolute right-0 z-20 mt-2 w-[min(92vw,460px)] rounded-xl border border-line bg-surface p-5 shadow-lg">
            <AddLearner key={current.id} child={{ id: current.id, nickname: current.nickname, age: ageOf(current.birth_year) }} />
          </div>
        </details>
        <details className="group relative">
          <summary className="btn-ghost min-h-12 list-none [&::-webkit-details-marker]:hidden">{t.addBtn}</summary>
          <div className="absolute right-0 z-20 mt-2 w-[min(92vw,460px)] rounded-xl border border-line bg-surface p-5 shadow-lg">
            <AddLearner />
          </div>
        </details>
      </div>
    </PageHead>
  );

  if (!enrollment) return <>{head}<EnrollPanel child={current} l={l} /></>;

  const since = new Date(nowMs() - 6 * 864e5);
  const [prevMonth, thisMonth] = lastMonths(nowMs(), 2);
  const [sessions, { data: games }, six] = await Promise.all([
    getSessions(supabase, enrollment.class.id, current.id),
    supabase.from("game_sessions").select("duration_s, created_at").eq("child_id", current.id).gte("created_at", new Date(since.toDateString()).toISOString()),
    loadSixIData(supabase, current.id, `${prevMonth}-01T00:00:00+07:00`),
  ]);

  const now = nowMs();
  const next = sessions.find((s) => new Date(s.starts_at).getTime() > now && !s.leave);
  const attended = sessions.filter((s) => s.attendance?.present).length;
  const total = enrollment.class.course.sessions;
  const scores = sessions.map((s) => s.attendance?.focus_score).filter((x): x is number => x != null);
  const focusAvg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;

  // minutes played per Bangkok day, last 7 days
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now - (6 - i) * 864e5);
    return { key: bkkParts(d).key, label: DOW[l][new Date(bkkParts(d).key).getUTCDay()], min: 0 };
  });
  for (const g of games ?? []) {
    const day = days.find((d) => d.key === bkkParts(new Date(g.created_at)).key);
    if (day) day.min += Math.round(g.duration_s / 60);
  }
  const weekMin = days.reduce((a, d) => a + d.min, 0);

  const cur = computeSixI(six.rounds, six.calls, thisMonth, l, six.groups).scores;
  const prev = computeSixI(six.rounds, six.calls, prevMonth, l, six.groups).scores;
  const sixRows = SIX_KEYS.some((k) => cur[k] != null)
    ? SIX_KEYS.map((k) => [k.toUpperCase(), prev[k], cur[k]] as [string, number | null, number | null])
    : null;
  const note = [...sessions].reverse().find((s) => s.attendance?.behavior_note)?.attendance?.behavior_note;

  return (
    <>
      {head}
      {enrollment.status === "pending" && (
        <p className="rounded-xl bg-sun-tint px-4 py-3 text-[0.9375rem]">
          {t.pending(enrollment.class.course.name)}{" "}
          <Link href="/app/billing" className="font-medium text-brand">{t.toBilling}</Link>
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile k={t.next} v={next ? `${fmtDate(next.starts_at, l)} ${fmtTime(next.starts_at, l)}` : t.noNext} s={next ? `${next.topic} · ${enrollment.class.room ?? ""}` : enrollment.class.title} />
        <Tile k={enrollment.class.course.name} v={t.sessions(attended, total)}>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mute">
            <span className="block h-full rounded-full bg-brand" style={{ width: `${(attended / total) * 100}%` }} />
          </div>
        </Tile>
        <Tile k={t.week} v={t.min(weekMin)} s={t.goal(current.daily_limit_min * 7)} />
        <Tile k={t.focus} v={focusAvg != null ? `${focusAvg}/100` : "–"} s={focusAvg != null ? t.focusFrom(scores.length) : t.focusNone} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <section className="panel" aria-labelledby="h-week">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="h-week" className="text-lg font-semibold">{t.weekTitle}</h2>
            <span className="hint">{t.weekSum(weekMin, Math.round(weekMin / 7))}</span>
          </div>
          <WeekChart days={days} limit={current.daily_limit_min} t={t} />
        </section>
        <section className="panel" aria-labelledby="h-set">
          <h2 id="h-set" className="text-lg font-semibold">{t.limitTitle}</h2>
          <LimitForm key={current.id} action={setDailyLimit} childId={current.id} value={current.daily_limit_min} hint={LIMIT_HINT[l][current.age_group]} />
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <section className="panel" aria-labelledby="h-6i">
          <h2 id="h-6i" className="text-lg font-semibold">{t.sixTitle}</h2>
          {sixRows ? <SixIBars rows={sixRows} label={t.sixOf(current.nickname)} /> : <p className="text-soft">{t.sixNone}</p>}
          <Link href={`/app/report?child=${current.id}`} className="text-sm font-medium text-brand">{t.sixFull}</Link>
          {note && (
            <div className="rounded-r-[10px] border-l-3 border-orange bg-warm px-4 py-3.5 text-[0.9375rem]">
              <b className="mb-1 block font-display text-sm">{t.teacherNote}</b>
              {note}
            </div>
          )}
        </section>
        <section className="panel" aria-labelledby="h-sess">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="h-sess" className="text-lg font-semibold">{t.recent}</h2>
            <Link href={`/app/schedule?child=${current.id}`} className="text-sm text-brand">{t.allSchedule}</Link>
          </div>
          <RecentSessions sessions={sessions.filter((s) => new Date(s.starts_at).getTime() < now).slice(-4).reverse()} t={t} l={l} />
        </section>
      </div>
    </>
  );
}

function Tile({ k, v, s, children }: { k: string; v: string; s?: string; children?: React.ReactNode }) {
  return (
    <div className="grid min-w-0 content-start gap-0.5 rounded-xl border border-line bg-surface px-4 py-4">
      <span className="text-[0.8125rem] text-soft">{k}</span>
      <span className="font-display text-[clamp(17px,2vw,22px)] font-semibold tabular-nums">{v}</span>
      {s && <span className="truncate text-[0.8125rem] text-soft">{s}</span>}
      {children}
    </div>
  );
}

function WeekChart({ days, limit, t }: { days: { key: string; label: string; min: number }[]; limit: number; t: Text }) {
  const max = Math.max(30, limit, ...days.map((d) => d.min));
  return (
    <div>
      <div className="relative grid h-36 grid-cols-7 items-end gap-2.5 border-b border-line" role="img" aria-label={t.chartLabel(days.filter((d) => d.min > limit).length)}>
        {days.map((d) => (
          <div key={d.key} className={`relative min-h-[3px] rounded-t-md ${d.min > limit ? "bg-sun" : "bg-brand"}`} style={{ height: `${(d.min / max) * 100}%` }}>
            <span className="absolute inset-x-0 bottom-full pb-0.5 text-center text-xs text-soft tabular-nums">{d.min || "–"}</span>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-x-0 border-t-[1.5px] border-dashed border-coral" style={{ bottom: `${(limit / max) * 100}%` }}>
          <em className="absolute right-0 bottom-0.5 bg-surface pl-1.5 text-xs text-coral not-italic">{t.min(limit)}</em>
        </div>
      </div>
      <div className="mt-1.5 grid grid-cols-7 gap-2.5 text-center text-xs text-soft">
        {days.map((d) => <span key={d.key}>{d.label}</span>)}
      </div>
      <div className="mt-3 flex gap-4 text-[0.8125rem] text-soft">
        <span><i className="mr-1.5 inline-block size-3 rounded bg-brand align-[-1px]" />{t.within}</span>
        <span><i className="mr-1.5 inline-block size-3 rounded bg-sun align-[-1px]" />{t.over}</span>
      </div>
    </div>
  );
}

function RecentSessions({ sessions, t, l }: { sessions: Awaited<ReturnType<typeof getSessions>>; t: Text; l: Locale }) {
  if (!sessions.length) return <p className="text-soft">{t.noPast}</p>;
  return (
    <div className="grid">
      {sessions.map((s) => (
        <div key={s.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-t border-line py-2.5 text-[0.9375rem] tabular-nums first:border-t-0">
          <div className="min-w-0">
            {t.session(s.session_no, s.topic)}
            <small className="block text-[0.8125rem] text-soft">{fmtDate(s.starts_at, l)}</small>
          </div>
          {s.leave ? <span className="pill-wait">{t.leave}</span> : s.attendance ? (s.attendance.present ? <span className="pill-ok">{t.present}</span> : <span className="pill-miss">{t.absent}</span>) : <span className="pill-wait">{t.waiting}</span>}
          <span className="min-w-8 text-right font-display font-semibold">{s.attendance?.focus_score ?? "–"}</span>
        </div>
      ))}
    </div>
  );
}

async function EnrollPanel({ child, l }: { child: Child; l: Locale }) {
  const t = T[l];
  const { supabase } = await requireUser();
  const [{ data }, { data: bundle }] = await Promise.all([
    supabase
      .from("classes")
      .select("id, title, room, course:courses(name, level, price, sessions), first:class_sessions(starts_at)")
      .eq("age_group", child.age_group)
      .order("starts_at", { referencedTable: "class_sessions" })
      .limit(1, { referencedTable: "class_sessions" }),
    supabase.from("packages").select("price").eq("code", "bundle_l1_l3").maybeSingle(),
  ]);
  const classes = (data ?? []) as unknown as {
    id: string; title: string; room: string | null;
    course: { name: string; level: number; price: number; sessions: number };
    first: { starts_at: string }[];
  }[];

  return (
    <section className="panel" aria-labelledby="h-enroll">
      <h2 id="h-enroll" className="text-lg font-semibold">{t.enrollTitle(child.nickname)}</h2>
      <p className="text-soft">{t.enrollText(child.nickname)}</p>
      {classes.length === 0 && <p>{t.noClasses}</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {classes.map((c) => (
          <form key={c.id} action={enroll} className="grid gap-2 rounded-xl border border-line p-4">
            <input type="hidden" name="child_id" value={child.id} />
            <input type="hidden" name="class_id" value={c.id} />
            <b className="font-display text-[1.0625rem]">{c.title}</b>
            <span className="text-[0.9375rem] text-soft">
              {t.count(c.course.sessions)} · {c.room} · {t.starts} {c.first[0] ? `${fmtDate(c.first[0].starts_at, l)} ${fmtTime(c.first[0].starts_at, l)}` : t.soon}
            </span>
            <span className="font-display text-2xl font-semibold tabular-nums">{t.baht(fmtBaht(c.course.price))}</span>
            <div className="flex flex-wrap gap-2">
              <button type="submit" className="btn-primary">{t.enroll(c.course.name.split(" ").slice(0, 2).join(" "))}</button>
              {c.course.level === 1 && bundle && (
                <button type="submit" name="bundle" value="1" className="btn-ghost">
                  {t.bundle(fmtBaht(bundle.price))}
                </button>
              )}
            </div>
          </form>
        ))}
      </div>
    </section>
  );
}
