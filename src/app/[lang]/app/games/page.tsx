import type { Metadata } from "next";
import { APP_KICKER, ChildSwitcher, PageHead } from "@/components/ChildSwitcher";
import { GameHub } from "@/components/games/GameHub";
import { getFamily } from "@/lib/data";
import { ageOf, bkkParts, fmtDate, fmtTime } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireUser } from "@/lib/supabase/server";
import { saveGameSession } from "./actions";

type Row = {
  id: string;
  score: number;
  level: number;
  accuracy: number | null;
  reaction_ms: number | null;
  duration_s: number;
  created_at: string;
  game: { name: string } | null;
};

const T = dict({
  th: {
    title: "เกมฝึกทักษะสมาธิ",
    noKids: "ยังไม่มีผู้เรียนในบัญชีนี้ เพิ่มได้ที่หน้าภาพรวม",
    sub: (n: string, used: number, left: number, max: number) => `${n} เล่นวันนี้ไปแล้ว ${used} นาที เหลือ ${left} จาก ${max} นาที`,
    locked: (max: number) => `ครบเวลาเล่นของวันนี้แล้ว (${max} นาที) พรุ่งนี้มาเล่นต่อนะ`,
    history: "ประวัติ 10 รอบล่าสุด",
    empty: "ยังไม่มีคะแนน เล่นจบ 1 รอบแล้วคะแนนจะขึ้นที่นี่",
    cols: ["เมื่อ", "เกม", "คะแนน", "แม่นยำ", "ความไว", "เวลา"],
    min: (n: number) => `${n} นาที`,
  },
  en: {
    title: "Focus games",
    noKids: "No learners on this account yet. Add one on the Overview page",
    sub: (n: string, used: number, left: number, max: number) => `${n} has played ${used} min today; ${left} of ${max} min left`,
    locked: (max: number) => `Today's play time is used up (${max} min). Come back tomorrow!`,
    history: "Last 10 rounds",
    empty: "No scores yet. Finish a round and it will show up here",
    cols: ["When", "Game", "Score", "Accuracy", "Speed", "Time"],
    min: (n: number) => `${n} min`,
  },
  zh: {
    title: "专注力游戏",
    noKids: "此账户还没有学员，可在概览页添加",
    sub: (n: string, used: number, left: number, max: number) => `${n} 今天已玩 ${used} 分钟，${max} 分钟中还剩 ${left} 分钟`,
    locked: (max: number) => `今天的游戏时间（${max} 分钟）已用完，明天再来吧`,
    history: "最近 10 轮记录",
    empty: "暂无分数，玩完 1 轮后分数会显示在这里",
    cols: ["时间", "游戏", "分数", "准确率", "反应速度", "时长"],
    min: (n: number) => `${n} 分钟`,
  },
});

/** Age → the static games' age group (public/brain-gym/js/config.js: g1 4–6, g2 7–9, g3 10–12, g4 13–17, g5 18–59, g6 60+). */
const staticAge = (a: number) => (a <= 6 ? "g1" : a <= 9 ? "g2" : a <= 12 ? "g3" : a <= 17 ? "g4" : a <= 59 ? "g5" : "g6");

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function AppGamesPage({ searchParams }: PageProps<"/[lang]/app/games">) {
  const l = await getLocale();
  const t = T[l];
  const sp = await searchParams;
  const { supabase } = await requireUser();
  const { kids, current } = await getFamily(supabase, typeof sp.child === "string" ? sp.child : undefined);
  if (!current) return <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.noKids} />;

  const dayStart = `${bkkParts(new Date()).key}T00:00:00+07:00`;
  const [{ data: today }, { data: recent }] = await Promise.all([
    supabase.from("game_sessions").select("duration_s").eq("child_id", current.id).gte("created_at", dayStart),
    supabase
      .from("game_sessions")
      .select("id, score, level, accuracy, reaction_ms, duration_s, created_at, game:games(name)")
      .eq("child_id", current.id)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);
  const usedMin = Math.floor((today ?? []).reduce((a, r) => a + (r.duration_s as number), 0) / 60);
  const left = Math.max(current.daily_limit_min - usedMin, 0);
  const rows = (recent ?? []) as unknown as Row[];

  async function save(run: Parameters<typeof saveGameSession>[1]) {
    "use server";
    return saveGameSession(current!.id, run);
  }

  return (
    <>
      <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.sub(current.nickname, usedMin, left, current.daily_limit_min)}>
        <ChildSwitcher kids={kids} current={current} base="/app/games" />
      </PageHead>

      <GameHub onSave={save} locked={left === 0 ? t.locked(current.daily_limit_min) : null} age={staticAge(ageOf(current.birth_year))} />

      <section className="reveal panel mt-6 rounded-3xl">
        <h2 className="text-[clamp(24px,2.6vw,34px)] font-bold">{t.history}</h2>
        {rows.length === 0 ? (
          <p className="hint">{t.empty}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-[0.9375rem] tabular-nums">
              <thead className="border-b border-line text-sm text-soft">
                <tr>
                  {t.cols.map((c, i) => (
                    <th key={c} className={`py-2 font-medium ${i < t.cols.length - 1 ? "pr-4" : ""}`}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-line transition last:border-0 hover:bg-white/[.04]">
                    <td className="py-2 pr-4 text-soft">{fmtDate(r.created_at, l)} {fmtTime(r.created_at, l)}</td>
                    <td className="py-2 pr-4">{r.game?.name ?? "–"}</td>
                    <td className="py-2 pr-4 font-display text-lg font-bold text-[#FDA85A]">{r.score}</td>
                    <td className="py-2 pr-4">{r.accuracy != null ? `${Number(r.accuracy)}%` : "–"}</td>
                    <td className="py-2 pr-4">{r.reaction_ms != null ? `${r.reaction_ms} ms` : "–"}</td>
                    <td className="py-2">{t.min(Math.ceil(r.duration_s / 60))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
