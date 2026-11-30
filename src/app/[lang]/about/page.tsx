import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/SectionHead";
import { LINE_URL, SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "เกี่ยวกับเรา",
    desc: "MeditSkill ศูนย์พัฒนาทักษะสมาธิสำหรับทุกวัย ทีมครู PAC'C และคณะที่ปรึกษาด้านจิตวิทยา",
    eyebrow: "เกี่ยวกับ MeditSkill",
    hero: "สมาธิ คือ นวัตกรรมของชีวิต",
    heroText: "MeditSkill ศูนย์พัฒนาทักษะสมาธิเมดิทสกิล สอนทุกวัย ตั้งแต่เด็กจนถึงวัยเกษียณ ด้วยหลักสูตร PAC'C ที่พัฒนาจากผลการวิจัยระดับโลกจากประเทศญี่ปุ่น ผสมการฝึกในห้อง ออนไลน์สด และเกมที่บ้าน แล้ววัดผลให้ผู้ปกครองเห็นจริงทุกเดือน",
    values: [
      ["ฝึกทักษะ ไม่ใช่รักษา", "เราเป็นศูนย์ฝึกทักษะสมาธิ ถ้าพบสัญญาณที่ควรพบผู้เชี่ยวชาญ ครูจะแจ้งผู้ปกครองและแนะนำการส่งต่อ"],
      ["แข่งกับตัวเองเมื่อวาน", "ไม่จัดอันดับผู้เรียน ไม่มีกระดานคะแนนสาธารณะ รายงานเทียบกับเดือนก่อนของผู้เรียนคนนั้นเท่านั้น"],
      ["เก็บข้อมูลเท่าที่จำเป็น", "เก็บแค่ชื่อเล่นกับปีเกิดของผู้เรียน ตาม PDPA และขอลบข้อมูลได้ทุกเมื่อ"],
    ],
    teachersTitle: "ครูผู้สอนและที่ปรึกษา",
    teachersText: "ดูแลการสอนและมาตรฐานหลักสูตร PAC'C ทุกเลเวล",
    director: "ดร.อธิวัฒน์ ธนพัฒน์ธัญโชติ",
    directorRole: "ผู้อำนวยการ · ผู้สอน",
    directorText: "สอนและดูแลหลักสูตรสมาธิ PAC'C ทั้ง 3 เลเวล ทั้งที่ศูนย์และออนไลน์ ร่วมกำหนดเกณฑ์วัดผล 6-I และให้คำแนะนำผู้เรียนและครอบครัวในการประชุมรายเดือน",
    teamTitle: "ทีมของเรา",
    teamText: "ทุกฝ่ายทำงานร่วมกันเพื่อให้ผู้เรียนทุกวัยฝึกได้ต่อเนื่อง และเห็นผลจริง",
    team: [
      ["ครูและโค้ช PAC'C", "สอนที่ศูนย์และออนไลน์ บันทึกผลทุกคาบ สังเกตพฤติกรรม และประชุมกับผู้เรียนหรือครอบครัว"],
      ["ฝ่ายวิชาการ", "ออกแบบหลักสูตรตามช่วงวัย แผนการสอน เกณฑ์ 6-I และตรวจคุณภาพเกม"],
      ["ฝ่ายดูแลผู้เรียน", "ตอบ LINE OA จัดตารางเรียน ส่งรายงาน และรับฟังความเห็น"],
      ["ฝ่ายเทคโนโลยี", "พัฒนาเว็บแอป เกมฝึกสมอง ระบบรายงาน และดูแลความปลอดภัยของข้อมูล"],
    ],
    advisorsTitle: "คณะที่ปรึกษาประจำหลักสูตร",
    advisorsText: "ประชุมทบทวนหลักสูตรทุกไตรมาส และสุ่มตรวจรายงาน 6-I ทุกเดือน",
    advisors: [
      ["Level 1 · Awareness", "นักจิตวิทยาพัฒนาการ", "ดูความเหมาะสมของกิจกรรมตามวัย และคัดกรองผู้เรียนที่ควรส่งต่อผู้เชี่ยวชาญ"],
      ["Level 2 · Skill Building", "นักจิตวิทยาการศึกษา / นักประสาทวิทยาศาสตร์การรับรู้", "ตรวจเกมฝึกสมอง การแปลผลคลื่นสมอง และเกณฑ์ด้าน EF และ IQ"],
      ["Level 3 · Habit & Mastery", "โค้ชภาวะผู้นำ และผู้เชี่ยวชาญ Creative Computing", "ดูแล peer coaching โปรเจกต์ Scratch/Python และแนวคิด Seiso/Monozukuri"],
      ["ทุกเลเวล", "นักจิตวิทยาคลินิก และที่ปรึกษา PDPA", "รับเคสพิเศษและการส่งต่อ ดูแลจริยธรรมและความเป็นส่วนตัวของข้อมูล"],
    ],
    contact: "ติดต่อเรา",
    contactTitle: "อยากลองเรียนก่อน?",
    contactText: "จองคลาสทดลองได้เลยโดยไม่ต้องสมัครบัญชี หรือสอบถามทาง LINE OA ของศูนย์ (@meditskill)",
    trial: "จองคลาสทดลอง",
    line: "แอดไลน์ @meditskill",
  },
  en: {
    title: "About us",
    desc: "MeditSkill, a focus-skills center for every age, with PAC'C teachers and a psychology advisory board",
    eyebrow: "About MeditSkill",
    hero: "Focus is life's innovation",
    heroText: "MeditSkill is a focus-skills center teaching every age, from children to retirees, with the PAC'C program built on world-class research from Japan. We blend in-class practice, live online sessions and games at home, then show families real results every month.",
    values: [
      ["Skills training, not treatment", "We are a focus-skills center. If a teacher sees signs that call for a specialist, we tell the family and suggest a referral."],
      ["Compete with yesterday's you", "No learner rankings and no public leaderboards. Reports compare each learner only with their own previous month."],
      ["Only the data we need", "We keep just a learner's nickname and birth year, under PDPA, and you can ask us to delete it any time."],
    ],
    teachersTitle: "Teachers and advisors",
    teachersText: "Overseeing teaching and the PAC'C standard at every level",
    director: "Dr. Athiwat Thanaphatthanyachot",
    directorRole: "Director · Teacher",
    directorText: "Teaches and oversees all 3 levels of the PAC'C focus program, at the center and online, helped set the 6-I criteria, and advises learners and families at monthly meetings.",
    teamTitle: "Our team",
    teamText: "Every team works together so learners of every age keep practising and see real results",
    team: [
      ["PAC'C teachers and coaches", "Teach at the center and online, record every session, observe behaviour and meet with learners or families"],
      ["Academic team", "Designs age-based curricula, lesson plans and 6-I criteria, and checks game quality"],
      ["Learner care", "Answers LINE OA, schedules classes, sends reports and listens to feedback"],
      ["Technology", "Builds the web app, brain games and reporting, and keeps data secure"],
    ],
    advisorsTitle: "Program advisory board",
    advisorsText: "Reviews the curriculum every quarter and spot-checks 6-I reports every month",
    advisors: [
      ["Level 1 · Awareness", "Developmental psychologist", "Checks activities suit each age and screens learners who may need a specialist referral"],
      ["Level 2 · Skill Building", "Educational psychologist / cognitive neuroscientist", "Reviews brain games, brainwave interpretation and the EF and IQ criteria"],
      ["Level 3 · Habit & Mastery", "Leadership coach and Creative Computing expert", "Oversees peer coaching, Scratch/Python projects and the Seiso/Monozukuri ideas"],
      ["All levels", "Clinical psychologist and PDPA advisor", "Handles special cases and referrals, and oversees ethics and data privacy"],
    ],
    contact: "Contact us",
    contactTitle: "Want to try a class first?",
    contactText: "Book a trial class without creating an account, or ask us on the center's LINE OA (@meditskill)",
    trial: "Book a trial class",
    line: "Add LINE @meditskill",
  },
  zh: {
    title: "关于我们",
    desc: "MeditSkill 面向各年龄段的专注力训练中心，拥有 PAC'C 教师团队与心理学顾问团",
    eyebrow: "关于 MeditSkill",
    hero: "专注力，是生命的创新",
    heroText: "MeditSkill 专注力训练中心面向所有年龄段，从儿童到退休长者，采用源自日本世界级研究成果的 PAC'C 课程，结合课堂练习、线上直播课和居家游戏，每月让家长看到真实的成果。",
    values: [
      ["训练技能，而非治疗", "我们是专注力训练中心。如发现需要专业人士介入的迹象，老师会告知家长并建议转介。"],
      ["与昨天的自己比", "不给学员排名，没有公开排行榜。报告只与学员自己的上个月对比。"],
      ["只收集必要的数据", "依照 PDPA 只保存学员昵称与出生年份，可随时申请删除。"],
    ],
    teachersTitle: "授课老师与顾问",
    teachersText: "负责各级别 PAC'C 课程的教学与标准",
    director: "Athiwat Thanaphatthanyachot 博士",
    directorRole: "主任 · 授课老师",
    directorText: "在中心和线上教授并负责 PAC'C 专注力课程全部 3 个级别，参与制定 6-I 评估标准，并在每月会议中为学员和家庭提供建议。",
    teamTitle: "我们的团队",
    teamText: "各部门通力合作，让各年龄段学员持续练习并看到真实成效",
    team: [
      ["PAC'C 老师与教练", "在中心和线上授课，记录每节课成果，观察行为，并与学员或家庭开会"],
      ["教研部", "按年龄设计课程与教案，制定 6-I 标准，并审核游戏质量"],
      ["学员服务部", "回复 LINE OA，安排课表，发送报告，倾听反馈"],
      ["技术部", "开发网页应用、大脑训练游戏和报告系统，保障数据安全"],
    ],
    advisorsTitle: "课程顾问团",
    advisorsText: "每季度审查课程，每月抽查 6-I 报告",
    advisors: [
      ["Level 1 · Awareness", "发展心理学家", "评估活动是否适合各年龄段，并筛查需要转介专业人士的学员"],
      ["Level 2 · Skill Building", "教育心理学家 / 认知神经科学家", "审核大脑训练游戏、脑电波解读以及 EF 和 IQ 标准"],
      ["Level 3 · Habit & Mastery", "领导力教练与 Creative Computing 专家", "负责同伴互助、Scratch/Python 项目以及 Seiso/Monozukuri 理念"],
      ["所有级别", "临床心理学家与 PDPA 顾问", "处理特殊个案与转介，负责伦理与数据隐私"],
    ],
    contact: "联系我们",
    contactTitle: "想先试听一节课？",
    contactText: "无需注册账户即可预约体验课，或通过中心 LINE OA（@meditskill）咨询",
    trial: "预约体验课",
    line: "添加 LINE @meditskill",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

export default async function AboutPage() {
  const t = T[await getLocale()];
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <PageHero eyebrow={t.eyebrow} title={t.hero} text={t.heroText} />

        <section className="grid gap-4 md:grid-cols-3">
          {t.values.map(([title, d]) => (
            <article key={title} className="panel">
              <span className="h-1 w-10 rounded-full bg-orange" aria-hidden="true" />
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="text-[0.9375rem] text-soft">{d}</p>
            </article>
          ))}
        </section>

        <section className="py-14">
          <SectionHead title={t.teachersTitle} text={t.teachersText} />
          <article className="grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-[240px_1fr]">
            <Image
              src="/team/athiwat.webp"
              alt={t.director}
              width={1199}
              height={1312}
              sizes="(min-width: 640px) 240px, 100vw"
              className="aspect-[3/4] h-full w-full object-cover object-[62%_top] max-sm:max-h-[360px]"
              priority
            />
            <div className="grid content-center gap-3 p-6 md:p-8">
              <span className="pill-ok w-fit">{t.directorRole}</span>
              <h3 className="text-[clamp(22px,2.6vw,28px)] font-semibold">{t.director}</h3>
              <p className="text-[0.9375rem] text-soft">{t.directorText}</p>
            </div>
          </article>
        </section>

        <section className="pb-14">
          <SectionHead title={t.teamTitle} text={t.teamText} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.team.map(([title, d]) => (
              <article key={title} className="panel">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-[0.9375rem] text-soft">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pb-14">
          <SectionHead title={t.advisorsTitle} text={t.advisorsText} />
          <div className="grid gap-4 md:grid-cols-2">
            {t.advisors.map(([lvl, who, what]) => (
              <article key={lvl} className="panel">
                <span className="pill-ok w-fit">{lvl}</span>
                <h3 className="text-lg font-semibold">{who}</h3>
                <p className="text-[0.9375rem] text-soft">{what}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 pb-6">
          <div className="grid gap-6 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
            <div>
              <span className="eyebrow">{t.contact}</span>
              <h2 className="mt-3.5 text-[clamp(22px,2.6vw,28px)] font-semibold">{t.contactTitle}</h2>
              <p className="mt-2 text-[0.9375rem] text-soft">{t.contactText}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/trial" className="btn-primary">{t.trial}</Link>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.line}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
