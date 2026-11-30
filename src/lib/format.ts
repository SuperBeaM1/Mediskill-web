import { INTL_LOCALE, type Locale } from "./i18n";

export const TZ = "Asia/Bangkok";

export type AgeGroup = "seed" | "sprout" | "tree" | "teen" | "adult" | "senior";
export const AGE_GROUPS: AgeGroup[] = ["seed", "sprout", "tree", "teen", "adult", "senior"];

export const AGE_GROUP_LABEL: Record<Locale, Record<AgeGroup, string>> = {
  th: { seed: "Seed เมล็ด", sprout: "Sprout ต้นกล้า", tree: "Tree ต้นไม้", teen: "วัยรุ่น", adult: "วัยทำงาน", senior: "วัยเกษียณ" },
  en: { seed: "Seed", sprout: "Sprout", tree: "Tree", teen: "Teens", adult: "Adults", senior: "Seniors" },
  zh: { seed: "Seed 种子", sprout: "Sprout 幼苗", tree: "Tree 小树", teen: "青少年", adult: "职场人士", senior: "退休长者" },
};

/** Recommended daily game time per age group. */
export const LIMIT_HINT: Record<Locale, Record<AgeGroup, string>> = {
  th: {
    seed: "แนะนำ 10–15 นาทีสำหรับกลุ่ม Seed",
    sprout: "แนะนำ 15–20 นาทีสำหรับกลุ่ม Sprout",
    tree: "แนะนำ 15–20 นาทีสำหรับกลุ่ม Tree",
    teen: "แนะนำ 20 นาทีสำหรับวัยรุ่น",
    adult: "แนะนำ 20 นาทีสำหรับวัยทำงาน",
    senior: "แนะนำ 15–20 นาทีสำหรับวัยเกษียณ",
  },
  en: {
    seed: "10–15 minutes recommended for Seed",
    sprout: "15–20 minutes recommended for Sprout",
    tree: "15–20 minutes recommended for Tree",
    teen: "20 minutes recommended for teens",
    adult: "20 minutes recommended for adults",
    senior: "15–20 minutes recommended for seniors",
  },
  zh: {
    seed: "Seed 组建议 10–15 分钟",
    sprout: "Sprout 组建议 15–20 分钟",
    tree: "Tree 组建议 15–20 分钟",
    teen: "青少年建议 20 分钟",
    adult: "职场人士建议 20 分钟",
    senior: "退休长者建议 15–20 分钟",
  },
};

/** Short weekday names, Sunday first (index = Date#getUTCDay). */
export const DOW: Record<Locale, string[]> = {
  th: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"],
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  zh: ["日", "一", "二", "三", "四", "五", "六"],
};

export function ageOf(birthYear: number, now = new Date()) {
  return now.getFullYear() - birthYear;
}

export function ageGroupOf(age: number): AgeGroup {
  return age <= 7 ? "seed" : age <= 10 ? "sprout" : age <= 12 ? "tree" : age <= 19 ? "teen" : age <= 59 ? "adult" : "senior";
}

const cache = new Map<string, Intl.DateTimeFormat>();
function dtf(l: Locale, opts: Intl.DateTimeFormatOptions) {
  const k = l + JSON.stringify(opts);
  let f = cache.get(k);
  if (!f) cache.set(k, (f = new Intl.DateTimeFormat(INTL_LOCALE[l], { timeZone: TZ, ...opts })));
  return f;
}

export const fmtDate = (d: string | Date, l: Locale) => dtf(l, { weekday: "short", day: "numeric", month: "short" }).format(new Date(d));
export const fmtTime = (d: string | Date, l: Locale) => dtf(l, { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(d));
export const fmtLongDate = (d: string | Date, l: Locale) => dtf(l, { day: "numeric", month: "short", year: "numeric" }).format(new Date(d));
export const fmtBaht = (n: number) => n.toLocaleString("en-US");

/** "YYYY-MM" as a short month label, e.g. "พ.ย. 69", "Nov 26", "26年11月". */
export const fmtMonth = (key: string, l: Locale) =>
  new Intl.DateTimeFormat(INTL_LOCALE[l], { timeZone: "UTC", month: "short", year: "2-digit" }).format(Date.UTC(Number(key.slice(0, 4)), Number(key.slice(5)) - 1, 1));

/** "YYYY-MM" as a long month label, e.g. "พฤศจิกายน 2569", "November 2026", "2026年11月". */
export const fmtMonthLong = (key: string, l: Locale) =>
  new Intl.DateTimeFormat(INTL_LOCALE[l], { timeZone: "UTC", month: "long", year: "numeric" }).format(Date.UTC(Number(key.slice(0, 4)), Number(key.slice(5)) - 1, 1));

/** Y-M-D of a date in Bangkok time. */
export function bkkParts(d: Date) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  const [y, m, day] = p.split("-").map(Number);
  return { y, m, d: day, key: p };
}

/** Current time; kept outside components so render code stays pure for the linter. */
export const nowMs = () => Date.now();
export const rand = () => Math.random();
