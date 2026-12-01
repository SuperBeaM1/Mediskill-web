import type { Metadata } from "next";
import Link from "next/link";
import { GameHub } from "@/components/games/GameHub";
import { PageHero, SectionHead } from "@/components/SectionHead";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "เกมฝึกสมาธิ",
    desc: "ลองเล่นเกมฝึกสมาธิของ MeditSkill ฟรี: Breathing Bubble, Memory Sequence, Go/No-Go และ Color-Word Stroop",
    eyebrow: "ลองเล่นฟรี",
    hero: "เกมฝึกสมาธิ เล่นวันละ 15–20 นาที",
    heroText: "แต่ละเกมฝึกทักษะคนละด้านในรายงาน 6-I ลองเล่นได้เลยตรงนี้ หน้านี้ไม่บันทึกคะแนน",
    keep: "อยากเก็บคะแนนเข้ารายงานของคุณ?",
    keepLink: "เข้าสู่ระบบแล้วเล่นในแอป",
    gymEyebrow: "The Digital Brain Gym",
    gymTitle: "เล่นแบบปรับความยากตามช่วงวัย",
    gymText: "เลือกช่วงวัยได้ 6 กลุ่ม ตั้งแต่ 4 ขวบถึงผู้สูงอายุ มีเกมใหม่ Pattern Next (หาภาพถัดไป) ให้ลองก่อนใคร",
    gymCta: "เปิด Brain Gym",
    soonTitle: "เกมที่กำลังจะมา",
    soonText: "เปิดให้นักเรียนในระบบก่อน",
    soonSkills: ["MQ · EF การวางแผน", "EF จดจ่อต่อเนื่อง", "IQ ตรรกะ", "Creative Focus"],
    soon: "เร็ว ๆ นี้",
    years: (a: string) => `${a} ปี`,
    designEyebrow: "ออกแบบให้ทุกวัย",
    designTitle: "ออกแบบให้เล่นพอดี ไม่ติดจอ",
    designCta: "สมัครแล้วเล่นในระบบ",
    rules: [
      "รอบละ 2–3 นาที และตั้งเวลาเล่นสูงสุดต่อวันได้",
      "ไม่มีโฆษณา ไม่มีการซื้อในเกม",
      "ไม่มีกระดานคะแนนแข่งกับคนแปลกหน้า แข่งกับตัวเองเมื่อวาน",
      "ความยากปรับเองอัตโนมัติ ถูก 3 ครั้งติดยากขึ้น ผิด 2 ครั้งติดง่ายลง",
    ],
  },
  en: {
    title: "Focus games",
    desc: "Try MeditSkill's focus games for free: Breathing Bubble, Memory Sequence, Go/No-Go and Color-Word Stroop",
    eyebrow: "Play free",
    hero: "Focus games, 15–20 minutes a day",
    heroText: "Each game trains a different area of the 6-I report. Try them right here. This page doesn't save scores.",
    keep: "Want your scores in your report?",
    keepLink: "Log in and play in the app",
    gymEyebrow: "The Digital Brain Gym",
    gymTitle: "Play with difficulty matched to your age",
    gymText: "Pick from 6 age groups, from age 4 to seniors, and try the new Pattern Next game first",
    gymCta: "Open Brain Gym",
    soonTitle: "Coming soon",
    soonText: "Available to enrolled learners first",
    soonSkills: ["MQ · EF planning", "EF sustained focus", "IQ logic", "Creative Focus"],
    soon: "Coming soon",
    years: (a: string) => `${a} yrs`,
    designEyebrow: "Designed for every age",
    designTitle: "Designed for just enough play, not screen addiction",
    designCta: "Sign up and play in the app",
    rules: [
      "2–3 minutes per round, with a daily maximum you can set",
      "No ads and no in-game purchases",
      "No leaderboards against strangers. Compete with yesterday's you",
      "Difficulty adapts automatically: 3 right in a row gets harder, 2 wrong in a row gets easier",
    ],
  },
  zh: {
    title: "专注力游戏",
    desc: "免费试玩 MeditSkill 专注力游戏：Breathing Bubble、Memory Sequence、Go/No-Go 和 Color-Word Stroop",
    eyebrow: "免费试玩",
    hero: "专注力游戏，每天 15–20 分钟",
    heroText: "每款游戏训练 6-I 报告中的不同维度。可以直接在这里试玩，本页不保存分数。",
    keep: "想把分数记入你的报告？",
    keepLink: "登录后在 App 中玩",
    gymEyebrow: "The Digital Brain Gym",
    gymTitle: "按年龄段调整难度来玩",
    gymText: "可选 6 个年龄段，从 4 岁到长者，还能抢先试玩新游戏 Pattern Next（找出下一个图案）",
    gymCta: "打开 Brain Gym",
    soonTitle: "即将推出",
    soonText: "优先向在读学员开放",
    soonSkills: ["MQ · EF 规划能力", "EF 持续专注", "IQ 逻辑", "Creative Focus"],
    soon: "即将推出",
    years: (a: string) => `${a} 岁`,
    designEyebrow: "为各年龄段设计",
    designTitle: "适度游戏，不沉迷屏幕",
    designCta: "注册后在系统中玩",
    rules: [
      "每轮 2–3 分钟，可设定每日最长游戏时间",
      "无广告，无游戏内购买",
      "没有与陌生人比拼的排行榜，只和昨天的自己比",
      "难度自动调整：连对 3 次变难，连错 2 次变简单",
    ],
  },
});

const SOON = [["Tidy Room", "5+"], ["Focus Fish", "8+"], ["Pattern Next", "8+"], ["Code a Robot", "11+"]] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

export default async function GamesPage() {
  const t = T[await getLocale()];
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <PageHero eyebrow={t.eyebrow} title={t.hero} text={t.heroText}>
          <p className="mt-4 text-[0.9375rem]">
            {t.keep}{" "}
            <Link href="/app/games" className="font-medium text-brand">{t.keepLink}</Link>
          </p>
        </PageHero>
        <GameHub />

        <section className="pt-14">
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <span className="eyebrow">{t.gymEyebrow}</span>
              <h2 className="mt-3.5 text-[clamp(22px,2.6vw,28px)] font-semibold">{t.gymTitle}</h2>
              <p className="mt-2 text-soft">{t.gymText}</p>
            </div>
            {/* Static site in public/brain-gym, not a Next route, so a plain <a> rather than next/link. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/brain-gym/index.html" className="btn-primary shrink-0">{t.gymCta}</a>
          </div>
        </section>

        <section className="py-14">
          <SectionHead title={t.soonTitle} text={t.soonText} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOON.map(([name, age], i) => (
              <article key={name} className="panel">
                <span className="pill-wait w-fit">{t.soon}</span>
                <h3 className="text-lg font-semibold">{name}</h3>
                <p className="hint">{t.soonSkills[i]} · {t.years(age)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pb-6">
          <div className="grid gap-6 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[.8fr_1.2fr] md:p-8">
            <div>
              <span className="eyebrow">{t.designEyebrow}</span>
              <h2 className="mt-3.5 text-[clamp(22px,2.6vw,28px)] font-semibold">{t.designTitle}</h2>
              <Link href="/register" className="btn-primary mt-5">{t.designCta}</Link>
            </div>
            <ul className="grid gap-3">
              {t.rules.map((r) => (
                <li key={r} className="flex gap-3 text-[0.9375rem]">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
