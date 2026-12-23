import type { Metadata } from "next";
import Link from "next/link";
import { APP_KICKER, ChildSwitcher, PageHead } from "@/components/ChildSwitcher";
import { Badge, Check, MissionFx } from "@/components/MissionFx";
import { StatTile } from "@/components/StatTile";
import { getFamily } from "@/lib/data";
import { DOW, nowMs } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { BADGES, dayStats, lastDays, missionsFor, streakOf } from "@/lib/missions";
import { requireUser } from "@/lib/supabase/server";
import { toggleMission } from "../actions";

const T = dict({
  th: {
    title: "ภารกิจประจำวัน",
    noKids: "ยังไม่มีผู้เรียนในบัญชีนี้ เพิ่มได้ที่หน้าภาพรวม",
    of: (n: string) => `ภารกิจของ${n}`,
    sub: (s: number) => `ทำครบ 3 ภารกิจวันนี้ ได้ ${s} ดาว`,
    streak: "วันต่อเนื่อง", keep: "ทำภารกิจวันนี้ ให้ไฟติด!", today: "ดาววันนี้", total: "ดาวสะสม",
    todayTitle: "ภารกิจวันนี้",
    undo: "ยกเลิก (ยังไม่ได้ทำ)", done: "ทำแล้ว", completed: "สำเร็จแล้ว", breath: "ไปฝึกหายใจ", play: "ไปเล่นเกม",
    bonus: "ครบ 3 ภารกิจแล้ว รับโบนัส +2 ดาว เก่งมาก!",
    goal: "เป้าหมายวันนี้", great: "เก่งมาก!", allDone: "ทำครบ 3 ภารกิจวันนี้แล้ว", bonusStars: "+2 ดาวโบนัส", streakN: (n: number) => `ไฟติดต่อเนื่อง ${n} วัน`, streakTitle: "วันต่อเนื่อง!", keepGoing: "ทำภารกิจทุกวัน อย่าให้ไฟดับนะ", newBadge: "ได้เหรียญใหม่!", next: "ไปต่อเลย",
    week: "7 วันล่าสุด", badges: "เหรียญรางวัล", got: "ได้แล้ว", notYet: "ยังไม่ได้",
  },
  en: {
    title: "Daily missions",
    noKids: "No learners on this account yet. Add one on the Overview page",
    of: (n: string) => `${n}'s missions`,
    sub: (s: number) => `Finish all 3 missions today to earn ${s} stars`,
    streak: "Day streak", keep: "Do a mission to light it!", today: "Stars today", total: "Total stars",
    todayTitle: "Today's missions",
    undo: "Undo (not done yet)", done: "Done", completed: "Completed", breath: "Go breathe", play: "Go play",
    bonus: "All 3 missions done: +2 bonus stars. Great job!",
    goal: "Today's goal", great: "Amazing!", allDone: "All 3 missions done today", bonusStars: "+2 bonus stars", streakN: (n: number) => `${n}-day streak`, streakTitle: "day streak!", keepGoing: "Do a mission every day to keep the flame alive", newBadge: "New badge!", next: "Continue",
    week: "Last 7 days", badges: "Badges", got: "Earned", notYet: "Not yet earned",
  },
  zh: {
    title: "每日任务",
    noKids: "此账户还没有学员，可在概览页添加",
    of: (n: string) => `${n} 的任务`,
    sub: (s: number) => `今天完成全部 3 个任务可获得 ${s} 颗星`,
    streak: "连续天数", keep: "完成今日任务点亮火焰！", today: "今日星星", total: "累计星星",
    todayTitle: "今日任务",
    undo: "取消（还没做）", done: "已完成", completed: "已完成", breath: "去练呼吸", play: "去玩游戏",
    bonus: "3 个任务全部完成，奖励 +2 颗星，太棒了！",
    goal: "今日目标", great: "太棒了！", allDone: "今天的 3 个任务全部完成", bonusStars: "+2 颗奖励星", streakN: (n: number) => `连续 ${n} 天`, streakTitle: "天连续！", keepGoing: "每天完成任务，别让火焰熄灭", newBadge: "获得新奖章！", next: "继续",
    week: "最近 7 天", badges: "奖章", got: "已获得", notYet: "未获得",
  },
});

