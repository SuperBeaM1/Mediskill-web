import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/SectionHead";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { SixIBars } from "@/components/SixIBars";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "รายงาน 6-I",
    desc: "รายงานพัฒนาการ 6 ด้าน (IQ, EF, EQ, AQ, MQ, SQ) รายเดือน จากคะแนนเกมและบันทึกของครู",
    eyebrow: "วัดผลได้จริง",
    hero: "รายงาน 6-I เห็นพัฒนาการเป็นตัวเลขทุกเดือน",
    heroText: "รวมคะแนนจากเกม บันทึกของครู และภารกิจที่บ้าน แล้วสรุปเป็น 6 ด้าน เทียบกับเดือนก่อน ไม่เทียบกับเด็กคนอื่น",
    sample: "ตัวอย่างรายงาน",
    sampleTitle: "น้องมะลิ · Level 1 เดือนที่ 2",
    sampleText: "แถบสีเทาคือเดือนก่อน แถบสีน้ำเงินคือเดือนนี้ ตัวเลขด้านขวาคือคะแนนที่เพิ่มขึ้น (เต็ม 100)",
    sampleNote: "ข้อมูลตัวอย่าง ไม่ใช่ผลของผู้เรียนจริง",
    sampleLabel: "ตัวอย่างคะแนน 6-I เดือนนี้เทียบเดือนก่อน",
    sixTitle: "6 ด้านวัดจากอะไร",
    sixText: "ทุกด้านมาจากข้อมูลที่เก็บได้จริง ไม่ใช่การเดา",
    six: [
      ["ตรรกะและความจำ", "คะแนน Memory Sequence และ Pattern Next"],
      ["การยับยั้งตัวเอง ความยืดหยุ่นของความคิด และความจำใช้งาน", "Go/No-Go, Stroop และ Task Switch"],
      ["รู้จักและคุมอารมณ์ตัวเอง", "เช็กอินอารมณ์ต้นคาบ และแบบสังเกตของครู"],
      ["ความอดทน และลุกขึ้นใหม่หลังทำพลาด", "จำนวนครั้งที่เล่นซ้ำหลังแพ้ และเวลาจดจ่อ"],
      ["วินัยและคุณธรรม", "streak การฝึก และภารกิจ Seiso ที่บ้านที่ยืนยันในแอป"],
      ["ทักษะสังคมและภาวะผู้นำ", "peer coaching และกิจกรรมกลุ่ม ครูเป็นผู้ให้คะแนน"],
    ],
    from: "วัดจาก:",
    srcTitle: "ข้อมูลมาจาก 3 ทาง",
    srcText: "ครูและที่ปรึกษาสุ่มตรวจรายงานทุกเดือน",
    sources: [
      ["เกมในแอป", "คะแนน ความแม่นยำ และความไวจากทุกรอบที่เล่น"],
      ["ครูประจำคลาส", "บันทึกพฤติกรรมและคะแนนจดจ่อหลังทุกคาบ ทั้งที่ศูนย์และออนไลน์"],
      ["ผู้เรียนและครอบครัว", "ยืนยันภารกิจที่บ้าน และตอบแบบประเมินสั้น ๆ"],
    ],
    stepsTitle: "รายงานเดินทางยังไง",
    stepsText: "ตั้งแต่วันแรกจนจบเลเวล",
    step: (n: number) => `ขั้นที่ ${n}`,
    steps: [
      ["ต้นคอร์ส", "pre-test ด้วยชุดเกมวัดผล และวัดคลื่นสมองด้วย Muse S ที่ศูนย์"],
      ["ทุกเดือน", "ระบบรวมคะแนนเป็นรายงาน เทียบเดือนก่อนกับเดือนนี้ เปิดดูได้ในแอป"],
      ["ประชุมติดตามผล", "ครูอธิบายผลผ่าน Google Meet และแนะนำสิ่งที่ฝึกต่อที่บ้าน"],
      ["จบเลเวล", "post-test ชุดเดิม รับใบประกาศ และคำแนะนำเลเวลถัดไป"],
    ],
    whoTitle: "ใครเห็นข้อมูลของผู้เรียนได้บ้าง",
    whoText: "เจ้าของบัญชีเห็นเฉพาะผู้เรียนในบัญชีตัวเอง และขอลบได้ ครูเห็นเฉพาะผู้เรียนในคลาสที่สอน ที่ปรึกษาเห็นแบบไม่ระบุตัวตน เว้นแต่ผู้เรียนหรือครอบครัวยินยอมให้ปรึกษาเป็นรายเคส ฝ่ายการเงินเห็นยอดชำระแต่ไม่เห็นคะแนน",
    cta: "เริ่มวัดผลของคุณ",
  },
  en: {
    title: "6-I report",
    desc: "A monthly progress report across 6 areas (IQ, EF, EQ, AQ, MQ, SQ) from game scores and teacher notes",
    eyebrow: "Measurable results",
    hero: "The 6-I report shows progress in numbers every month",
    heroText: "Combines game scores, teacher notes and home missions into 6 areas, compared with last month, never with other children",
    sample: "Sample report",
    sampleTitle: "Mali · Level 1, month 2",
    sampleText: "Grey bars are last month, blue bars are this month. The number on the right is the gain (out of 100)",
    sampleNote: "Sample data, not a real learner's results",
    sampleLabel: "Sample 6-I scores, this month vs last month",
    sixTitle: "What each area measures",
    sixText: "Every area comes from real data, not guesswork",
    six: [
      ["Logic and memory", "Memory Sequence and Pattern Next scores"],
      ["Inhibition, cognitive flexibility and working memory", "Go/No-Go, Stroop and Task Switch"],
      ["Knowing and managing your emotions", "Start-of-class mood check-in and teacher observation"],
      ["Perseverance and bouncing back after mistakes", "Retries after a loss and time spent focused"],
      ["Discipline and character", "Practice streaks and Seiso home missions confirmed in the app"],
      ["Social skills and leadership", "Peer coaching and group activities, scored by the teacher"],
    ],
    from: "Measured by:",
    srcTitle: "Data from 3 sources",
    srcText: "Teachers and advisors spot-check reports every month",
    sources: [
      ["In-app games", "Score, accuracy and speed from every round played"],
      ["Class teacher", "Behaviour notes and focus scores after every session, at the center and online"],
      ["Learners and families", "Confirm home missions and answer short check-ins"],
    ],
    stepsTitle: "How the report comes together",
    stepsText: "From day one to the end of the level",
    step: (n: number) => `Step ${n}`,
    steps: [
      ["Start of course", "Pre-test with the game set, and brainwave measurement with Muse S at the center"],
      ["Every month", "Scores are combined into a report comparing this month with last month, viewable in the app"],
      ["Progress meeting", "The teacher explains results on Google Meet and suggests what to practise at home"],
      ["End of level", "Same post-test, a certificate and a recommendation for the next level"],
    ],
    whoTitle: "Who can see a learner's data",
    whoText: "Account holders see only the learners in their own account and can ask for deletion. Teachers see only learners in the classes they teach. Advisors see anonymised data unless the learner or family agrees to a case consultation. Finance sees payments but not scores.",
    cta: "Start measuring your progress",
  },
  zh: {
    title: "6-I 报告",
    desc: "根据游戏分数与老师记录生成的 6 维度（IQ、EF、EQ、AQ、MQ、SQ）月度成长报告",
    eyebrow: "效果可衡量",
    hero: "6-I 报告，每月用数字呈现成长",
    heroText: "汇总游戏分数、老师记录与居家任务，归纳为 6 个维度，与上月对比，不与其他孩子比较",
    sample: "报告示例",
    sampleTitle: "小茉莉 · Level 1 第 2 个月",
    sampleText: "灰色条为上月，蓝色条为本月，右侧数字为提升分数（满分 100）",
    sampleNote: "示例数据，并非真实学员成绩",
    sampleLabel: "6-I 分数示例：本月对比上月",
    sixTitle: "6 个维度测量什么",
    sixText: "每个维度都来自真实收集的数据，而非猜测",
    six: [
      ["逻辑与记忆", "Memory Sequence 与 Pattern Next 分数"],
      ["抑制力、思维灵活性与工作记忆", "Go/No-Go、Stroop 与 Task Switch"],
      ["认识并管理自己的情绪", "课前情绪签到与老师观察表"],
      ["毅力与失误后重新振作", "失败后重玩次数与专注时长"],
      ["自律与品德", "练习连续打卡与在 App 中确认的居家 Seiso 任务"],
      ["社交能力与领导力", "同伴互助与小组活动，由老师评分"],
    ],
    from: "数据来源：",
    srcTitle: "数据来自 3 个渠道",
    srcText: "老师与顾问每月抽查报告",
    sources: [
      ["App 游戏", "每一轮的分数、准确率与反应速度"],
      ["班级老师", "每节课后的行为记录与专注评分，线下和线上皆有"],
      ["学员与家庭", "确认居家任务并填写简短问卷"],
    ],
    stepsTitle: "报告如何生成",
    stepsText: "从第一天到级别结业",
    step: (n: number) => `第 ${n} 步`,
    steps: [
      ["课程开始", "用测评游戏组做前测，并在中心用 Muse S 测量脑电波"],
      ["每个月", "系统将分数汇总成报告，对比本月与上月，可在 App 中查看"],
      ["进度跟进会议", "老师通过 Google Meet 讲解结果，并建议在家继续练习的内容"],
      ["级别结业", "相同的后测，颁发证书，并推荐下一级别"],
    ],
    whoTitle: "谁能看到学员数据",
    whoText: "账户持有人只能看到自己账户内的学员，并可申请删除。老师只能看到所教班级的学员。顾问看到的是匿名数据，除非学员或家庭同意个案咨询。财务部门能看到付款金额，但看不到分数。",
    cta: "开始测量你的成长",
  },
});

