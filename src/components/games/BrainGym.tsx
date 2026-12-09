"use client";

import { useState } from "react";
import { dict } from "@/lib/i18n";
import { useLocale } from "../LocaleProvider";

/* Game cards from the MeditSkillGame repo (public/brain-gym/index.html), in the website's own theme.
   - BrainGym (public /games): age chips + cards that open the static games in public/brain-gym with ?age=g1…g6,
     which sets each game's difficulty (public/brain-gym/js/config.js).
   - GameCards with onSelect (in-app /app/games, see GameHub): cards pick a game to play on the page so scores save. */

const AGES = ["g1", "g2", "g3", "g4", "g5", "g6"] as const;
type Age = (typeof AGES)[number];

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const GAMES = [
  { id: "memory", page: "memory", name: "Memory Sequence", pillar: "IQ/EF", icon: <><circle cx="15" cy="15" r="8" /><circle cx="33" cy="15" r="8" /><circle cx="15" cy="33" r="8" /><circle cx="33" cy="33" r="8" /></> },
  { id: "gonogo", page: "gonogo", name: "Go/No-Go", pillar: "EF/AQ", icon: <><circle cx="14" cy="24" r="10" /><path d="M9 24l4 4 7-8" /><circle cx="34" cy="24" r="10" /><path d="M29 19l10 10M39 19l-10 10" /></> },
  { id: "stroop", page: "stroop", name: "Color-Word Stroop", pillar: "EF", icon: <text x="24" y="30" textAnchor="middle" fontSize="17" fontWeight="700" fill="#2550d9" stroke="none">RED</text> },
  { id: "breathing", page: "breathing", name: "Breathing Bubble", pillar: "EQ", icon: <><circle cx="24" cy="24" r="5" /><circle cx="24" cy="24" r="11" /><circle cx="24" cy="24" r="18" /></> },
  { id: "tidy", page: "tidy", name: "Tidy Room", pillar: "MQ/EF", icon: <><rect x="8" y="21" width="32" height="19" rx="3" /><path d="M8 21l6-9h20l6 9" /></> },
  { id: "fish", page: "fish", name: "Focus Fish", pillar: "EF", icon: <><ellipse cx="21" cy="24" rx="14" ry="9" /><path d="M35 24l9-9v18z" /><circle cx="14" cy="22" r="1.6" fill="currentColor" /></> },
  { id: "pattern", page: "pattern", name: "Pattern Next", pillar: "IQ", icon: <><rect x="3" y="17" width="12" height="12" /><path d="M19 29l6-12 6 12z" /><circle cx="40" cy="23" r="6" /></> },
  { id: "robot", page: "robot", name: "Code a Robot", pillar: "Creative", icon: <><rect x="10" y="15" width="28" height="22" rx="4" /><circle cx="19" cy="26" r="3" /><circle cx="29" cy="26" r="3" /><path d="M24 15V8M20 8h8" /></> },
] as const;

export type CardId = (typeof GAMES)[number]["id"];
export const READY = GAMES.filter((g) => g.page).length;

const T = dict({
  th: {
    kicker: "ศูนย์พัฒนาทักษะสมาธิ สำหรับทุกวัย",
    title: "เกมฝึกสมอง",
    sub: (ready: number, all: number) => `เลือกช่วงวัยของผู้เล่น แล้วเลือกเกมที่อยากเล่น · เล่นได้ ${ready} จาก ${all} เกม`,
    ageLabel: "ช่วงวัยของผู้เล่น",
    ages: ["4–6 ปี", "7–9 ปี", "10–12 ปี", "13–17 ปี", "18–59 ปี", "60 ปีขึ้นไป"],
    play: "เล่นเลย →",
    playing: "กำลังเล่น",
    soon: "เร็ว ๆ นี้",
    names: { memory: "จำลำดับแสง", gonogo: "ยับยั้งชั่งใจ", stroop: "แยกแยะสีและคำ", breathing: "คุมจังหวะหายใจ", tidy: "จัดของเข้าที่", fish: "มองตามปลาตัวจริง", pattern: "หาภาพถัดไป", robot: "เขียนโค้ดสั้น ๆ" } as Record<CardId, string>,
  },
  en: {
    kicker: "Focus skills center for every age",
    title: "Brain games",
    sub: (ready: number, all: number) => `Choose the player's age group, then pick a game · ${ready} of ${all} games ready to play`,
    ageLabel: "Player's age group",
    ages: ["4–6 yrs", "7–9 yrs", "10–12 yrs", "13–17 yrs", "18–59 yrs", "60+ yrs"],
    play: "Play now →",
    playing: "Playing",
    soon: "Coming soon",
    names: { memory: "Remember the light order", gonogo: "Stop and think", stroop: "Colour vs. word", breathing: "Pace your breathing", tidy: "Put things away", fish: "Follow the real fish", pattern: "Find what comes next", robot: "Write short code" },
  },
  zh: {
    kicker: "全年龄专注力培养中心",
    title: "脑力游戏",
    sub: (ready: number, all: number) => `先选择玩家年龄段，再选择想玩的游戏 · 已开放 ${ready}/${all} 款`,
    ageLabel: "玩家年龄段",
    ages: ["4–6 岁", "7–9 岁", "10–12 岁", "13–17 岁", "18–59 岁", "60 岁以上"],
    play: "开始玩 →",
    playing: "正在玩",
    soon: "即将推出",
    names: { memory: "记住亮灯顺序", gonogo: "停下来想一想", stroop: "分辨颜色与文字", breathing: "掌握呼吸节奏", tidy: "物归原处", fish: "盯住真的鱼", pattern: "找出下一个图案", robot: "编写小程序" },
  },
});

