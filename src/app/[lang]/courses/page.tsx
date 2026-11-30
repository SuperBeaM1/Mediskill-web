import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/SectionHead";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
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
const FLOW = [["Clean Start", "5"], ["Breathe", "5–10"], ["Brain Game", "15"], ["Move & Still", "10"], ["Create", "15"], ["Reflect", "5"]] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

export default async function CoursesPage() {
  const t = T[await getLocale()];
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <PageHero eyebrow={t.title} title={t.hero} text={t.heroText}>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/trial" className="btn-primary">{t.trial}</Link>
            <Link href="/#price" className="btn-ghost">{t.price}</Link>
          </div>
        </PageHero>

        <section className="py-10">
          <SectionHead title={t.levelsTitle} text={t.levelsText} />
          <div className="grid gap-4 md:grid-cols-3">
            {LEVELS.map(([lvl, name], i) => {
              const [hrs, when, goal, measure] = t.levels[i];
              return (
                <article key={lvl} className="panel">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-sm font-medium text-orange">{lvl}</span>
                    <span className="font-display text-[0.9375rem] text-soft tabular-nums">{hrs}</span>
                  </div>
                  <h3 className="text-[1.375rem] font-semibold">{name}</h3>
                  <p className="hint">{when}</p>
                  <p className="text-[0.9375rem]">{goal}</p>
                  <p className="mt-auto border-t border-dashed border-line pt-3 text-sm text-soft">
                    <b className="font-medium text-ink">{t.measure}</b> {measure}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="py-10">
          <SectionHead title={t.flowTitle} text={t.flowText} />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FLOW.map(([name, min], i) => {
              const [what, pillar] = t.flow[i];
              return (
                <li key={name} className="flex min-w-0 gap-4 rounded-xl border border-line bg-surface p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange-tint font-display font-semibold text-orange">{i + 1}</span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="text-lg font-semibold">{name}</h3>
                      <span className="text-sm text-soft tabular-nums">{t.minutes(min)}</span>
                    </div>
                    <p className="mt-1 text-[0.9375rem]">{what}</p>
                    <span className="pill-ok mt-2 inline-block">{pillar}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="py-10">
          <SectionHead title={t.hybridTitle} text={t.hybridText} />
          <div className="grid gap-4 md:grid-cols-3">
            {t.hybrid.map(([where, when, items]) => (
              <article key={where} className="panel">
                <h3 className="text-xl font-semibold">{where}</h3>
                <span className="pill-wait w-fit">{when}</span>
                <ul className="list-disc pl-5 text-[0.9375rem] text-soft">
                  {items.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="hint mt-4">{t.hybridNote}</p>
        </section>

        <section className="py-10">
          <SectionHead title={t.l1Title} text={t.l1Text} />
          <div className="overflow-x-auto rounded-xl border border-line bg-surface">
            <table className="w-full min-w-[560px] text-left text-[0.9375rem]">
              <thead className="border-b border-line text-sm text-soft">
                <tr>
                  {t.cols.map((c) => <th key={c} className="px-4 py-3 font-medium">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {t.l1.map(([topic, game, off], i) => (
                  <tr key={topic} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-display font-semibold tabular-nums">{i + 1}</td>
                    <td className="px-4 py-3">{topic}</td>
                    <td className="px-4 py-3 text-soft">{game}</td>
                    <td className="px-4 py-3 text-soft">{off}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/games" className="btn-ghost">{t.games}</Link>
            <Link href="/report-6i" className="btn-ghost">{t.report}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