function Star({ on, className = "size-5" }: { on: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z"
        fill={on ? "#F5A800" : "none"}
        stroke={on ? "#F5A800" : "var(--line)"}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Three-layer flame: red-orange outer tongue lit from the base, gold middle, cream core, and a small highlight.
    The same gradient id on every copy is fine: the definitions are identical. */
function Flame({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="flame-g" cx="12" cy="19" r="15" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFC93D" />
          <stop offset=".45" stopColor="#FF8A1F" />
          <stop offset=".85" stopColor="#F2461F" />
        </radialGradient>
      </defs>
      <path d="M12 1.6c.7 2.7 2.6 4.1 4.1 5.8 1.7 1.9 3.2 3.9 3.2 7a7.3 7.3 0 0 1-14.6 0c0-2.7 1.3-4.7 2.8-6.2.2 1.9 1.1 3.1 2.3 3.7-.4-3.7.3-7.3 2.2-10.3z" fill="url(#flame-g)" />
      <path d="M12.2 8.8c1.4 2 4.1 3.5 4.1 6.6a4.3 4.3 0 0 1-8.6 0c0-1.6.8-2.8 1.7-3.7.2 1.2.9 1.9 1.6 2.3-.2-2.1.2-3.8 1.2-5.2z" fill="#FFC43D" />
      <path d="M12 13.9c.9 1.3 2.4 2.2 2.4 3.9a2.4 2.4 0 0 1-4.8 0c0-1.6 1.2-2.6 2.4-3.9z" fill="#FFF4CC" />
      <path d="M7.6 12.2c-.7 1.1-1 2.2-1 3.4" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity=".55" />
    </svg>
  );
}

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function MissionsPage({ searchParams }: PageProps<"/[lang]/app/missions">) {
  const l = await getLocale();
  const t = T[l];
  const sp = await searchParams;
  const { supabase } = await requireUser();
  const { kids, current } = await getFamily(supabase, typeof sp.child === "string" ? sp.child : undefined);
  if (!current) return <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.noKids} />;

  const days = lastDays(nowMs(), 365);
  const from = `${days[0]}T00:00:00+07:00`;
  const [{ data: g }, { data: c }] = await Promise.all([
    supabase.from("game_sessions").select("created_at, game:games(code)").eq("child_id", current.id).gte("created_at", from),
    supabase.from("mission_checks").select("day, code").eq("child_id", current.id).gte("day", days[0]),
  ]);
  const rounds = ((g ?? []) as unknown as { created_at: string; game: { code: string } | null }[]).map((r) => ({ created_at: r.created_at, code: r.game?.code ?? "" }));
  const stats = dayStats(days, rounds, (c ?? []) as { day: string; code: string }[], current.age_group);

  const today = stats[stats.length - 1];
  const missions = missionsFor(today.day, current.age_group, l);
  const streak = streakOf(stats);
  const totalStars = stats.reduce((a, d) => a + d.stars, 0);
  const week = stats.slice(-7);
  const q = `?child=${current.id}`;
  const gotBadges = BADGES.filter(([, , test]) => test(streak, totalStars)).map(([id, label]) => ({ id, label: label[l] }));

  return (
    <>
      <PageHead kicker={APP_KICKER[l]} title={t.of(current.nickname)} sub={t.sub(3 + 2)}>
        <ChildSwitcher kids={kids} current={current} base="/app/missions" />
      </PageHead>

      <div className="reveal-group grid grid-cols-3 gap-3 sm:gap-5">
        <StatTile value={streak} label={t.streak} icon={<Flame />} flame lit={today.done.length > 0} note={today.done.length ? undefined : t.keep} partyId={current.id} day={today.day} />
        <StatTile value={today.stars} label={t.today} fx="stars-today" icon={<Star on className="size-8" />} />
        <StatTile value={totalStars} label={t.total} icon={<Star on className="size-8" />} />
      </div>

      <section className="reveal grid gap-4" aria-labelledby="h-today">
        <h2 id="h-today" className="text-[clamp(24px,2.6vw,34px)] font-bold">{t.todayTitle} <span className="text-base font-normal text-soft">({today.done.length}/3)</span></h2>
        {/* Daily goal bar: segments draw in on scroll, and slide full as missions are ticked */}
        <div role="progressbar" aria-label={t.goal} aria-valuemin={0} aria-valuemax={3} aria-valuenow={today.done.length} className={`flex gap-2 transition ${today.done.length === 3 ? "drop-shadow-[0_0_12px_#FF8319]" : ""}`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-3.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <span className={`draw-x block h-full origin-left rounded-full bg-[linear-gradient(90deg,#FFC94D,#FF8319)] transition-transform duration-700 ${i < today.done.length ? "scale-x-100" : "scale-x-0"}`} style={{ animationDelay: `${0.3 + i * 0.25}s` }} />
            </span>
          ))}
        </div>
        <ol className="reveal-group grid gap-4 md:grid-cols-3">
          {missions.map((m, i) => {
            const done = today.done.includes(m.code);
            return (
              <li key={m.code} data-mission={m.code} className={`flex flex-col gap-4 rounded-3xl border-2 p-6 transition duration-300 ${done ? "border-[#FDA85A] bg-[#FDA85A]/10 shadow-[0_0_44px_-14px_#FF8319]" : "border-line bg-surface hover:-translate-y-1 hover:border-[#FDA85A]/50"}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`grid size-12 place-items-center rounded-2xl font-display text-xl font-bold ${done ? "bg-[linear-gradient(160deg,#FFBA77,#FF8319)] text-[#2a1600] shadow-[0_0_24px_-4px_#FF8319]" : "bg-[#FDA85A]/12 text-[#FDA85A]"}`} aria-hidden="true">
                    {done ? <Check /> : i + 1}
                  </span>
                  <span data-star><Star on={done} className="size-7" /></span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{m.title}</h3>
                  <p className="text-[0.9375rem] text-soft">{m.detail}</p>
                </div>
                <div className="mt-auto">
                  {m.kind === "offscreen" ? (
                    <form action={toggleMission}>
                      <input type="hidden" name="child_id" value={current.id} />
                      <input type="hidden" name="code" value={m.code} />
                      <input type="hidden" name="done" value={done ? "1" : "0"} />
                      <button className={`${done ? "btn-ghost" : "btn-primary"} w-full`}>{done ? t.undo : t.done}</button>
                    </form>
                  ) : done ? (
                    <p className="font-display text-lg font-semibold text-[#FDA85A]">✓ {t.completed}</p>
                  ) : (
                    <Link href={`/app/games${q}`} className="btn-primary w-full">{m.kind === "breath" ? t.breath : t.play}</Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        {today.done.length === 3 && (
          <p role="status" className="animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.2,1)_backwards] rounded-2xl bg-[linear-gradient(90deg,#FFC94D,#FF8319)] px-5 py-4 text-center font-display text-xl font-bold text-[#2a1600] shadow-[0_18px_50px_-18px_#FF8319]">⭐ {t.bonus}</p>
        )}
      </section>

      <div className="reveal-group grid gap-5 lg:grid-cols-2">
        <section className="panel rounded-3xl" aria-labelledby="h-week">
          <h2 id="h-week" className="text-lg font-semibold">{t.week}</h2>
          <ol className="grid grid-cols-7 gap-1.5 text-center">
            {week.map((d, i) => (
              <li key={d.day} className={`grid justify-items-center gap-1 rounded-2xl py-3 ${d.done.length ? "bg-[#FDA85A]/15 ring-1 ring-[#FDA85A]/40" : "bg-mute"} ${i === 6 ? "outline-2 outline-offset-2 outline-[#FDA85A]/60" : ""}`}>
                <span className="text-xs text-soft">{DOW[l][new Date(`${d.day}T00:00:00Z`).getUTCDay()]}</span>
                {d.done.length ? (
                  <span className="fire-in" style={{ "--i": i } as React.CSSProperties}>
                    <Flame className="size-6" />
                  </span>
                ) : (
                  <span className="opacity-30 grayscale">
                    <Flame className="size-6" />
                  </span>
                )}
                <b className="text-sm tabular-nums">{d.stars}</b>
              </li>
            ))}
          </ol>
        </section>

        <section className="panel rounded-3xl" aria-labelledby="h-badge">
          <h2 id="h-badge" className="text-lg font-semibold">{t.badges}</h2>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3">
            {BADGES.map(([id, label, test]) => {
              const got = test(streak, totalStars);
              return (
                <li key={id} className={`grid justify-items-center gap-1.5 rounded-[10px] p-2.5 text-center ${got ? "" : "opacity-70"}`}>
                  {/* Same badge as the new-badge scene; not yet earned = the same badge in grey */}
                  <Badge id={id} locked={!got} className={`w-16 transition duration-300 ${got ? "drop-shadow-[0_6px_14px_rgb(0_0_0/.35)] hover:-translate-y-1 hover:scale-105" : ""}`} />
                  <span className="text-xs font-medium">{label[l]}</span>
                  <span className="sr-only">{got ? t.got : t.notYet}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <MissionFx childId={current.id} day={today.day} done={today.done} badges={gotBadges} streak={streak}
        week={week.map((d) => ({ label: DOW[l][new Date(`${d.day}T00:00:00Z`).getUTCDay()], on: d.done.length > 0 }))}
        t={{ great: t.great, allDone: t.allDone, bonus: t.bonusStars, streak: t.streakN(streak), streakTitle: t.streakTitle, keepGoing: t.keepGoing, newBadge: t.newBadge, next: t.next }}
      />
    </>
  );
}
