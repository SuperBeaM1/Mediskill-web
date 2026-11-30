import Link from "next/link";
import { BreathCircle } from "@/components/BreathCircle";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { SixIBars } from "@/components/SixIBars";
import { SectionHead } from "@/components/SectionHead";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    eyebrow: "ศูนย์พัฒนาทักษะสมาธิ สำหรับทุกวัย",
    h1a: "สมาธิ คือ",
    h1b: "นวัตกรรมของชีวิต",
    lead: "หลักสูตร PAC'C พัฒนาจากผลการวิจัยระดับโลกจากประเทศญี่ปุ่น ฝึกได้ทุกวัย ตั้งแต่เด็กจนถึงวัยเกษียณ ผสมการฝึกในห้อง ออนไลน์สด และเกมฝึกสมองวันละ 15–20 นาที แล้วสรุปพัฒนาการเป็นรายงาน 6-I ทุกเดือน",
    trial: "จองคลาสทดลอง",
    courses: "ดูหลักสูตร",
    stats: [["3", "เลเวล 10–50 ชม."], ["8", "เกมฝึกสมอง"], ["6", "ด้านในรายงาน 6-I"]],
    trustLabel: "จุดที่มั่นใจได้",
    trust: [["ครูผ่านการอบรม PAC'C", "ใช้คู่มือการสอนมาตรฐานเดียวกัน"], ["รายงานทุกเดือน", "คะแนนจริงจากเกมและบันทึกครู"], ["ข้อมูลปลอดภัยตาม PDPA", "เก็บผู้เรียนแค่ชื่อเล่นกับปีเกิด"]],
    originEyebrow: "ที่มาของ PAC'C",
    originTitle: "พัฒนาจากผลการวิจัยระดับโลกจากญี่ปุ่น",
    originText: "เพราะสมาธิ คือ นวัตกรรมของชีวิต ทักษะเดียวที่ทำให้ทุกอย่างในชีวิตดีขึ้น ตั้งแต่การเรียน การทำงาน ไปจนถึงการใช้ชีวิตหลังเกษียณ",
    origin: [
      ["งานวิจัยระดับโลกจากญี่ปุ่น", "หลักสูตร PAC'C พัฒนาจากผลการวิจัยระดับโลกจากประเทศญี่ปุ่น ว่าด้วยการฝึกสมาธิ ความจำใช้งาน และการควบคุมตนเอง"],
      ["แนวคิดแบบญี่ปุ่น", "Seiso จัดพื้นที่ จัดใจ และ Monozukuri ทำสิ่งตรงหน้าอย่างใส่ใจทีละขั้น"],
      ["วัดผลได้จริง", "ทุกการฝึกเก็บเป็นข้อมูล แล้วสรุปเป็นรายงาน 6-I ให้เห็นพัฒนาการเป็นตัวเลข"],
    ],
    pillarsTitle: "4 เสาหลักของ PAC'C",
    pillarsText: "ทุกคาบฝึกครบ 4 ด้าน ปรับภาษาและกิจกรรมให้เหมาะกับแต่ละวัย",
    pillars: [
      ["P", "Program Medit Digital", "“อัปเกรดสมอง”: ความจำใช้งาน และการจดจ่อ", "เกมฝึกสมองในแอป"],
      ["A", "Art of Focus", "“ใจนิ่งเหมือนก้อนหิน”: สติ และการคุมอารมณ์", "หายใจลูกโป่ง 4-4, ฟังเสียงระฆังจนเงียบ"],
      ["C", "Clean Mindset", "“จัดห้อง จัดใจ”: วินัย และลดสิ่งรบกวน", "จัดโต๊ะก่อนเรียน, ภารกิจ 5 นาที"],
      ["C", "Creative Focus", "“จดจ่อแล้วสร้างสรรค์”: flow และความคิดสร้างสรรค์", "วาดแมนดาลา, Scratch, Python"],
    ],
    agesTitle: "ฝึกได้ทุกวัย",
    agesText: "เนื้อหาและเกมปรับตามช่วงชีวิต ระบบจัดกลุ่มให้อัตโนมัติจากปีเกิด",
    ages: [
      ["เด็ก", "5–12 ปี", "เรียนผ่านเกม นิทาน และการเคลื่อนไหว แบ่งกลุ่ม Seed, Sprout และ Tree ตามช่วงสมาธิ"],
      ["วัยรุ่น", "13–19 ปี", "จดจ่อกับการเรียน ลดสิ่งรบกวนจากจอ และรับมือความเครียดก่อนสอบ"],
      ["วัยทำงาน", "20–59 ปี", "โฟกัสงานลึกได้นานขึ้น คุมอารมณ์ และพักใจอย่างมีวินัย"],
      ["วัยเกษียณ", "60 ปีขึ้นไป", "ฝึกความจำและความใส่ใจ ใจนิ่งขึ้น และทำกิจกรรมสร้างสรรค์กับเพื่อนใหม่"],
    ],
    reportEyebrow: "ตัวอย่างรายงาน",
    reportTitle: "รายงาน 6-I รายเดือน",
    reportText: "ระบบรวมคะแนนจากเกมและบันทึกของครู เทียบกับเดือนก่อน เปิดดูได้ในแอป",
    reportLabel: "ตัวอย่างคะแนน 6-I เดือนนี้เทียบเดือนก่อน",
    priceTitle: "เลือกเลเวลที่เหมาะกับคุณ",
    priceText: "เริ่มจาก Level 1 ได้ทุกวัย ครูจะแนะนำเลเวลถัดไปจากรายงาน",
    popular: "ยอดนิยม",
    hours: (h: number) => `${h} ชม.`,
    baht: "บาท",
    plans: [["รู้จักสมาธิและการหายใจ", "เกมฝึกสมองในแอป", "รายงาน 6-I เดือนแรก"], ["ฝึกจดจ่อต่อเนื่อง", "ภารกิจที่บ้านรายสัปดาห์", "ประชุมติดตามผล"], ["สร้างนิสัยจดจ่อระยะยาว", "โปรเจกต์สร้างสรรค์", "peer coaching"]],
    signUp: (lvl: string) => `สมัคร ${lvl}`,
    bundle: "Bundle Level 1–3 · 2,590 บาท",
    bundleText: "90 ชม. ครบ 3 เลเวล จ่ายครั้งเดียว ถูกกว่าซื้อแยก 680 บาท",
    bundleCta: "สมัคร Bundle",
    footnote: "แอปรายเดือน (เกมและรายงาน) 59 บาทต่อผู้เรียน 1 คน · แพ็กเกจโรงเรียน 7,900 บาทต่อห้อง (ไม่เกิน 30 คน)",
  },
  en: {
    eyebrow: "Focus-skills center for every age",
    h1a: "Focus is",
    h1b: "life's innovation",
    lead: "The PAC'C program is built on world-class research from Japan and works for every age, from children to retirees. It blends in-class practice, live online sessions and 15–20 minutes of brain games a day, then sums up progress in a 6-I report every month.",
    trial: "Book a trial class",
    courses: "See courses",
    stats: [["3", "levels, 10–50 hrs"], ["8", "brain games"], ["6", "areas in the 6-I report"]],
    trustLabel: "Why you can trust us",
    trust: [["PAC'C-trained teachers", "One shared teaching standard"], ["Monthly reports", "Real scores from games and teacher notes"], ["PDPA-safe data", "We keep only a learner's nickname and birth year"]],
    originEyebrow: "Where PAC'C comes from",
    originTitle: "Built on world-class research from Japan",
    originText: "Focus is life's innovation: one skill that makes everything better, from studying and working to life after retirement.",
    origin: [
      ["World-class research from Japan", "PAC'C is built on world-class Japanese research into focus training, working memory and self-control."],
      ["Japanese ideas", "Seiso: tidy your space, tidy your mind. Monozukuri: do what's in front of you with care, one step at a time."],
      ["Measurable results", "Every practice becomes data, summed up in a 6-I report that shows progress as numbers."],
    ],
    pillarsTitle: "The 4 pillars of PAC'C",
    pillarsText: "Every session covers all 4, with language and activities adapted to each age",
    pillars: [
      ["P", "Program Medit Digital", "“Upgrade your brain”: working memory and focus", "Brain games in the app"],
      ["A", "Art of Focus", "“Calm as a stone”: mindfulness and emotional control", "4-4 balloon breathing, listening to a bell until silence"],
      ["C", "Clean Mindset", "“Tidy room, tidy mind”: discipline and fewer distractions", "Tidy desk before class, 5-minute missions"],
      ["C", "Creative Focus", "“Focus, then create”: flow and creativity", "Mandala drawing, Scratch, Python"],
    ],
    agesTitle: "For every age",
    agesText: "Content and games adapt to each stage of life. Groups are assigned automatically from birth year",
    ages: [
      ["Children", "5–12 yrs", "Learn through games, stories and movement, grouped as Seed, Sprout and Tree by attention span"],
      ["Teens", "13–19 yrs", "Focus on study, cut screen distractions and handle exam stress"],
      ["Adults", "20–59 yrs", "Sustain deep work longer, manage emotions and rest with discipline"],
      ["Seniors", "60+ yrs", "Train memory and attention, find calm, and create with new friends"],
    ],
    reportEyebrow: "Sample report",
    reportTitle: "Monthly 6-I report",
    reportText: "Combines game scores and teacher notes, compared with last month. View it in the app",
    reportLabel: "Sample 6-I scores, this month vs last month",
    priceTitle: "Pick the level for you",
    priceText: "Anyone can start at Level 1. Teachers recommend the next level from the report",
    popular: "Most popular",
    hours: (h: number) => `${h} hrs`,
    baht: "baht",
    plans: [["Meet focus and breathing", "Brain games in the app", "First-month 6-I report"], ["Build sustained focus", "Weekly home missions", "Progress meetings"], ["Make focus a long-term habit", "Creative projects", "Peer coaching"]],
    signUp: (lvl: string) => `Sign up for ${lvl}`,
    bundle: "Bundle Level 1–3 · 2,590 baht",
    bundleText: "90 hrs across all 3 levels in one payment, 680 baht less than buying separately",
    bundleCta: "Get the bundle",
    footnote: "Monthly app (games and reports) 59 baht per learner · School package 7,900 baht per class (up to 30 students)",
  },
  zh: {
    eyebrow: "面向各年龄段的专注力训练中心",
    h1a: "专注力，是",
    h1b: "生命的创新",
    lead: "PAC'C 课程源自日本世界级研究成果，从儿童到退休长者都适合。结合课堂练习、线上直播课和每天 15–20 分钟的大脑训练游戏，每月以 6-I 报告总结成长。",
    trial: "预约体验课",
    courses: "查看课程",
    stats: [["3", "个级别，10–50 小时"], ["8", "款大脑训练游戏"], ["6", "个 6-I 报告维度"]],
    trustLabel: "值得信赖的理由",
    trust: [["老师均受过 PAC'C 培训", "统一的教学标准"], ["每月报告", "来自游戏与老师记录的真实分数"], ["符合 PDPA 的数据安全", "只保存学员昵称与出生年份"]],
    originEyebrow: "PAC'C 的由来",
    originTitle: "源自日本世界级研究成果",
    originText: "因为专注力是生命的创新，一项能让生活各方面变得更好的能力，从学习、工作到退休生活。",
    origin: [
      ["日本世界级研究", "PAC'C 课程源自日本关于专注训练、工作记忆与自我控制的世界级研究成果。"],
      ["日式理念", "Seiso：整理空间，整理心情；Monozukuri：用心做好眼前的事，一步一步来。"],
      ["效果可衡量", "每次练习都会记录为数据，汇总成 6-I 报告，用数字呈现成长。"],
    ],
    pillarsTitle: "PAC'C 四大支柱",
    pillarsText: "每节课涵盖四个方面，并按年龄调整语言与活动",
    pillars: [
      ["P", "Program Medit Digital", "“升级大脑”：工作记忆与专注", "App 中的大脑训练游戏"],
      ["A", "Art of Focus", "“心如磐石”：正念与情绪管理", "4-4 气球呼吸、聆听钟声直至安静"],
      ["C", "Clean Mindset", "“整理房间，整理心情”：自律与减少干扰", "课前整理桌面、5 分钟任务"],
      ["C", "Creative Focus", "“专注后创造”：心流与创造力", "曼陀罗绘画、Scratch、Python"],
    ],
    agesTitle: "各年龄段都能练",
    agesText: "内容与游戏随人生阶段调整，系统根据出生年份自动分组",
    ages: [
      ["儿童", "5–12 岁", "通过游戏、故事和肢体活动学习，按专注时长分为 Seed、Sprout、Tree 三组"],
      ["青少年", "13–19 岁", "专注学习，减少屏幕干扰，应对考前压力"],
      ["职场人士", "20–59 岁", "更长时间专注深度工作，管理情绪，有节制地休息"],
      ["退休长者", "60 岁以上", "训练记忆与注意力，内心更平静，与新朋友一起创作"],
    ],
    reportEyebrow: "报告示例",
    reportTitle: "每月 6-I 报告",
    reportText: "系统汇总游戏分数与老师记录，与上月对比，可在 App 中查看",
    reportLabel: "6-I 分数示例：本月对比上月",
    priceTitle: "选择适合你的级别",
    priceText: "任何年龄都可从 Level 1 开始，老师会根据报告推荐下一级别",
    popular: "最受欢迎",
    hours: (h: number) => `${h} 小时`,
    baht: "泰铢",
    plans: [["认识专注与呼吸", "App 中的大脑训练游戏", "首月 6-I 报告"], ["持续专注训练", "每周居家任务", "进度跟进会议"], ["养成长期专注习惯", "创意项目", "同伴互助（peer coaching）"]],
    signUp: (lvl: string) => `报名 ${lvl}`,
    bundle: "Bundle Level 1–3 · 2,590 泰铢",
    bundleText: "3 个级别共 90 小时，一次付清，比分开购买便宜 680 泰铢",
    bundleCta: "报名 Bundle",
    footnote: "App 月费（游戏与报告）每位学员 59 泰铢 · 学校套餐每班 7,900 泰铢（不超过 30 人）",
  },
});

