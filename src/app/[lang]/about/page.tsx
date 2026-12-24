import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CursorGlow } from "@/components/CursorGlow";
import { Sphere } from "@/components/Logo";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { LINE_URL, SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "เกี่ยวกับเรา",
    desc: "MeditSkill ศูนย์พัฒนาทักษะสมาธิสำหรับทุกวัย ทีมครู PAC'C และคณะที่ปรึกษาด้านจิตวิทยา",
    eyebrow: "เกี่ยวกับ MeditSkill",
    hero: "MeditSkill เมดิสกิล นวัตกรรมชีวิต",
    heroText: "MeditSkill ศูนย์พัฒนาทักษะเมดิทสกิล สอนทุกวัย ตั้งแต่เด็กจนถึงวัยเกษียณ ด้วยหลักสูตร PAC'C ที่พัฒนาจากผลการวิจัยระดับโลกจากประเทศญี่ปุ่น ผสมการฝึกในห้อง ออนไลน์สด และเกมที่บ้าน แล้ววัดผลให้ผู้ปกครองเห็นจริงทุกเดือน",
    values: [
      ["ฝึกทักษะ ไม่ใช่รักษา", "เราเป็นศูนย์ฝึกทักษะสมาธิ ถ้าพบสัญญาณที่ควรพบผู้เชี่ยวชาญ ครูจะแจ้งผู้ปกครองและแนะนำการส่งต่อ"],
      ["แข่งกับตัวเองเมื่อวาน", "ไม่จัดอันดับผู้เรียน ไม่มีกระดานคะแนนสาธารณะ รายงานเทียบกับเดือนก่อนของผู้เรียนคนนั้นเท่านั้น"],
      ["เก็บข้อมูลเท่าที่จำเป็น", "เก็บแค่ชื่อเล่นกับปีเกิดของผู้เรียน ตาม PDPA และขอลบข้อมูลได้ทุกเมื่อ"],
    ],
    teachersTitle: "ครูผู้สอนและที่ปรึกษา",
    teachersText: "ดูแลการสอนและมาตรฐานหลักสูตร PAC'C ทุกระดับ",
    director: "ดร.อธิวัฒน์ ธนพัฒน์ธัญโชติ",
    directorRole: "ผู้อำนวยการ · ผู้สอน",
    directorText: "สอนและดูแลหลักสูตรสมาธิ PAC'C ทั้ง 3 ระดับ ทั้งที่ศูนย์และออนไลน์ ร่วมกำหนดเกณฑ์วัดผล 6-I และให้คำแนะนำผู้เรียนและครอบครัวในการประชุมรายเดือน",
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
      ["ระดับ 1 · ตระหนักรู้", "นักจิตวิทยาพัฒนาการ", "ดูความเหมาะสมของกิจกรรมตามวัย และคัดกรองผู้เรียนที่ควรส่งต่อผู้เชี่ยวชาญ"],
      ["ระดับ 2 · สร้างทักษะ", "นักจิตวิทยาการศึกษา / นักประสาทวิทยาศาสตร์การรับรู้", "ตรวจเกมฝึกสมอง การแปลผลคลื่นสมอง และเกณฑ์ด้าน EF และ IQ"],
      ["ระดับ 3 · นิสัยและความเชี่ยวชาญ", "โค้ชภาวะผู้นำ และผู้เชี่ยวชาญ Creative Computing", "ดูแล peer coaching โปรเจกต์ Scratch/Python และแนวคิด Seiso/Monozukuri"],
      ["ทุกระดับ", "นักจิตวิทยาคลินิก และที่ปรึกษา PDPA", "รับเคสพิเศษและการส่งต่อ ดูแลจริยธรรมและความเป็นส่วนตัวของข้อมูล"],
    ],
    join: "ร่วมทีมกับเรา",
    joinTitle: "รับสมัครครูสอนสมาธิ",
    joinText: "ร่วมเป็นครูและโค้ช PAC'C ส่งต่อทักษะสมาธิให้คนทุกวัย ไม่จำเป็นต้องมีประสบการณ์สอนสมาธิมาก่อน เรามีอบรมหลักสูตรให้",
    joinPerks: ["มีการอบรมหลักสูตรให้ครู", "สอนได้ทั้งที่ศูนย์และออนไลน์", "มีระบบช่วยบันทึกผลการเรียน"],
    joinApply: "กรอกใบสมัคร",
    joinAsk: "สอบถามทาง LINE",
    joinAlt: "โปสเตอร์รับสมัครครูสอนสมาธิ MeditSkill: ร่วมเป็นครูและโค้ช PAC'C มีอบรมหลักสูตร สอนได้ทั้งที่ศูนย์และออนไลน์ สมัครทาง LINE @meditskill",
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
    join: "Join our team",
    joinTitle: "We're hiring focus teachers",
    joinText: "Become a PAC'C teacher and coach and pass focus skills on to every age. No prior meditation-teaching experience needed: we train you on the program.",
    joinPerks: ["Full program training for teachers", "Teach at the center or online", "A system that records learner results for you"],
    joinApply: "Fill in the application",
    joinAsk: "Ask on LINE",
    joinAlt: "MeditSkill poster: we're hiring focus teachers. Become a PAC'C teacher and coach, with program training, teaching at the center or online. Apply on LINE @meditskill",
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
    join: "加入我们",
    joinTitle: "招聘专注力老师",
    joinText: "成为 PAC'C 老师与教练，把专注力技能传递给各年龄段的人。无需专注力教学经验，我们提供课程培训。",
    joinPerks: ["提供完整课程培训", "可在中心或线上授课", "系统帮你记录学员成果"],
    joinApply: "填写申请表",
    joinAsk: "通过 LINE 咨询",
    joinAlt: "MeditSkill 招聘专注力老师海报：成为 PAC'C 老师与教练，提供课程培训，可在中心或线上授课，通过 LINE @meditskill 报名",
    contact: "联系我们",
    contactTitle: "想先试听一节课？",
    contactText: "无需注册账户即可预约体验课，或通过中心 LINE OA（@meditskill）咨询",
    trial: "预约体验课",
    line: "添加 LINE @meditskill",
  },
});

