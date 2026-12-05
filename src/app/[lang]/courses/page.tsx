import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CursorGlow } from "@/components/CursorGlow";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Scrolly } from "@/components/Scrolly";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict, INTL_LOCALE } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "หลักสูตร PAC'C",
    desc: "หลักสูตรสมาธิ PAC'C จากผลการวิจัยระดับโลกจากญี่ปุ่น สำหรับทุกวัย 3 เลเวล 10–50 ชั่วโมง เรียนแบบ Hybrid ที่ศูนย์ ออนไลน์สด และฝึกที่บ้าน",
    hero: "ฝึกสมาธิ 3 เลเวล ตั้งแต่รู้จักความนิ่ง จนจดจ่อเป็นนิสัย",
    heroText: "พัฒนาจากผลการวิจัยระดับโลกจากประเทศญี่ปุ่น ฝึกได้ทุกวัย เรียนแบบ Hybrid ที่ศูนย์สัปดาห์ละครั้ง ออนไลน์สดอีกครั้ง และฝึกต่อที่บ้านด้วยเกม คาบละ 60 นาที ปรับเนื้อหาตามช่วงวัย",
    trial: "จองคลาสทดลอง",
    price: "ดูราคา",
    levelsTitle: "3 เลเวล",
    levelsText: "เริ่มจาก Level 1 ได้ทุกวัย ครูจะแนะนำเลเวลถัดไปจากรายงาน 6-I",
    levels: [
      ["10 ชม.", "10 คาบ · ประมาณ 5 สัปดาห์", "รู้จักสมองตัวเอง และสัมผัส “ความนิ่ง” ครั้งแรก", "pre-test และ post-test ด้วยเกม + แบบสังเกตของครู"],
      ["30 ชม.", "30 คาบ · ประมาณ 10–15 สัปดาห์", "ขยายความจำใช้งาน และดึงสมาธิกลับมาได้เมื่อถูกรบกวน", "คะแนนเกมรายสัปดาห์ + แบบประเมินของผู้ปกครอง"],
      ["50 ชม.", "50 คาบ · ประมาณ 6 เดือน", "สมาธิกลายเป็นนิสัยอัตโนมัติ และเป็นพี่เลี้ยงให้เพื่อนได้", "streak ในแอป, peer coaching และโปรเจกต์จบ"],
    ],
    measure: "วัดผล:",
    flowTitle: "1 คาบ 60 นาที มีอะไรบ้าง",
    flowText: "ทุกคาบฝึกครบ 4 เสาหลัก ปรับเวลาแต่ละช่วงตามอายุ",
    flow: [
      ["จัดโต๊ะ วางของ และเช็กอินอารมณ์ด้วยหน้าอีโมจิในแอป", "C · Clean"],
      ["หายใจตามแอนิเมชัน เด็กเล็กฝึก 3 นาที วัยรุ่นและผู้ใหญ่ฝึก 10 นาที", "A"],
      ["เกมฝึกสมองตามทักษะประจำคาบ", "P"],
      ["เคลื่อนไหวแล้วหยุดนิ่ง (Freeze) และเดินช้า", "A"],
      ["งานสร้างสรรค์แบบจดจ่อ เช่น วาดภาพ ต่อบล็อก Scratch หรือ Python", "C · Creative"],
      ["เล่าสิ่งที่ทำได้วันนี้ รับสติกเกอร์ และรับการบ้าน 5 นาที", "ทุกเสา"],
    ],
    minutes: (m: string) => `${m} นาที`,
    hybridTitle: "เรียนแบบ Hybrid",
    hybridText: "ตัวอย่างตาราง 1 สัปดาห์ เด็ก 5–7 ปีเรียนออนไลน์ไม่เกิน 20–30 นาทีต่อครั้ง และมีผู้ปกครองนั่งด้วย วัยอื่นเรียนได้เต็มคาบ",
    hybrid: [
      ["ที่ศูนย์ (ออนไซต์)", "เสาร์ 1 คาบ", ["วัดคลื่นสมองด้วย Muse S ตอน pre-test และ post-test", "ฝึก Seiso จัดพื้นที่จริง และ Move & Still", "กิจกรรมกลุ่ม peer coaching และงาน Monozukuri"]],
      ["ออนไลน์สด (Google Meet)", "พุธ 1 คาบ", ["ฝึกหายใจ Brain Game และ Reflect", "เช็กอินอารมณ์ และสอนเสริมกลางสัปดาห์", "ประชุมติดตามผลเดือนละครั้ง"]],
      ["ฝึกเองที่บ้าน", "5 วัน วันละ 15–20 นาที", ["เล่นเกมฝึกสมองในเว็บแอป", "ทำภารกิจที่บ้าน แล้วบันทึกผลในแอป", "ตั้งเวลาเล่นสูงสุดต่อวันได้"]],
    ] as [string, string, string[]][],
    hybridNote: "ห้องเรียนออนไลน์ใช้ลิงก์เฉพาะห้อง เปิดห้องรอ ปิดแชทส่วนตัว และบันทึกคลิปเฉพาะเมื่อผู้ปกครองยินยอม",
    l1Title: "ตัวอย่าง Level 1 ทั้ง 10 คาบ",
    l1Text: "แต่ละคาบจับคู่เกมในแอปกับกิจกรรมนอกจอ",
    cols: ["คาบ", "หัวข้อ", "เกมในแอป", "กิจกรรมนอกจอ"],
    l1: [
      ["สมองของฉันทำงานยังไง + pre-test", "ชุดเกมวัดผลเริ่มต้น", "วาดรูป “สมองของฉัน”"],
      ["ลมหายใจลูกโป่ง", "Breathing Bubble", "หายใจ 4-4"],
      ["ดูให้ดี จำให้ได้", "Memory Sequence (ง่าย)", "เกมของหายไปไหน"],
      ["หูไว ใจนิ่ง", "Sound Match", "ฟังเสียงระฆังจนเงียบ"],
      ["จัดโต๊ะ จัดใจ (Seiso)", "Tidy Room", "ภารกิจเก็บของ 5 นาที"],
      ["สีหลอกตา", "Color-Word Stroop (8+) / Shape Sort (5–7)", "Freeze dance"],
      ["หยุดก่อนคิด", "Go/No-Go", "เกม “ไซมอนบอกว่า”"],
      ["วาดอย่างจดจ่อ", "–", "ระบายสีแมนดาลา"],
      ["ช่วยเพื่อนจดจ่อ", "เล่นเป็นคู่", "สอนเพื่อนหายใจ"],
      ["post-test + ฉลองจบ", "ชุดเกมวัดผลซ้ำ", "ใบประกาศ + รายงานพัฒนาการ"],
    ],
    games: "ลองเล่นเกมฝึกสมอง",
    report: "ดูวิธีวัดผล 6-I",
  },
  en: {
    title: "PAC'C program",
    desc: "The PAC'C focus program, built on world-class research from Japan, for every age: 3 levels, 10–50 hours, hybrid learning at the center, live online and at home",
    hero: "3 levels of focus training, from first calm to focus as a habit",
    heroText: "Built on world-class research from Japan and suitable for every age. Hybrid learning: once a week at the center, once live online, plus games at home. 60-minute sessions with content adapted to each age.",
    trial: "Book a trial class",
    price: "See prices",
    levelsTitle: "3 levels",
    levelsText: "Anyone can start at Level 1. Teachers recommend the next level from the 6-I report",
    levels: [
      ["10 hrs", "10 sessions · about 5 weeks", "Get to know your brain and feel “stillness” for the first time", "Game-based pre-test and post-test + teacher observation"],
      ["30 hrs", "30 sessions · about 10–15 weeks", "Expand working memory and bring focus back after distraction", "Weekly game scores + parent assessment"],
      ["50 hrs", "50 sessions · about 6 months", "Focus becomes an automatic habit, and you can mentor others", "In-app streaks, peer coaching and a final project"],
    ],
    measure: "Measured by:",
    flowTitle: "What happens in a 60-minute session",
    flowText: "Every session covers all 4 pillars, with timings adjusted for age",
    flow: [
      ["Tidy the desk, put things away and check in your mood with an emoji in the app", "C · Clean"],
      ["Breathe along with an animation: 3 minutes for young children, 10 for teens and adults", "A"],
      ["Brain games for the session's skill", "P"],
      ["Move, then freeze, and walk slowly", "A"],
      ["Focused creative work such as drawing, Scratch blocks or Python", "C · Creative"],
      ["Share what you did today, get a sticker and a 5-minute home task", "All pillars"],
    ],
    minutes: (m: string) => `${m} min`,
    hybridTitle: "Hybrid learning",
    hybridText: "A sample week. Children aged 5–7 study online for no more than 20–30 minutes at a time with a parent present; other ages do the full session",
    hybrid: [
      ["At the center (on-site)", "1 session on Saturday", ["Brainwave measurement with Muse S at pre-test and post-test", "Real Seiso space-tidying and Move & Still", "Peer-coaching group activities and Monozukuri work"]],
      ["Live online (Google Meet)", "1 session on Wednesday", ["Breathing, Brain Game and Reflect", "Mood check-in and midweek support", "Monthly progress meeting"]],
      ["Practice at home", "5 days, 15–20 minutes a day", ["Play brain games in the web app", "Do home missions and log them in the app", "Set a daily maximum play time"]],
    ],
    hybridNote: "Online classes use a private link per class, a waiting room and no private chat. Recordings are made only with parental consent.",
    l1Title: "Sample Level 1: all 10 sessions",
    l1Text: "Each session pairs an in-app game with an off-screen activity",
    cols: ["Session", "Topic", "In-app game", "Off-screen activity"],
    l1: [
      ["How does my brain work? + pre-test", "Baseline game set", "Draw “my brain”"],
      ["Balloon breathing", "Breathing Bubble", "4-4 breathing"],
      ["Look closely, remember well", "Memory Sequence (easy)", "What's missing?"],
      ["Sharp ears, calm mind", "Sound Match", "Listen to a bell until silence"],
      ["Tidy desk, tidy mind (Seiso)", "Tidy Room", "5-minute put-away mission"],
      ["Tricky colours", "Color-Word Stroop (8+) / Shape Sort (5–7)", "Freeze dance"],
      ["Stop before you act", "Go/No-Go", "“Simon says”"],
      ["Focused drawing", "–", "Mandala colouring"],
      ["Help a friend focus", "Play in pairs", "Teach a friend to breathe"],
      ["Post-test + graduation", "Repeat game set", "Certificate + progress report"],
    ],
    games: "Try the brain games",
    report: "How 6-I is measured",
  },
  zh: {
    title: "PAC'C 课程",
    desc: "源自日本世界级研究成果的 PAC'C 专注力课程，适合各年龄段：3 个级别、10–50 小时，混合式学习（中心、线上直播、居家练习）",
    hero: "3 个级别的专注力训练，从初识宁静到专注成习惯",
    heroText: "源自日本世界级研究成果，各年龄段都适合。混合式学习：每周一次到中心上课，一次线上直播，并在家用游戏练习。每节课 60 分钟，内容按年龄调整。",
    trial: "预约体验课",
    price: "查看价格",
    levelsTitle: "3 个级别",
    levelsText: "任何年龄都可从 Level 1 开始，老师会根据 6-I 报告推荐下一级别",
    levels: [
      ["10 小时", "10 节课 · 约 5 周", "认识自己的大脑，第一次体会“宁静”", "游戏化前测与后测 + 老师观察表"],
      ["30 小时", "30 节课 · 约 10–15 周", "扩展工作记忆，被打扰后能把注意力拉回来", "每周游戏分数 + 家长评估表"],
      ["50 小时", "50 节课 · 约 6 个月", "专注成为自动习惯，并能带领同伴", "App 连续打卡、同伴互助与结业项目"],
    ],
    measure: "评估方式：",
    flowTitle: "60 分钟一节课包含什么",
    flowText: "每节课涵盖四大支柱，各环节时长按年龄调整",
    flow: [
      ["整理桌面、放好物品，并在 App 中用表情签到情绪", "C · Clean"],
      ["跟着动画呼吸：幼儿 3 分钟，青少年与成人 10 分钟", "A"],
      ["针对本节技能的大脑训练游戏", "P"],
      ["先活动再定格（Freeze），然后慢走", "A"],
      ["专注的创作活动，如绘画、Scratch 积木或 Python", "C · Creative"],
      ["分享今天的收获，领取贴纸和 5 分钟家庭作业", "全部支柱"],
    ],
    minutes: (m: string) => `${m} 分钟`,
    hybridTitle: "混合式学习",
    hybridText: "一周课表示例。5–7 岁儿童每次线上学习不超过 20–30 分钟，并需家长陪同；其他年龄可上完整节课",
    hybrid: [
      ["在中心（线下）", "周六 1 节", ["前测与后测时用 Muse S 测量脑电波", "实地练习 Seiso 空间整理与 Move & Still", "同伴互助小组活动与 Monozukuri 作品"]],
      ["线上直播（Google Meet）", "周三 1 节", ["呼吸练习、Brain Game 与 Reflect", "情绪签到与周中辅导", "每月一次进度跟进会议"]],
      ["居家自主练习", "5 天，每天 15–20 分钟", ["在网页应用中玩大脑训练游戏", "完成居家任务并在 App 中记录", "可设定每日最长游戏时间"]],
    ],
    hybridNote: "线上课堂使用每班专属链接，开启等候室，关闭私聊，仅在家长同意时录像。",
    l1Title: "Level 1 全部 10 节课示例",
    l1Text: "每节课把 App 游戏与离屏活动搭配在一起",
    cols: ["课次", "主题", "App 游戏", "离屏活动"],
    l1: [
      ["我的大脑如何运作 + 前测", "初始测评游戏组", "画出“我的大脑”"],
      ["气球呼吸", "Breathing Bubble", "4-4 呼吸"],
      ["看仔细，记清楚", "Memory Sequence（简单）", "什么东西不见了"],
      ["耳朵灵，心安静", "Sound Match", "聆听钟声直至安静"],
      ["整理桌面，整理心情（Seiso）", "Tidy Room", "5 分钟收纳任务"],
      ["颜色迷惑", "Color-Word Stroop (8+) / Shape Sort (5–7)", "定格舞（Freeze dance）"],
      ["先停再想", "Go/No-Go", "“西蒙说”游戏"],
      ["专注绘画", "–", "曼陀罗涂色"],
      ["帮朋友专注", "双人游戏", "教朋友呼吸"],
      ["后测 + 结业庆祝", "再次测评游戏组", "证书 + 成长报告"],
    ],
    games: "试玩大脑训练游戏",
    report: "了解 6-I 评估方式",
  },
});