const PLANS = [
  ["Level 1", "Awareness", "590", 10, false],
  ["Level 2", "Skill Building", "1,090", 30, true],
  ["Level 3", "Habit & Mastery", "1,590", 50, false],
] as const;

const SAMPLE_6I: [string, number, number][] = [
  ["IQ", 62, 70], ["EF", 55, 66], ["EQ", 68, 72], ["AQ", 50, 58], ["MQ", 60, 64], ["SQ", 58, 67],
];

export default async function Home() {
  const t = T[await getLocale()];
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <section className="grid items-center gap-12 py-12 md:grid-cols-[1.1fr_.9fr] md:py-16">
          <div>
            <span className="eyebrow">{t.eyebrow}</span>
            <h1 className="mt-4 text-[clamp(32px,4.4vw,48px)] font-bold tracking-tight">
              {t.h1a}
              <br />
              <em className="text-orange not-italic">{t.h1b}</em>
            </h1>
            <p className="mt-4 max-w-[34em] text-lg text-soft">{t.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/trial" className="btn-primary">{t.trial}</Link>
              <Link href="/courses" className="btn-ghost">{t.courses}</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-7 text-sm text-soft">
              {t.stats.map(([n, s]) => (
                <div key={s}>
                  <b className="block font-display text-2xl font-semibold text-ink tabular-nums">{n}</b>
                  {s}
                </div>
              ))}
            </div>
          </div>
          <BreathCircle />
        </section>

        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-3" aria-label={t.trustLabel}>
          {t.trust.map(([title, s], i) => (
            <div key={title} className={`grid min-w-0 gap-0.5 px-5 py-4 ${i > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : ""}`}>
              <b className="font-display text-[0.9375rem] font-semibold">{title}</b>
              <span className="text-[0.8125rem] text-soft">{s}</span>
            </div>
          ))}
        </div>

        <section className="pt-14">
          <div className="grid gap-8 rounded-2xl border border-orange/25 bg-warm p-6 md:grid-cols-[.9fr_1.1fr] md:p-8">
            <div>
              <span className="eyebrow">{t.originEyebrow}</span>
              <h2 className="mt-3.5 text-[clamp(24px,3vw,32px)] font-semibold">{t.originTitle}</h2>
              <p className="mt-3 text-soft">{t.originText}</p>
            </div>
            <ul className="grid gap-4">
              {t.origin.map(([title, d]) => (
                <li key={title} className="flex gap-3.5">
                  <span className="mt-2 size-2.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  <div>
                    <b className="font-display text-[1.0625rem] font-semibold">{title}</b>
                    <p className="text-[0.9375rem] text-soft">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pillars" className="scroll-mt-20 py-14">
          <SectionHead title={t.pillarsTitle} text={t.pillarsText} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map(([letter, title, k, a]) => (
              <article key={title} className="flex min-w-0 flex-col gap-2.5 rounded-xl border border-line bg-surface p-5">
                <div className="grid size-11 place-items-center rounded-[10px] bg-brand-tint font-display text-xl font-semibold text-brand">{letter}</div>
                <h3 className="text-[1.1875rem] font-semibold">{title}</h3>
                <p className="text-sm text-soft">{k}</p>
                <p className="mt-auto border-t border-dashed border-line pt-2.5 text-sm">{a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-14">
          <SectionHead title={t.agesTitle} text={t.agesText} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.ages.map(([title, y, d]) => (
              <article key={title} className="min-w-0 rounded-xl border border-line bg-surface p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[1.375rem] font-semibold">{title}</h3>
                  <span className="font-display text-[0.9375rem] text-soft">{y}</span>
                </div>
                <p className="mt-3 text-[0.9375rem]">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="report" className="scroll-mt-20 py-14">
          <div className="grid items-center gap-8 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[.9fr_1.1fr] md:p-8">
            <div>
              <span className="eyebrow">{t.reportEyebrow}</span>
              <h2 className="mt-3.5 text-[clamp(24px,3vw,32px)] font-semibold">{t.reportTitle}</h2>
              <p className="mt-3 text-soft">{t.reportText}</p>
            </div>
            <SixIBars rows={SAMPLE_6I} label={t.reportLabel} />
          </div>
        </section>

        <section id="price" className="scroll-mt-20 py-14">
          <SectionHead title={t.priceTitle} text={t.priceText} />
          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map(([lvl, name, price, hrs, hot], i) => (
              <article key={name} className={`flex min-w-0 flex-col gap-3 rounded-xl bg-surface p-6 ${hot ? "border-2 border-brand shadow-lg shadow-ink/5" : "border border-line"}`}>
                <span className="font-display text-sm font-medium text-brand">{hot ? `${lvl} · ${t.popular}` : lvl}</span>
                <h3 className="text-[1.3125rem] font-semibold">{name}</h3>
                <p className="font-display text-[2.125rem] font-semibold tabular-nums">
                  {price} <small className="font-sans text-[0.9375rem] font-normal text-soft">{t.baht} / {t.hours(hrs)}</small>
                </p>
                <ul className="list-disc pl-5 text-[0.9375rem] text-soft">
                  {t.plans[i].map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link href="/register" className={`${hot ? "btn-primary" : "btn-ghost"} mt-auto`}>{t.signUp(lvl)}</Link>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-3 rounded-xl border border-line bg-surface p-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <b className="font-display text-lg">{t.bundle}</b>
              <p className="text-[0.9375rem] text-soft">{t.bundleText}</p>
            </div>
            <Link href="/register" className="btn-primary">{t.bundleCta}</Link>
          </div>
          <p className="mt-3.5 text-[0.8125rem] text-soft">{t.footnote}</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