const KEYS = ["IQ", "EF", "EQ", "AQ", "MQ", "SQ"] as const;
const SAMPLE: [string, number, number][] = [
  ["IQ", 62, 70], ["EF", 55, 66], ["EQ", 68, 72], ["AQ", 50, 58], ["MQ", 60, 64], ["SQ", 58, 67],
];

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

export default async function ReportPage() {
  const t = T[await getLocale()];
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <PageHero eyebrow={t.eyebrow} title={t.hero} text={t.heroText} />

        <section className="grid items-center gap-8 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[.9fr_1.1fr] md:p-8">
          <div>
            <span className="eyebrow">{t.sample}</span>
            <h2 className="mt-3.5 text-[clamp(22px,2.6vw,28px)] font-semibold">{t.sampleTitle}</h2>
            <p className="mt-3 text-soft">{t.sampleText}</p>
            <p className="hint mt-3">{t.sampleNote}</p>
          </div>
          <SixIBars rows={SAMPLE} label={t.sampleLabel} />
        </section>

        <section className="py-14">
          <SectionHead title={t.sixTitle} text={t.sixText} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KEYS.map((k, i) => {
              const [mean, src] = t.six[i];
              return (
                <article key={k} className="panel">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-[10px] bg-brand-tint font-display text-lg font-semibold text-brand">{k}</span>
                    <h3 className="text-[1.0625rem] font-semibold">{mean}</h3>
                  </div>
                  <p className="mt-auto border-t border-dashed border-line pt-3 text-sm text-soft">
                    <b className="font-medium text-ink">{t.from}</b> {src}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="py-4">
          <SectionHead title={t.srcTitle} text={t.srcText} />
          <div className="grid gap-4 md:grid-cols-3">
            {t.sources.map(([who, what]) => (
              <article key={who} className="panel">
                <h3 className="text-lg font-semibold">{who}</h3>
                <p className="text-[0.9375rem] text-soft">{what}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-14">
          <SectionHead title={t.stepsTitle} text={t.stepsText} />
          <ol className="grid gap-4 md:grid-cols-4">
            {t.steps.map(([title, d], i) => (
              <li key={title} className="panel">
                <span className="font-display text-sm font-medium text-orange">{t.step(i + 1)}</span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-[0.9375rem] text-soft">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pb-6">
          <div className="grid gap-4 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-[1fr_auto] sm:items-center md:p-8">
            <div>
              <h2 className="text-xl font-semibold">{t.whoTitle}</h2>
              <p className="mt-2 text-[0.9375rem] text-soft">{t.whoText}</p>
            </div>
            <Link href="/register" className="btn-primary">{t.cta}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