type CardsProps =
  | { age: Age; selected?: never; onSelect?: never; playable?: never }
  | { age?: never; selected: CardId; onSelect: (id: CardId) => void; playable: readonly string[] };

/** The 8 game cards. With `age` they link to the static games; with `onSelect` they pick a game on the page
    (only the `playable` ones; the rest show "coming soon"). */
export function GameCards({ age, selected, onSelect, playable }: CardsProps) {
  const t = T[useLocale()];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:gap-4">
      {GAMES.map((g) => {
        const on = g.id === selected;
        const off = !!playable && !playable.includes(g.id);
        const body = (
          <>
            <span className="rounded-full bg-sun-tint px-3 py-0.5 text-xs font-semibold text-sun">{g.pillar}</span>
            <svg viewBox="0 0 48 48" className="my-1.5 size-12 text-orange sm:size-14" aria-hidden="true" {...ICON}>
              {g.icon}
            </svg>
            <span className="font-display font-semibold leading-snug text-ink">{g.name}</span>
            <span className="text-[0.875rem] text-soft sm:text-[0.9375rem]">{t.names[g.id]}</span>
            <span className={`mt-auto pt-1.5 text-[0.875rem] font-medium ${off ? "text-soft" : on ? "text-brand" : "text-orange"}`}>
              {off ? t.soon : on ? t.playing : t.play}
            </span>
          </>
        );
        const cls = "flex h-full flex-col items-center gap-1.5 rounded-2xl border bg-surface px-3 pt-5 pb-4 text-center no-underline transition sm:px-4";
        if (off) {
          return (
            <div key={g.id} aria-disabled="true" className={`${cls} border-line opacity-55`}>
              {body}
            </div>
          );
        }
        if (onSelect) {
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(g.id)}
              className={`${cls} cursor-pointer ${on ? "border-brand bg-brand-tint ring-1 ring-brand" : "border-line hover:border-brand"}`}
            >
              {body}
            </button>
          );
        }
        // Static pages in public/brain-gym, not Next routes, so a plain <a> rather than next/link.
        return (
          <a key={g.id} href={`/brain-gym/games/${g.page}.html?age=${age}`} className={`${cls} border-line hover:border-brand hover:shadow-sm`}>
            {body}
          </a>
        );
      })}
    </div>
  );
}

/** Public /games: heading, age chips and the cards. */
export function BrainGym() {
  const t = T[useLocale()];
  const [age, setAge] = useState<Age>("g5");

  return (
    <section className="py-12 md:py-16">
      <span className="eyebrow">{t.kicker}</span>
      <h1 className="mt-4 text-[clamp(30px,4vw,44px)] font-bold tracking-tight">{t.title}</h1>
      <p className="mt-3 max-w-[40em] text-lg text-soft">{t.sub(READY, GAMES.length)}</p>

      <p className="mt-7 text-sm font-medium text-soft" id="bg-age">{t.ageLabel}</p>
      <div className="mt-2 mb-6 flex flex-wrap gap-2" role="group" aria-labelledby="bg-age">
        {AGES.map((a, i) => (
          <button
            key={a}
            type="button"
            aria-pressed={a === age}
            onClick={() => setAge(a)}
            className={`min-h-10 cursor-pointer rounded-full border px-4 text-[0.9375rem] transition ${a === age ? "border-brand bg-brand-tint font-semibold text-brand" : "border-line bg-surface text-ink hover:border-brand"}`}
          >
            {t.ages[i]}
          </button>
        ))}
      </div>

      <GameCards age={age} />
    </section>
  );
}
