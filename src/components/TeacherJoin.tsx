import Image from "next/image";
import { LINE_URL } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    join: "ร่วมทีมกับเรา",
    joinTitle: "รับสมัครครูสอนสมาธิ",
    joinText: "ร่วมเป็นครูและโค้ช PAC'C ส่งต่อทักษะสมาธิให้คนทุกวัย ไม่จำเป็นต้องมีประสบการณ์สอนสมาธิมาก่อน เรามีอบรมหลักสูตรให้",
    joinPerks: ["มีการอบรมหลักสูตรให้ครู", "สอนได้ทั้งที่ศูนย์และออนไลน์", "มีระบบช่วยบันทึกผลการเรียน"],
    joinApply: "กรอกใบสมัคร",
    joinAsk: "สอบถามทาง LINE",
    joinAlt: "โปสเตอร์รับสมัครครูสอนสมาธิ MeditSkill: ร่วมเป็นครูและโค้ช PAC'C มีอบรมหลักสูตร สอนได้ทั้งที่ศูนย์และออนไลน์ สมัครทาง LINE @meditskill",
  },
  en: {
    join: "Join our team",
    joinTitle: "We're hiring focus teachers",
    joinText: "Become a PAC'C teacher and coach and pass focus skills on to every age. No prior meditation-teaching experience needed: we train you on the program.",
    joinPerks: ["Full program training for teachers", "Teach at the center or online", "A system that records learner results for you"],
    joinApply: "Fill in the application",
    joinAsk: "Ask on LINE",
    joinAlt: "MeditSkill poster: we're hiring focus teachers. Become a PAC'C teacher and coach, with program training, teaching at the center or online. Apply on LINE @meditskill",
  },
  zh: {
    join: "加入我们",
    joinTitle: "招聘专注力老师",
    joinText: "成为 PAC'C 老师与教练，把专注力技能传递给各年龄段的人。无需专注力教学经验，我们提供课程培训。",
    joinPerks: ["提供完整课程培训", "可在中心或线上授课", "系统帮你记录学员成果"],
    joinApply: "填写申请表",
    joinAsk: "通过 LINE 咨询",
    joinAlt: "MeditSkill 招聘专注力老师海报：成为 PAC'C 老师与教练，提供课程培训，可在中心或线上授课，通过 LINE @meditskill 报名",
  },
});

// shortcut: empty until the team's Google Form exists, so the apply button falls back to LINE; paste the form's share link here
const TEACHER_FORM_URL = "";

/** Teacher recruitment band, shown on the homepage and the about page */
export async function TeacherJoin() {
  const t = T[await getLocale()];
  // The recruitment poster beside the perks and an apply button that opens the Google Form
  return (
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
  );
}