const LEVELS = [["Level 1", "Awareness"], ["Level 2", "Skill Building"], ["Level 3", "Habit & Mastery"]] as const;
const LEVEL_HOURS = [10, 30, 50];
const FLOW = [["Clean Start", "5"], ["Breathe", "5–10"], ["Brain Game", "15"], ["Move & Still", "10"], ["Create", "15"], ["Reflect", "5"]] as const;
// Share of the 60 minutes each step takes on the bar (Breathe drawn at its 5–10 midpoint)
const FLOW_SHARE = [5, 7.5, 15, 10, 15, 5];
const FLOW_COLOR = ["#7c8cff", "#5ad1c4", "#FDA85A", "#5ad1c4", "#FFC94D", "#f58ab0"];
// Sample week, Monday first: 0 at home, 1 live online (Wednesday), 2 at the center (Saturday)
const WEEK = [0, 0, 1, 0, 0, 2, 0];
const HYBRID_FOR_DAY = [2, 1, 0]; // WEEK value → index in t.hybrid (home is listed last)
const HYBRID_COLOR = ["#FDA85A", "#7c8cff", "#5ad1c4"];
const CHAPTERS = ["levels", "flow", "hybrid", "l1"] as const;
// Level 1 track, desktop: two rows of five, the second row running back right-to-left like a board game.
// CSS grid order puts stops 6–10 in columns 5→1; on narrower screens the stops simply stack.
const TRACK_ORDER = (i: number) => (i < 5 ? i : 14 - i);
const SPECKS = Array.from({ length: 22 }, (_, i) => ({ left: `${(i * 41) % 100}%`, size: 2 + (i % 3), dur: `${10 + ((i * 7) % 9)}s`, delay: `${-i * 1.1}s` }));

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

