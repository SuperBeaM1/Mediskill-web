import type { AgeGroup } from "./format";
import { bkkParts } from "./format";
import type { Locale } from "./i18n";

/**
 * Daily missions: 2 are done by playing in the app (read from game_sessions),
 * 1 off-screen mission rotates by day and is ticked by the learner.
 * Stars: 1 per mission + 2 bonus when all 3 are done. Streak: consecutive days with ≥1 mission.
 */
export type Mission = { code: string; title: string; detail: string; kind: "breath" | "brain" | "offscreen" };

type Task = { code: string } & Record<Locale, [title: string, detail: string]>;

const KID_TASKS: Task[] = [
  {
    code: "tidy_desk",
    th: ["จัดโต๊ะ จัดใจ", "เก็บโต๊ะให้เรียบร้อยก่อนเริ่มทำการบ้านหรือเล่น"],
    en: ["Tidy desk, tidy mind", "Clear your desk before homework or play"],
    zh: ["整理桌面，整理心情", "写作业或玩耍前先把桌面收拾整齐"],
  },
  {
    code: "tidy_toys",
    th: ["เก็บของเข้าที่ 5 นาที", "เลือกของ 5 ชิ้นแล้วเก็บเข้าที่ให้ครบ"],
    en: ["5-minute put-away", "Pick 5 things and put each one back in its place"],
    zh: ["5 分钟物归原位", "挑 5 样东西，全部放回原处"],
  },
  {
    code: "listen",
    th: ["หูไว ใจนิ่ง", "หลับตาฟังเสียงรอบตัว 1 นาที แล้วเล่าให้คนที่บ้านฟังว่าได้ยินอะไร"],
    en: ["Sharp ears, calm mind", "Close your eyes and listen for 1 minute, then tell your family what you heard"],
    zh: ["耳朵灵，心安静", "闭眼聆听周围声音 1 分钟，再告诉家人你听到了什么"],
  },
  {
    code: "mandala",
    th: ["ระบายสีอย่างจดจ่อ", "ระบายสีหรือวาดรูปให้เสร็จ 1 ภาพโดยไม่ลุกไปไหน"],
    en: ["Focused colouring", "Finish colouring or drawing one picture without getting up"],
    zh: ["专注涂色", "不离开座位，完成一幅涂色或绘画"],
  },
  {
    code: "help_home",
    th: ["ช่วยงานบ้าน 1 อย่าง", "ทำให้เสร็จอย่างตั้งใจตั้งแต่ต้นจนจบ"],
    en: ["Help with one chore", "Do it carefully from start to finish"],
    zh: ["帮忙做一件家务", "从头到尾认真做完"],
  },
];
const ADULT_TASKS: Task[] = [
  {
    code: "tidy_desk",
    th: ["จัดโต๊ะก่อนเริ่มงาน", "เก็บของที่ไม่ใช้ออกจากโต๊ะ ให้เหลือแค่สิ่งที่ต้องใช้"],
    en: ["Tidy your desk before work", "Clear off everything except what you need"],
    zh: ["开工前整理桌面", "移走不用的东西，只留下需要的"],
  },
  {
    code: "deep_work",
    th: ["จดจ่อ 25 นาที", "ทำงานหรืออ่านหนังสืออย่างเดียว 25 นาที โดยไม่เช็กมือถือ"],
    en: ["25 minutes of focus", "Work or read on one thing for 25 minutes without checking your phone"],
    zh: ["专注 25 分钟", "只做一件事或只读书 25 分钟，不看手机"],
  },
  {
    code: "slow_walk",
    th: ["เดินช้าอย่างมีสติ", "เดินช้า ๆ 5 นาที รับรู้เท้าที่สัมผัสพื้นทุกก้าว"],
    en: ["Mindful slow walk", "Walk slowly for 5 minutes, feeling each step touch the ground"],
    zh: ["正念慢走", "慢走 5 分钟，感受每一步脚踩地面"],
  },
  {
    code: "gratitude",
    th: ["ขอบคุณ 3 อย่าง", "จดสิ่งที่รู้สึกขอบคุณวันนี้ 3 อย่าง"],
    en: ["Three thank-yous", "Write down 3 things you're grateful for today"],
    zh: ["感恩三件事", "写下今天感恩的 3 件事"],
  },
  {
    code: "mindful_meal",
    th: ["กินอย่างมีสติ", "กินข้าว 1 มื้อโดยไม่ดูจอ"],
    en: ["Mindful meal", "Eat one meal without a screen"],
    zh: ["正念用餐", "吃一顿饭时不看屏幕"],
  },
];

