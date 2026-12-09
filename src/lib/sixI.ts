import type { SupabaseClient } from "@supabase/supabase-js";
import { bkkParts } from "./format";
import type { Locale } from "./i18n";

/**
 * 6-I scores (0–100) computed live from game rounds and teacher roll call.
 * A dimension is null when there is not enough data that month.
 *
 * IQ  memory span: average of the 3 best Memory Sequence spans, span 1 → 0, span 9 → 100
 * EF  average accuracy of Go/No-Go and Stroop rounds
 * EQ  average of teacher focus score (present sessions) and breathing practice (1 min = 10, max 100)
 * AQ  bounce-back: share of rounds below the learner's best that were followed by another try the same day
 * MQ  discipline: days practised this month, 20 days = 100
 * SQ  average of the teacher's group activity scores (sq_group_scores) that month;
 *     months without any fall back to participation: share of recorded class sessions attended
 *     (provisional, waiting for the academic team to confirm)
 */
export const SIX_KEYS = ["iq", "ef", "eq", "aq", "mq", "sq"] as const;
export type SixKey = (typeof SIX_KEYS)[number];
export type SixScores = Record<SixKey, number | null>;

export const SIX_LABEL: Record<Locale, Record<SixKey, string>> = {
  th: {
    iq: "ความจำและตรรกะ",
    ef: "ควบคุมตนเองและต้านสิ่งรบกวน",
    eq: "จดจ่อและคุมอารมณ์",
    aq: "ลุกขึ้นใหม่หลังพลาด",
    mq: "วินัยในการฝึก",
    sq: "เข้าร่วมกิจกรรมกลุ่ม",
  },
  en: {
    iq: "Memory and logic",
    ef: "Self-control and resisting distraction",
    eq: "Focus and emotional control",
    aq: "Bouncing back after mistakes",
    mq: "Practice discipline",
    sq: "Group participation",
  },
  zh: {
    iq: "记忆与逻辑",
    ef: "自我控制与抗干扰",
    eq: "专注与情绪管理",
    aq: "失误后重新振作",
    mq: "练习自律",
    sq: "参与团体活动",
  },
};

type BasisText = {
  iq: (span: string, n: number) => string;
  iqNone: string;
  ef: (acc: number, n: number) => string;
  efNone: string;
  eqFocus: (n: number) => string;
  eqBreath: (min: number) => string;
  eqNone: string;
  aq: (chances: number, retries: number) => string;
  aqNone: string;
  mq: (days: number) => string;
  mqNone: string;
  sq: (present: number, total: number) => string;
  sqGroup: (avg: number, n: number) => string;
  sqNone: string;
};