/** Chapter label above each section heading: "01 / 04". */
function Chapter({ n }: { n: number }) {
  return (
    <span className="kicker font-display tabular-nums">
      {String(n).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
    </span>
  );
}

export default async function CoursesPage() {
  const locale = await getLocale();
  const t = T[locale];
  // Weekday names from the platform, so no new strings: 1 Jan 2024 was a Monday
  const days = WEEK.map((_, i) => new Date(Date.UTC(2024, 0, 1 + i)).toLocaleDateString(INTL_LOCALE[locale], { weekday: "short", timeZone: "UTC" }));
  return (
    <div className="theme-dark page-glow flex-1 bg-bg text-ink">
      <CursorGlow />
      <SiteHeader />

      <main>
        {/* Hero: a giant sphere rising from the bottom edge, rotating rings, drifting specks; the headline arrives chunk by chunk */}
        <section className="band-dark relative isolate flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-4 pt-16 pb-40 text-center md:pb-56">
          {/* Masked to fade out at the bottom, so the sphere sinks into the next section instead of ending on a hard edge */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,#000_50%,transparent_96%)]">
            {SPECKS.map((s) => (
              <span key={s.left + s.delay} className="absolute -bottom-4 animate-[speck-up_linear_infinite] rounded-full bg-[#FFBA77] shadow-[0_0_8px_#FF8319]" style={{ left: s.left, width: s.size, height: s.size, animationDuration: s.dur, animationDelay: s.delay }} />
            ))}
            <div className="absolute bottom-0 left-1/2 size-[min(130vw,900px)] translate-x-[-50%] translate-y-[60%] animate-[fade-in_1.6s_ease-out_both]">
              <span className="absolute -inset-[12%] animate-[orbit_40s_linear_infinite] rounded-full border border-dashed border-[#FDA85A]/25" />
              <span className="absolute -inset-[5%] animate-[orbit_26s_linear_infinite_reverse] rounded-full border border-[#FFC94D]/20 border-t-[#FFC94D]/70" />
              <span className="absolute -inset-[10%] rounded-full bg-[radial-gradient(closest-side_at_50%_45%,#FFF4E6,#FDA85A_28%,#F27A12_48%,rgb(122_45_0/.55)_66%,transparent)]" />
            </div>
          </div>
          <span className="kicker animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards]">{t.title}</span>
          <h1 className="mt-6 max-w-[16em] text-[clamp(36px,6vw,84px)] leading-[1.25] font-bold">
            {t.hero.split(" ").map((w, i) => (
              <span key={w + i} className="text-gradient inline-block animate-[word-in_0.9s_cubic-bezier(0.2,0.7,0.2,1)_backwards]" style={{ animationDelay: `${0.25 + i * 0.14}s` }}>
                {w}&nbsp;
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[40em] animate-[rise_0.9s_1s_cubic-bezier(0.2,0.7,0.2,1)_backwards] text-lg text-white/75">{t.heroText}</p>
          <div className="mt-8 flex animate-[rise_0.9s_1.2s_cubic-bezier(0.2,0.7,0.2,1)_backwards] flex-wrap justify-center gap-3">
            <Link href="/trial" className="btn-primary">{t.trial}</Link>
            <Link href="/#price" className="btn-ghost">{t.price}</Link>
          </div>
        </section>

        {/* 01 Levels: three wide bands; each fills with orange in proportion to its hours (10 / 30 / 50) on scroll-in */}
        <section id="levels" className="band-dark scroll-mt-20 py-20 md:py-28">
          <div className="wrap-wide reveal">
            <Chapter n={1} />
            <div className="mt-4 mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.levelsTitle}</h2>
              <p className="max-w-[30em] text-soft">{t.levelsText}</p>
            </div>
            <ol className="reveal-group grid gap-5">
              {LEVELS.map(([lvl, name], i) => {
                const [hrs, when, goal, measure] = t.levels[i];
                return (
                  <li key={lvl} className="group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-white/[.03] p-6 transition duration-500 hover:border-[#FDA85A]/60 hover:shadow-[0_30px_80px_-30px_rgba(242,122,18,.65)] md:p-8">
                    <span aria-hidden="true" className="draw-x absolute inset-y-0 left-0 -z-10 border-r-2 border-[#FFC94D]/70 bg-[linear-gradient(90deg,rgb(242_122_18/.08),rgb(242_122_18/.38))] transition duration-500 group-hover:brightness-125" style={{ width: `${(LEVEL_HOURS[i] / 50) * 100}%`, animationDelay: `${0.3 + i * 0.3}s` }} />
                    <div className="grid items-center gap-5 md:grid-cols-[auto_1.1fr_1.3fr_auto] md:gap-8">
                      <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-[radial-gradient(circle_at_38%_30%,#FFF4E6,#FDA85A_42%,#F27A12_72%,#8a3400)] font-display text-2xl font-bold text-[#2a1600]/80 shadow-[0_0_40px_rgba(242,122,18,.55)] transition duration-500 group-hover:scale-110 md:size-20" style={{ transform: `scale(${0.8 + i * 0.2})` }}>{i + 1}</span>
                      <div>
                        <span className="font-display text-sm font-semibold tracking-widest text-[#FDA85A] uppercase">{lvl}</span>
                        <h3 className="mt-1 text-[clamp(24px,2.4vw,32px)] leading-tight font-bold">{name}</h3>
                        <p className="mt-1 text-sm text-white/60">{when}</p>
                      </div>
                      <div>
                        <p className="text-[16px] text-white/90">{goal}</p>
                        <p className="mt-3 text-sm text-soft"><b className="font-medium text-[#FFC994]">{t.measure}</b> {measure}</p>
                      </div>
                      <span className="font-display text-[clamp(40px,4.4vw,64px)] leading-none font-bold text-white tabular-nums md:text-right">{hrs}</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 02 One session, pinned: scrolling down slides the six steps sideways while a clock fills to 60 minutes */}
        <section id="flow" className="scroll-mt-[73px]">
          <Scrolly className="relative h-[400svh]">
            <div className="sticky top-[73px] flex h-[calc(100svh-73px)] flex-col justify-center gap-8 overflow-hidden">
              <div className="wrap-wide flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Chapter n={2} />
                  <h2 className="mt-4 text-[clamp(26px,3.6vw,48px)] leading-[1.35] font-semibold">{t.flowTitle}</h2>
                  <p className="mt-1 max-w-[30em] text-soft">{t.flowText}</p>
                </div>
                <div aria-hidden="true" className="relative grid size-20 place-items-center">
                  <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="rgb(255 255 255 / .1)" strokeWidth="4" />
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#FDA85A" strokeWidth="4" strokeLinecap="round" strokeDasharray="175.9" style={{ strokeDashoffset: "calc(175.9px * (1 - var(--p)))" }} />
                  </svg>
                  <span className="font-display text-lg font-bold">60&apos;</span>
                </div>
              </div>
              <ol className="flex w-max gap-5 px-4 will-change-transform md:gap-8 md:px-[8vw]" style={{ transform: "translateX(calc(var(--p) * (100vw - 100%)))" }}>
                {FLOW.map(([name, min], i) => {
                  const [what, pillar] = t.flow[i];
                  return (
                    <li key={name} className="relative flex h-[min(52svh,420px)] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:w-[440px]" style={{ boxShadow: `inset 0 1px 0 ${FLOW_COLOR[i]}55, 0 30px 80px -40px ${FLOW_COLOR[i]}` }}>
                      <span aria-hidden="true" className="absolute -top-10 -right-6 font-display text-[180px] leading-none font-bold opacity-10" style={{ color: FLOW_COLOR[i] }}>{i + 1}</span>
                      <span aria-hidden="true" className="absolute -bottom-20 -left-20 size-56 rounded-full opacity-25 blur-3xl" style={{ background: FLOW_COLOR[i] }} />
                      <div className="relative">
                        <span className="font-display text-sm font-semibold tabular-nums" style={{ color: FLOW_COLOR[i] }}>{t.minutes(min)}</span>
                        <h3 className="mt-2 text-[clamp(28px,3vw,40px)] leading-tight font-bold">{name}</h3>
                      </div>
                      <div className="relative">
                        <p className="text-[17px] text-white/85">{what}</p>
                        <span className="mt-4 inline-block rounded-full border px-3 py-1 text-xs" style={{ borderColor: `${FLOW_COLOR[i]}88`, color: FLOW_COLOR[i] }}>{pillar}</span>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <div aria-hidden="true" className="wrap-wide">
                <div className="relative flex h-2.5 overflow-hidden rounded-full bg-white/5">
                  {FLOW.map(([name], i) => <span key={name} className="h-full border-r-2 border-[#070b24] opacity-30 last:border-0" style={{ flexGrow: FLOW_SHARE[i], background: FLOW_COLOR[i] }} />)}
                  <span className="absolute inset-0 origin-left bg-[linear-gradient(90deg,#7c8cff,#5ad1c4,#FDA85A,#FFC94D,#f58ab0)]" style={{ transform: "scaleX(var(--p))" }} />
                </div>
              </div>
            </div>
          </Scrolly>
        </section>

        {/* 03 Hybrid: the week lights up day by day; the on-site and online days pulse */}
        <section id="hybrid" className="band-dark scroll-mt-20 py-20 md:py-28">
          <div className="wrap-wide reveal">
            <Chapter n={3} />
            <div className="mt-4 mb-10 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.hybridTitle}</h2>
              <p className="max-w-[34em] text-soft">{t.hybridText}</p>
            </div>
            <ol className="reveal-group grid grid-cols-7 gap-2 md:gap-4">
              {WEEK.map((kind, i) => {
                const c = HYBRID_COLOR[HYBRID_FOR_DAY[kind]];
                return (
                  <li key={days[i]} className="relative flex flex-col items-center gap-4 rounded-2xl border bg-white/[.04] px-1 py-5 md:py-8" style={{ borderColor: `${c}${kind ? "99" : "33"}`, background: kind ? `${c}14` : undefined }}>
                    <span className="text-xs font-medium text-white/75 md:text-base">{days[i]}</span>
                    <span className="relative grid place-items-center">
                      {kind > 0 && <span aria-hidden="true" className="absolute size-8 animate-[ring-pulse_2.2s_ease-out_infinite] rounded-full border-2 md:size-12" style={{ borderColor: c }} />}
                      <span className={`rounded-full ${kind ? "size-6 md:size-9" : "size-3 md:size-4"}`} style={{ background: c, boxShadow: `0 0 24px ${c}` }} />
                    </span>
                    <span className="sr-only">{t.hybrid[HYBRID_FOR_DAY[kind]][0]}</span>
                  </li>
                );
              })}
            </ol>
            <div className="reveal-group mt-8 grid gap-5 md:grid-cols-3">
              {t.hybrid.map(([where, when, items], i) => (
                <article key={where} className="relative flex min-w-0 flex-col gap-3 overflow-hidden rounded-3xl border bg-white/[.04] p-7 transition duration-300 hover:-translate-y-1.5" style={{ borderColor: `${HYBRID_COLOR[i]}55` }}>
                  <span aria-hidden="true" className="absolute -top-16 -right-16 size-44 rounded-full opacity-20 blur-3xl" style={{ background: HYBRID_COLOR[i] }} />
                  <div className="relative flex items-center gap-3">
                    <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full" style={{ background: HYBRID_COLOR[i], boxShadow: `0 0 18px ${HYBRID_COLOR[i]}` }} />
                    <h3 className="text-xl font-semibold">{where}</h3>
                  </div>
                  <span className="relative w-fit rounded-full bg-white/10 px-3 py-1 text-sm text-white/85">{when}</span>
                  <ul className="relative grid gap-2 text-[15px] text-soft">
                    {items.map((x) => (
                      <li key={x} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full" style={{ background: HYBRID_COLOR[i] }} />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 text-sm text-soft">
              <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-[#5ad1c4]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z" /></svg>
              {t.hybridNote}
            </p>
          </div>
        </section>

        {/* 04 Level 1: a board-game track. Each stop's number sits on the track; the track draws itself stop to stop on scroll-in */}
        <section id="l1" className="band-dark scroll-mt-20 py-20 md:py-28">
          <div className="wrap-wide reveal">
            <Chapter n={4} />
            <div className="mt-4 mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.l1Title}</h2>
              <p className="max-w-[30em] text-soft">{t.l1Text}</p>
            </div>
            <ol className="grid gap-x-6 gap-y-14 lg:grid-cols-5">
              {t.l1.map(([topic, game, off], i) => {
                const milestone = i === 0 || i === t.l1.length - 1;
                const last = i === t.l1.length - 1;
                const delay = { animationDelay: `${0.3 + i * 0.18}s` };
                return (
                  <li key={topic} className="relative lg:order-[var(--o)]" style={{ "--o": TRACK_ORDER(i) } as CSSProperties}>
                    {/* Track to the next stop: down on narrow screens; on desktop right along row 1, down at the turn, left along row 2 */}
                    {!last && (
                      <>
                        <span aria-hidden="true" className="draw-y absolute top-0 left-1/2 h-[calc(100%+3.5rem)] w-0.5 -translate-x-1/2 bg-[linear-gradient(180deg,#FFC94D,#F27A12)] lg:hidden" style={delay} />
                        {i === 4 ? (
                          <span aria-hidden="true" className="draw-y absolute top-0 left-1/2 hidden h-[calc(100%+3.5rem)] w-0.5 -translate-x-1/2 bg-[linear-gradient(180deg,#FFC94D,#F27A12)] lg:block" style={delay} />
                        ) : (
                          <span aria-hidden="true" className={`absolute top-0 z-[5] hidden h-0.5 w-[calc(100%+1.5rem)] -translate-y-1/2 bg-[linear-gradient(90deg,#FFC94D,#F27A12)] lg:block ${i < 4 ? "draw-x left-1/2" : "draw-x-rev right-1/2"}`} style={delay} />
                        )}
                      </>
                    )}
                    <span className={`absolute top-0 left-1/2 z-10 grid -translate-1/2 place-items-center rounded-full font-display font-bold ${milestone ? "size-14 bg-[radial-gradient(circle_at_38%_32%,#FFF4E6,#FDA85A_45%,#F27A12)] text-lg text-[#2a1600] shadow-[0_0_40px_rgba(253,168,90,.9)]" : "size-11 border-2 border-[#FDA85A] bg-[#070b24] text-white shadow-[0_0_20px_rgba(253,168,90,.45)]"}`}>
                      {milestone && <span aria-hidden="true" className="absolute inset-0 animate-[ring-pulse_2.4s_ease-out_infinite] rounded-full border-2 border-[#FFBA77]" />}
                      {i + 1}
                    </span>
                    <div className={`group relative flex h-full flex-col gap-3 rounded-2xl border px-5 pt-10 pb-5 text-center transition duration-300 hover:-translate-y-1.5 ${milestone ? "border-[#FDA85A]/60 bg-[#2a1a2e] shadow-[0_0_50px_-14px_rgba(253,168,90,.7)]" : "border-white/10 bg-[#0b1036] hover:border-[#FDA85A]/45 hover:shadow-[0_24px_50px_-24px_rgba(242,122,18,.6)]"}`}>
                      <span className="text-xs text-white/50">{t.cols[0]} {i + 1}</span>
                      <h3 className="text-[17px] leading-snug font-semibold">{topic}</h3>
                      <dl className="mt-auto grid gap-2 text-[13px]">
                        <div className="rounded-xl bg-[#FDA85A]/10 px-3 py-2"><dt className="text-white/50">{t.cols[2]}</dt><dd className="text-[#FFC994]">{game}</dd></div>
                        <div className="rounded-xl bg-white/[.06] px-3 py-2"><dt className="text-white/50">{t.cols[3]}</dt><dd className="text-white/85">{off}</dd></div>
                      </dl>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Closing: giant outlined words drift past behind a breathing sphere and every next step */}
        <section className="band-dark relative isolate py-24 md:py-32">
          <div aria-hidden="true" className="marquee absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 [mask-image:none]">
            <div className="marquee-track gap-12">
              {[0, 1].map((k) => (
                <span key={k} className="font-display text-[clamp(64px,11vw,170px)] leading-none font-bold whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgb(253_168_90/.35)]">
                  {LEVELS.map(([, name]) => name).join(" · ")} · PAC&apos;C ·
                </span>
              ))}
            </div>
          </div>
          <div className="wrap-wide reveal relative grid place-items-center text-center">
            <span aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-[420px] -translate-1/2 animate-[orb-breathe_5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.4),transparent)]" />
            <span className="kicker">{t.title}</span>
            <h2 className="mt-4 max-w-[22em] text-[clamp(26px,3.4vw,44px)] leading-[1.35] font-semibold">{t.hero}</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/trial" className="btn-primary">{t.trial}</Link>
              <Link href="/#price" className="btn-ghost">{t.price}</Link>
              <Link href="/games" className="btn-ghost">{t.games}</Link>
              <Link href="/report-6i" className="btn-ghost">{t.report}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