const SPECKS = Array.from({ length: 20 }, (_, i) => ({ left: `${(i * 43) % 100}%`, size: 2 + (i % 3), dur: `${10 + ((i * 7) % 9)}s`, delay: `${-i * 1.2}s` }));
// One stroke icon per team (teachers, academics, learner care, technology), drawn on a 24-unit grid
const TEAM_ICONS = [
  "M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM5 20a7 7 0 0 1 14 0",
  "M4 6.5 12 3l8 3.5-8 3.5-8-3.5ZM7 8v5c0 1.7 2.2 3 5 3s5-1.3 5-3V8M20 6.5V12",
  "M4 5h16v11H9l-5 4V5ZM8 10h8M8 13h5",
  "M8 7 3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14",
];
// Advisor rows: sphere size per level; the last row ("every level") gets a ring instead
const ADVISOR_SIZE = [26, 36, 46, 0];
// shortcut: sample Unsplash photos (free license), hotlinked; swap in the center's own team and classroom photos
const TEAM_PHOTOS = ["1761604478724-13fe879468cf", "1517048676732-d65bc937f952", "1766066014237-00645c74e9c6", "1629904853893-c2c8981a1dc5"];
const CENTER_PHOTOS = ["1769095212439-fee82c0386a7", "1588075592405-d3d4f0846961", "1758274525122-25d1fa65d256", "1536148935331-408321065b18"];
// shortcut: empty until the team's Google Form exists, so the apply button falls back to LINE; paste the form's share link here
const TEACHER_FORM_URL = "";
const unsplash = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=72`;

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

export default async function AboutPage() {
  const t = T[await getLocale()];
  return (
    <div className="theme-dark page-glow flex-1 bg-bg text-ink">
      <CursorGlow />
      <SiteHeader />

      <main>
        {/* Hero: the motto stacked one word per line (the linking word outlined) beside a meditation orb that sends out slow ripples, with the three values floating round it */}
        <section className="band-dark relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            {SPECKS.map((s) => (
              <span key={s.left + s.delay} className="absolute -bottom-4 animate-[speck-up_linear_infinite] rounded-full bg-[#FFBA77] shadow-[0_0_8px_#FF8319]" style={{ left: s.left, width: s.size, height: s.size, animationDuration: s.dur, animationDelay: s.delay }} />
            ))}
          </div>
          <div className="wrap-wide grid min-h-[calc(100svh-73px)] items-center gap-14 py-16 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <span className="kicker animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards]">{t.eyebrow}</span>
              <h1 className="mt-6 text-[clamp(44px,5.8vw,92px)] leading-[1.15] font-bold">
                {t.hero.split(" ").map((w, i) => (
                  <span
                    key={w + i}
                    className={`block w-fit whitespace-nowrap animate-[word-in_1s_cubic-bezier(0.2,0.7,0.2,1)_backwards] ${i % 2 ? "text-transparent [-webkit-text-stroke:2px_#FDA85A]" : "text-gradient"}`}
                    style={{ animationDelay: `${0.25 + i * 0.22}s` }}
                  >
                    {w}
                  </span>
                ))}
              </h1>
              <span aria-hidden="true" className="mt-8 block h-1 w-28 origin-left animate-[draw-x_1.2s_1.1s_cubic-bezier(0.2,0.7,0.2,1)_backwards] rounded-full bg-[linear-gradient(90deg,#F27A12,#FFC94D)]" />
              <p className="mt-8 max-w-[34em] animate-[rise_0.9s_1.3s_cubic-bezier(0.2,0.7,0.2,1)_backwards] text-lg leading-relaxed text-white/75">{t.heroText}</p>
            </div>

            <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[540px] animate-[fade-in_1.4s_0.3s_ease-out_both]">
              {/* Ripples: four rings leave the orb in turn, like a slow breath */}
              {[0, 1, 2, 3].map((n) => (
                <span key={n} className="absolute inset-[30%] animate-[ring-pulse_6s_ease-out_infinite] rounded-full border border-[#FDA85A]/60" style={{ animationDelay: `${n * 1.5}s` }} />
              ))}
              <span className="absolute inset-[4%] animate-[orbit_50s_linear_infinite] rounded-full border border-dashed border-[#FDA85A]/20" />
              <span className="absolute inset-[18%] animate-[orb-breathe_6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.45),transparent)] blur-2xl" />
              {/* The logo's own sphere, so the orb matches the brand mark */}
              <span className="absolute inset-[30%] rounded-full shadow-[0_0_90px_rgba(255,131,25,.65)]">
                <Sphere className="size-full" id="about-orb" />
              </span>
              {/* The three values as glass chips floating at different corners */}
              {t.values.map(([title], i) => (
                <span
                  key={title}
                  className={`absolute animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards] ${["top-[10%] left-0 lg:-left-[4%]", "top-[46%] right-0 lg:-right-[6%]", "bottom-[8%] left-[6%]"][i]}`}
                  style={{ animationDelay: `${1.4 + i * 0.25}s` }}
                >
                  <span className="flex animate-[orb-float_6s_ease-in-out_infinite] items-center gap-2.5 rounded-2xl border border-white/15 bg-[#0b1036]/75 px-4 py-2.5 text-[15px] font-semibold whitespace-nowrap shadow-[0_14px_40px_-12px_rgba(0,0,0,.7)] backdrop-blur-md" style={{ animationDelay: `${i * -2}s` }}>
                    <span className="grid size-6 place-items-center rounded-full bg-[#FDA85A] font-display text-xs font-bold text-[#2a1600]">{i + 1}</span>
                    {title}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Values: three cards, each with a giant outlined number and an orange rule that draws in */}
        <section className="band-dark py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="reveal-group grid gap-5 md:grid-cols-3">
              {t.values.map(([title, d], i) => (
                <article key={title} className="group relative isolate flex flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[.03] p-7 transition duration-500 hover:-translate-y-1.5 hover:border-[#FDA85A]/50 hover:shadow-[0_30px_70px_-30px_rgba(242,122,18,.6)]">
                  <span aria-hidden="true" className="absolute -top-6 -right-2 -z-10 font-display text-[140px] leading-none font-bold text-transparent opacity-50 transition duration-500 [-webkit-text-stroke:1px_rgb(253_168_90/.45)] group-hover:opacity-100">
                    0{i + 1}
                  </span>
                  <span aria-hidden="true" className="draw-x h-1 w-12 rounded-full bg-[linear-gradient(90deg,#F27A12,#FFC94D)]" style={{ animationDelay: `${0.4 + i * 0.15}s` }} />
                  <h2 className="text-[clamp(20px,2vw,24px)] font-semibold">{title}</h2>
                  <p className="text-[0.9375rem] text-white/70">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Center photos: a staggered strip, every other photo set lower; each one zooms gently on hover */}
        <section aria-hidden="true" className="band-dark pb-8">
          <div className="wrap-wide reveal">
            <div className="reveal-group grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
              {CENTER_PHOTOS.map((id, i) => (
                <div key={id} className={`group relative overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_70px_-30px_rgba(0,0,0,.8)] ${i % 2 ? "lg:mt-16" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- sample hotlinked photo */}
                  <img src={unsplash(id, 600, 760)} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(7_11_36/.65))]" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Director: photo in a glowing frame with an orbit ring behind it */}
        <section className="band-dark py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.teachersTitle}</h2>
              <p className="max-w-[30em] text-white/65">{t.teachersText}</p>
            </div>
            <article className="grid items-center gap-10 md:grid-cols-[minmax(240px,380px)_1fr] md:gap-16">
              <div className="relative mx-auto w-full max-w-[380px]">
                <span aria-hidden="true" className="absolute -inset-6 animate-[orbit_30s_linear_infinite] rounded-full border border-dashed border-[#FDA85A]/30" />
                <span aria-hidden="true" className="absolute inset-[10%] animate-[orb-breathe_6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.5),transparent)] blur-xl" />
                <div className="relative overflow-hidden rounded-[32px] border border-[#FDA85A]/40 shadow-[0_30px_80px_-20px_rgba(242,122,18,.55)]">
                  <Image
                    src="/team/athiwat.webp"
                    alt={t.director}
                    width={1199}
                    height={1312}
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="aspect-[4/5] w-full object-cover object-[62%_top]"
                    priority
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(transparent,rgb(7_11_36/.7))]" />
                </div>
              </div>
              <div>
                <span className="inline-block rounded-full border border-[#FDA85A]/40 bg-[#FDA85A]/10 px-4 py-1.5 text-sm font-medium text-[#FFC994]">{t.directorRole}</span>
                <h3 className="mt-5 text-[clamp(28px,3.4vw,44px)] leading-tight font-bold">{t.director}</h3>
                <span aria-hidden="true" className="draw-x mt-6 block h-0.5 w-24 bg-[linear-gradient(90deg,#F27A12,transparent)]" />
                <p className="mt-6 max-w-[36em] text-[17px] leading-relaxed text-white/75">{t.directorText}</p>
              </div>
            </article>
          </div>
        </section>

        {/* Team: four cards hanging off a line that draws across */}
        <section className="band-dark py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.teamTitle}</h2>
              <p className="max-w-[30em] text-white/65">{t.teamText}</p>
            </div>
            <div className="relative">
              <span aria-hidden="true" className="draw-x absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 bg-[linear-gradient(90deg,#FDA85A,#FFC94D,#FDA85A)] shadow-[0_0_10px_#F27A12] lg:block" />
              <div className="reveal-group grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {t.team.map(([title, d], i) => (
                  <article key={title} className="group relative flex flex-col items-center gap-4 text-center">
                    <span className="relative z-10 grid size-16 place-items-center rounded-full border-2 border-[#FDA85A] bg-[#0b1036] text-[#FFC994] shadow-[0_0_24px_rgba(242,122,18,.5)] transition duration-500 group-hover:scale-110 group-hover:bg-[#FDA85A] group-hover:text-[#2a1600]">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d={TEAM_ICONS[i]} />
                      </svg>
                    </span>
                    <div className="w-full flex-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[.03] transition duration-300 group-hover:-translate-y-1 group-hover:border-[#FDA85A]/45">
                      {/* Masked (not overlaid) so the photo fades into the translucent card without a seam line */}
                      <div className="relative overflow-hidden [mask-image:linear-gradient(180deg,#000_45%,transparent)]">
                        {/* eslint-disable-next-line @next/next/no-img-element -- sample hotlinked photo */}
                        <img src={unsplash(TEAM_PHOTOS[i], 640, 420)} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover transition duration-700 group-hover:scale-105" />
                      </div>
                      <div className="p-6 pt-4">
                        <h3 className="text-lg font-semibold">{title}</h3>
                        <p className="mt-2 text-[0.9375rem] text-white/65">{d}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Advisors: one row per level, the sphere growing with the level; "every level" is a ring that holds them all */}
        <section className="band-dark py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.advisorsTitle}</h2>
              <p className="max-w-[30em] text-white/65">{t.advisorsText}</p>
            </div>
            <ol className="reveal-group grid gap-4">
              {t.advisors.map(([lvl, who, what], i) => (
                <li key={lvl} className="group grid items-center gap-5 rounded-3xl border border-white/10 bg-white/[.03] p-6 transition duration-500 hover:border-[#FDA85A]/50 hover:bg-white/[.05] md:grid-cols-[72px_1fr_1.3fr] md:gap-8 md:p-7">
                  <span aria-hidden="true" className="grid size-[72px] place-items-center">
                    {ADVISOR_SIZE[i] ? (
                      <span className="rounded-full bg-[radial-gradient(circle_at_38%_30%,#FFF4E6,#FDA85A_45%,#F27A12)] shadow-[0_0_24px_rgba(242,122,18,.55)] transition duration-500 group-hover:scale-125" style={{ width: ADVISOR_SIZE[i], height: ADVISOR_SIZE[i] }} />
                    ) : (
                      <span className="size-[54px] animate-[orbit_12s_linear_infinite] rounded-full border-2 border-dashed border-[#FDA85A] shadow-[0_0_20px_rgba(242,122,18,.4)]" />
                    )}
                  </span>
                  <div>
                    <span className="font-display text-sm font-semibold tracking-wide text-[#FDA85A]">{lvl}</span>
                    <h3 className="mt-1 text-lg leading-snug font-semibold">{who}</h3>
                  </div>
                  <p className="text-[0.9375rem] text-white/70">{what}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Join: the recruitment poster beside the perks and an apply button that opens the Google Form */}
        <section id="join" className="band-dark scroll-mt-20 py-20 md:py-28">
          <div className="wrap-wide reveal grid items-center gap-10 md:grid-cols-[minmax(260px,440px)_1fr] md:gap-16">
            <div className="relative mx-auto w-full max-w-[440px]">
              <span aria-hidden="true" className="absolute inset-[8%] animate-[orb-breathe_6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.5),transparent)] blur-2xl" />
              <Image
                src="/join/teacher-poster.webp"
                alt={t.joinAlt}
                width={1122}
                height={1402}
                sizes="(min-width: 768px) 440px, 100vw"
                className="relative w-full rounded-[28px] border border-[#FDA85A]/40 shadow-[0_30px_80px_-20px_rgba(242,122,18,.55)]"
              />
            </div>
            <div>
              <span className="kicker">{t.join}</span>
              <h2 className="mt-4 text-[clamp(28px,3.8vw,52px)] leading-[1.3] font-semibold">{t.joinTitle}</h2>
              <p className="mt-4 max-w-[34em] text-white/75">{t.joinText}</p>
              <ul className="mt-8 grid gap-3">
                {t.joinPerks.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[17px]">
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#FDA85A] text-[#2a1600]">
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={TEACHER_FORM_URL || LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">{t.joinApply}</a>
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.joinAsk}</a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact: giant outlined words drift past behind a breathing glow */}
        <section id="contact" className="band-dark relative isolate scroll-mt-20 overflow-hidden py-24 md:py-32">
          <div aria-hidden="true" className="marquee absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 [mask-image:none]">
            <div className="marquee-track gap-12">
              {[0, 1].map((k) => (
                <span key={k} className="font-display text-[clamp(64px,11vw,170px)] leading-none font-bold whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgb(253_168_90/.3)]">
                  MeditSkill · PAC&apos;C · 6-I ·
                </span>
              ))}
            </div>
          </div>
          <div className="wrap-wide reveal relative grid place-items-center text-center">
            <span aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-[440px] -translate-1/2 animate-[orb-breathe_5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.4),transparent)]" />
            <span className="kicker">{t.contact}</span>
            <h2 className="mt-4 text-[clamp(28px,3.8vw,52px)] leading-[1.3] font-semibold">{t.contactTitle}</h2>
            <p className="mt-4 max-w-[34em] text-white/75">{t.contactText}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/trial" className="btn-primary">{t.trial}</Link>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.line}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