const BASIS: Record<Locale, BasisText> = {
  th: {
    iq: (s, n) => `จำลำดับได้ยาวสุดเฉลี่ย ${s} ช่อง (Memory Sequence ${n} รอบที่ดีที่สุด)`,
    iqNone: "ยังไม่ได้เล่น Memory Sequence เดือนนี้",
    ef: (a, n) => `แม่นยำเฉลี่ย ${a}% จาก Go/No-Go และ Stroop ${n} รอบ`,
    efNone: "ยังไม่ได้เล่น Go/No-Go หรือ Stroop เดือนนี้",
    eqFocus: (n) => `ครูให้คะแนนจดจ่อเฉลี่ย ${n}`,
    eqBreath: (m) => `ฝึกหายใจ ${m} นาที`,
    eqNone: "ยังไม่มีคะแนนจดจ่อจากครูหรือการฝึกหายใจ",
    aq: (c, r) => `ทำได้ต่ำกว่าสถิติตัวเอง ${c} ครั้ง และลองใหม่ทันที ${r} ครั้ง`,
    aqNone: "ข้อมูลยังไม่พอ ต้องเล่นซ้ำหลายรอบก่อน",
    mq: (d) => `ฝึก ${d} วันในเดือนนี้ (เป้าหมาย 20 วัน)`,
    mqNone: "ยังไม่ได้ฝึกเดือนนี้",
    sq: (p, t) => `เข้าเรียน ${p} จาก ${t} คาบที่ครูเช็กชื่อแล้ว (ยังไม่มีคะแนนกิจกรรมกลุ่มจากครู)`,
    sqGroup: (a, n) => `ครูให้คะแนนกิจกรรมกลุ่มเฉลี่ย ${a} จาก ${n} คาบ`,
    sqNone: "ยังไม่มีการเช็กชื่อในคลาส",
  },
  en: {
    iq: (s, n) => `Average longest sequence of ${s} pads (best ${n} Memory Sequence rounds)`,
    iqNone: "No Memory Sequence played this month",
    ef: (a, n) => `Average accuracy ${a}% over ${n} Go/No-Go and Stroop rounds`,
    efNone: "No Go/No-Go or Stroop played this month",
    eqFocus: (n) => `Teacher focus score averages ${n}`,
    eqBreath: (m) => `${m} min of breathing practice`,
    eqNone: "No teacher focus score or breathing practice yet",
    aq: (c, r) => `Scored below personal best ${c} times and retried right away ${r} times`,
    aqNone: "Not enough data yet; needs several repeat rounds",
    mq: (d) => `Practised ${d} days this month (goal: 20 days)`,
    mqNone: "No practice this month yet",
    sq: (p, t) => `Attended ${p} of ${t} sessions with roll call (no group activity score from the teacher yet)`,
    sqGroup: (a, n) => `Teacher group activity score averages ${a} over ${n} session(s)`,
    sqNone: "No class roll call yet",
  },
  zh: {
    iq: (s, n) => `平均最长记住 ${s} 格（Memory Sequence 最佳 ${n} 轮）`,
    iqNone: "本月尚未玩 Memory Sequence",
    ef: (a, n) => `Go/No-Go 与 Stroop 共 ${n} 轮，平均准确率 ${a}%`,
    efNone: "本月尚未玩 Go/No-Go 或 Stroop",
    eqFocus: (n) => `老师专注评分平均 ${n}`,
    eqBreath: (m) => `呼吸练习 ${m} 分钟`,
    eqNone: "尚无老师专注评分或呼吸练习记录",
    aq: (c, r) => `${c} 次低于个人最佳，其中 ${r} 次立即重试`,
    aqNone: "数据不足，需要多玩几轮",
    mq: (d) => `本月练习 ${d} 天（目标 20 天）`,
    mqNone: "本月尚未练习",
    sq: (p, t) => `已点名的 ${t} 节课中出席 ${p} 节（老师尚未评团体活动分）`,
    sqGroup: (a, n) => `老师团体活动评分平均 ${a}（共 ${n} 节课）`,
    sqNone: "课堂尚未点名",
  },
};

export type GameRound = { created_at: string; score: number; accuracy: number | null; duration_s: number; code: string };
export type RollCall = { present: boolean; focus_score: number | null; starts_at: string };
/** One teacher SQ score from a group activity, dated by its class session. */
export type GroupScore = { score: number; starts_at: string };
export type SixBasis = Record<SixKey, string>;

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
export const monthKeyOf = (iso: string) => bkkParts(new Date(iso)).key.slice(0, 7);

/** Bangkok month keys ("YYYY-MM"), oldest first, ending with the month of `now`. */
export function lastMonths(now: number, count: number) {
  const { y, m } = bkkParts(new Date(now));
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - (count - 1 - i), 1));
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  });
}