const IN_APP: Record<Locale, { breath: [string, string]; brain: [string, string] }> = {
  th: {
    breath: ["ฝึกหายใจ 4-4", "ฝึก Breathing Bubble อย่างน้อย 2 รอบหายใจ แล้วกดบันทึก"],
    brain: ["เล่นเกมฝึกสมอง 2 รอบ", "Memory Sequence, Go/No-Go หรือ Stroop ก็ได้"],
  },
  en: {
    breath: ["4-4 breathing", "Do Breathing Bubble for at least 2 breaths, then tap save"],
    brain: ["Play 2 brain-game rounds", "Memory Sequence, Go/No-Go or Stroop"],
  },
  zh: {
    breath: ["4-4 呼吸练习", "做 Breathing Bubble 至少 2 次呼吸，然后点保存"],
    brain: ["玩 2 轮大脑训练游戏", "Memory Sequence、Go/No-Go 或 Stroop 均可"],
  },
};

const isKid = (g: AgeGroup) => g === "seed" || g === "sprout" || g === "tree";

/** The 3 missions of a Bangkok day ("YYYY-MM-DD"). */
export function missionsFor(day: string, group: AgeGroup, l: Locale): Mission[] {
  const tasks = isKid(group) ? KID_TASKS : ADULT_TASKS;
  const n = Math.floor(Date.parse(`${day}T00:00:00Z`) / 864e5);
  const task = tasks[((n % tasks.length) + tasks.length) % tasks.length];
  const [title, detail] = task[l];
  const t = IN_APP[l];
  return [
    { code: "breath", title: t.breath[0], detail: t.breath[1], kind: "breath" },
    { code: "brain", title: t.brain[0], detail: t.brain[1], kind: "brain" },
    { code: task.code, title, detail, kind: "offscreen" },
  ];
}

export type DayStat = { day: string; done: string[]; stars: number };

/** Per-day completion from game rounds and ticked off-screen missions. */
export function dayStats(days: string[], rounds: { created_at: string; code: string }[], checks: { day: string; code: string }[], group: AgeGroup): DayStat[] {
  return days.map((day) => {
    const today = rounds.filter((r) => bkkParts(new Date(r.created_at)).key === day);
    const ms = missionsFor(day, group, "th");
    const done = ms
      .filter((m) =>
        m.kind === "breath"
          ? today.some((r) => r.code === "breathing_bubble")
          : m.kind === "brain"
            ? today.filter((r) => r.code !== "breathing_bubble").length >= 2
            : checks.some((c) => c.day === day && c.code === m.code),
      )
      .map((m) => m.code);
    return { day, done, stars: done.length + (done.length === ms.length ? 2 : 0) };
  });
}

/** Consecutive days with at least one mission, ending today (or yesterday if today is still empty). */
export function streakOf(stats: DayStat[]) {
  const s = [...stats].reverse(); // newest first; stats must be consecutive days ending today
  let i = s[0]?.done.length ? 0 : 1;
  let n = 0;
  while (i < s.length && s[i].done.length) {
    n++;
    i++;
  }
  return n;
}

export const BADGES: [string, Record<Locale, string>, (streak: number, stars: number) => boolean][] = [
  ["first", { th: "ภารกิจแรก", en: "First mission", zh: "第一个任务" }, (_, st) => st >= 1],
  ["streak3", { th: "ต่อเนื่อง 3 วัน", en: "3-day streak", zh: "连续 3 天" }, (s) => s >= 3],
  ["streak7", { th: "ต่อเนื่อง 7 วัน", en: "7-day streak", zh: "连续 7 天" }, (s) => s >= 7],
  ["stars50", { th: "สะสม 50 ดาว", en: "50 stars", zh: "累计 50 颗星" }, (_, st) => st >= 50],
  ["streak30", { th: "ต่อเนื่อง 30 วัน", en: "30-day streak", zh: "连续 30 天" }, (s) => s >= 30],
  ["stars200", { th: "สะสม 200 ดาว", en: "200 stars", zh: "累计 200 颗星" }, (_, st) => st >= 200],
];

/** Bangkok day keys, oldest first, `count` days ending at `now`. */
export function lastDays(now: number, count: number) {
  return Array.from({ length: count }, (_, i) => bkkParts(new Date(now - (count - 1 - i) * 864e5)).key);
}