export function computeSixI(
  rounds: GameRound[],
  calls: RollCall[],
  month: string,
  l: Locale,
  groups: GroupScore[] = [],
): { scores: SixScores; basis: SixBasis } {
  const t = BASIS[l];
  const g = rounds.filter((r) => monthKeyOf(r.created_at) === month).sort((a, b) => a.created_at.localeCompare(b.created_at));
  const c = calls.filter((r) => monthKeyOf(r.starts_at) === month);

  const spans = g.filter((r) => r.code === "memory_sequence").map((r) => r.score).sort((a, b) => b - a).slice(0, 3);
  const span = avg(spans);
  const iq = span == null ? null : clamp(((span - 1) / 8) * 100);

  const accs = g.filter((r) => (r.code === "go_no_go" || r.code === "stroop") && r.accuracy != null).map((r) => Number(r.accuracy));
  const ef = accs.length ? clamp(avg(accs)!) : null;

  const focus = avg(c.filter((r) => r.present && r.focus_score != null).map((r) => r.focus_score!));
  const breathMin = g.filter((r) => r.code === "breathing_bubble").reduce((a, r) => a + r.duration_s, 0) / 60;
  const eqParts = [focus, breathMin > 0 ? Math.min(100, breathMin * 10) : null].filter((x): x is number => x != null);
  const eq = eqParts.length ? clamp(avg(eqParts)!) : null;

  // AQ: after a round below the personal best, did they try that game again the same day?
  const best = new Map<string, number>();
  let chances = 0;
  let retries = 0;
  g.forEach((r, i) => {
    const b = best.get(r.code);
    if (b != null && r.score < b) {
      chances++;
      const day = bkkParts(new Date(r.created_at)).key;
      if (g.slice(i + 1).some((n) => n.code === r.code && bkkParts(new Date(n.created_at)).key === day)) retries++;
    }
    best.set(r.code, Math.max(b ?? 0, r.score));
  });
  const aq = chances >= 2 ? clamp((retries / chances) * 100) : null;

  const days = new Set(g.map((r) => bkkParts(new Date(r.created_at)).key)).size;
  const mq = days ? clamp(days * 5) : null;

  const present = c.filter((r) => r.present).length;
  const gs = groups.filter((r) => monthKeyOf(r.starts_at) === month).map((r) => r.score);
  const groupAvg = avg(gs);
  const sq = groupAvg != null ? clamp(groupAvg) : c.length ? clamp((present / c.length) * 100) : null;

  return {
    scores: { iq, ef, eq, aq, mq, sq },
    basis: {
      iq: spans.length ? t.iq(span!.toFixed(1), spans.length) : t.iqNone,
      ef: accs.length ? t.ef(Math.round(avg(accs)!), accs.length) : t.efNone,
      eq: eqParts.length
        ? [focus != null ? t.eqFocus(Math.round(focus)) : null, breathMin > 0 ? t.eqBreath(Math.round(breathMin)) : null].filter(Boolean).join(" · ")
        : t.eqNone,
      aq: chances >= 2 ? t.aq(chances, retries) : t.aqNone,
      mq: days ? t.mq(days) : t.mqNone,
      sq: groupAvg != null ? t.sqGroup(Math.round(groupAvg), gs.length) : c.length ? t.sq(present, c.length) : t.sqNone,
    },
  };
}

/** Loads the rounds, roll calls and SQ scores a learner's 6-I needs, from `fromIso` onward (RLS-scoped). */
export async function loadSixIData(supabase: SupabaseClient, childId: string, fromIso: string) {
  const [{ data: g }, { data: a }, { data: q }] = await Promise.all([
    supabase
      .from("game_sessions")
      .select("created_at, score, accuracy, duration_s, game:games(code)")
      .eq("child_id", childId)
      .gte("created_at", fromIso)
      .order("created_at"),
    supabase.from("attendance").select("present, focus_score, session:class_sessions(starts_at)").eq("child_id", childId),
    supabase.from("sq_group_scores").select("score, session:class_sessions(starts_at)").eq("child_id", childId),
  ]);
  const rounds: GameRound[] = ((g ?? []) as unknown as { created_at: string; score: number; accuracy: number | null; duration_s: number; game: { code: string } | null }[])
    .map((r) => ({ created_at: r.created_at, score: r.score, accuracy: r.accuracy, duration_s: r.duration_s, code: r.game?.code ?? "" }));
  const calls: RollCall[] = ((a ?? []) as unknown as { present: boolean; focus_score: number | null; session: { starts_at: string } | null }[])
    .filter((r) => r.session && r.session.starts_at >= fromIso)
    .map((r) => ({ present: r.present, focus_score: r.focus_score, starts_at: r.session!.starts_at }));
  const groups: GroupScore[] = ((q ?? []) as unknown as { score: number; session: { starts_at: string } | null }[])
    .filter((r) => r.session && r.session.starts_at >= fromIso)
    .map((r) => ({ score: r.score, starts_at: r.session!.starts_at }));
  return { rounds, calls, groups };
}
