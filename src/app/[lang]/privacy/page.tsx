import type { Metadata } from "next";
import { PageHero } from "@/components/SectionHead";
import { LINE_URL, SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "นโยบายความเป็นส่วนตัว",
    desc: "MeditSkill เก็บ ใช้ และดูแลข้อมูลส่วนบุคคลอย่างไร ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
    heroText: "MeditSkill (ศูนย์พัฒนาทักษะสมาธิเมดิทสกิล) เก็บข้อมูลเท่าที่จำเป็นต่อการสอนและการวัดผล ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 หน้านี้อธิบายว่าเราเก็บอะไร ใช้ทำอะไร และคุณมีสิทธิ์อะไรบ้าง",
    updated: "ปรับปรุงล่าสุด 26 พฤศจิกายน 2569",
    translation: "",
    h: ["1. ข้อมูลที่เราเก็บ", "2. เราใช้ข้อมูลทำอะไร", "3. ข้อมูลของผู้เยาว์", "4. ใครเห็นข้อมูลของคุณ", "5. การเก็บรักษาและความปลอดภัย", "6. สิทธิ์ของคุณ", "7. ติดต่อเรา"],
    collect: [
      ["บัญชีผู้ปกครองหรือผู้เรียน", "ชื่อ-นามสกุล อีเมล เบอร์โทร รหัสผ่าน (เก็บแบบเข้ารหัส เราอ่านไม่ได้)"],
      ["ข้อมูลผู้เรียน", "ชื่อเล่น และปีเกิดหรืออายุ เพื่อจัดช่วงวัย เราไม่เก็บชื่อจริง รูปถ่าย โรงเรียน หรือเลขบัตรประชาชนของผู้เรียน"],
      ["ผลการเรียน", "คะแนนเกมฝึกสมอง ความแม่นยำ ความไว การเช็กชื่อ ภารกิจประจำวัน และบันทึกของครู ใช้คำนวณรายงาน 6-I"],
      ["การชำระเงิน", "ยอดเงิน วันที่ และรูปสลิปโอนเงินที่อัปโหลด เราไม่เก็บเลขบัตรหรือเลขบัญชีธนาคาร"],
      ["จองคลาสทดลอง", "ชื่อ เบอร์โทร ชื่อเล่นและอายุของผู้เรียน และข้อความที่ฝากถึงครู"],
      ["ข้อมูลทางเทคนิค", "คุกกี้ที่จำเป็นต่อการล็อกอินและจำภาษาที่เลือกเท่านั้น เราไม่ใช้คุกกี้โฆษณาหรือติดตามข้ามเว็บ"],
    ],
    use: [
      "ให้บริการคลาสเรียน จัดตาราง เช็กชื่อ และรับแจ้งลา",
      "ทำรายงานพัฒนาการ 6-I รายเดือน เทียบกับตัวผู้เรียนเองเท่านั้น ไม่จัดอันดับหรือเปิดเผยคะแนนต่อผู้อื่น",
      "ตรวจสลิปและยืนยันการชำระเงิน",
      "ติดต่อเรื่องคลาสเรียน คลาสทดลอง และแจ้งข่าวที่เกี่ยวกับการเรียนของคุณ",
      "ดูแลความปลอดภัยของระบบและป้องกันการใช้งานที่ผิดปกติ",
    ],
    useBasis: "ฐานทางกฎหมายที่เราใช้คือ การปฏิบัติตามสัญญาให้บริการ ความยินยอมที่คุณให้ตอนสมัครหรือจองคลาส และประโยชน์โดยชอบด้วยกฎหมายในการดูแลความปลอดภัยของระบบ เราไม่ขาย ไม่ให้เช่า และไม่ใช้ข้อมูลของคุณเพื่อโฆษณา",
    minor: [
      "ผู้เรียนอายุต่ำกว่า 20 ปี ต้องให้ผู้ปกครองเป็นผู้สมัครบัญชีและเพิ่มข้อมูลผู้เรียน ผู้ปกครองเป็นผู้ให้ความยินยอมแทน และขอดู แก้ไข หรือลบข้อมูลของผู้เรียนได้ทุกเมื่อ",
      "ผลเกมและรายงาน 6-I เป็นเครื่องมือติดตามการฝึกทักษะ ไม่ใช่การวินิจฉัยทางการแพทย์หรือจิตวิทยา ถ้าครูพบสัญญาณที่ควรพบผู้เชี่ยวชาญ จะแจ้งผู้ปกครองก่อนเสมอ และไม่ส่งข้อมูลให้ผู้อื่นโดยไม่ได้รับความยินยอม",
    ],
    share: [
      "ผู้ปกครองเห็นเฉพาะข้อมูลของผู้เรียนในบัญชีตัวเอง",
      "ครูเห็นเฉพาะผู้เรียนในคลาสที่ตัวเองสอน",
      "ผู้ดูแลระบบของ MeditSkill เห็นข้อมูลเพื่อตรวจสลิป จัดคลาส และดูแลผู้เรียน",
      "ผู้ให้บริการระบบที่เราใช้ เช่น ผู้ให้บริการฐานข้อมูลและคลาวด์ (Supabase) และผู้ให้บริการโฮสต์เว็บ ซึ่งเก็บข้อมูลแทนเราภายใต้สัญญาคุ้มครองข้อมูล และอาจตั้งเซิร์ฟเวอร์อยู่นอกประเทศไทย",
      "หน่วยงานรัฐ เฉพาะเมื่อกฎหมายกำหนด",
    ],
    keep: [
      "ข้อมูลส่งผ่านการเชื่อมต่อที่เข้ารหัส (HTTPS) ฐานข้อมูลจำกัดสิทธิ์ทุกตารางให้แต่ละคนเห็นเฉพาะข้อมูลที่เกี่ยวข้อง รูปสลิปเก็บในพื้นที่ส่วนตัวที่เปิดดูได้ด้วยลิงก์ชั่วคราวเท่านั้น",
      "เราเก็บข้อมูลตลอดที่บัญชียังใช้งาน และลบหรือทำให้ระบุตัวตนไม่ได้ภายใน 90 วันหลังได้รับคำขอลบ ยกเว้นหลักฐานการชำระเงินที่ต้องเก็บตามกฎหมายบัญชีและภาษี ข้อมูลการจองคลาสทดลองที่ไม่ได้สมัครเรียนต่อ เราลบภายใน 1 ปี",
    ],
    rights: [
      ["ขอดูและขอสำเนา", "ข้อมูลที่เราเก็บเกี่ยวกับคุณหรือผู้เรียนในความดูแล"],
      ["ขอแก้ไข", "ข้อมูลที่ไม่ถูกต้องหรือไม่เป็นปัจจุบัน"],
      ["ขอลบ", "บัญชีและข้อมูลผู้เรียนทั้งหมด หรือขอให้ทำให้ระบุตัวตนไม่ได้"],
      ["ขอระงับหรือคัดค้าน", "การใช้ข้อมูลบางส่วน เช่น ไม่รับข่าวสาร"],
      ["ขอโอนย้าย", "รับข้อมูลในรูปแบบไฟล์ที่อ่านได้ด้วยเครื่อง"],
      ["ถอนความยินยอม", "ได้ทุกเมื่อ ไม่กระทบสิ่งที่ทำไปแล้วก่อนถอน แต่อาจใช้บริการบางส่วนต่อไม่ได้"],
    ],
    rightsHow: "แจ้งคำขอได้ทาง LINE OA เราจะตอบกลับภายใน 30 วัน ถ้าเห็นว่าเราใช้ข้อมูลไม่ถูกต้อง คุณร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) ได้",
    contactName: "MeditSkill ศูนย์พัฒนาทักษะสมาธิเมดิทสกิล",
    changes: "ถ้าเราปรับนโยบายนี้ในส่วนสำคัญ จะแจ้งผ่าน LINE OA หรือในเว็บก่อนมีผลบังคับใช้",
  },
  en: {
    title: "Privacy policy",
    desc: "How MeditSkill collects, uses and protects personal data under Thailand's Personal Data Protection Act B.E. 2562 (PDPA)",
    heroText: "MeditSkill collects only the data needed for teaching and measuring progress, under Thailand's Personal Data Protection Act B.E. 2562 (2019). This page explains what we collect, what we use it for and what rights you have.",
    updated: "Last updated 26 November 2026",
    translation: "This is a translation for convenience. If it differs from the Thai version, the Thai version applies.",
    h: ["1. Data we collect", "2. How we use data", "3. Data about minors", "4. Who sees your data", "5. Retention and security", "6. Your rights", "7. Contact us"],
    collect: [
      ["Parent or learner account", "Full name, email, phone number and password (stored encrypted; we can't read it)"],
      ["Learner details", "Nickname and birth year or age, to assign an age group. We don't collect a learner's real name, photo, school or national ID number"],
      ["Learning results", "Brain-game scores, accuracy, speed, attendance, daily missions and teacher notes, used to calculate the 6-I report"],
      ["Payments", "Amount, date and the uploaded transfer slip. We don't store card or bank account numbers"],
      ["Trial bookings", "Name, phone number, learner's nickname and age, and any message for the teacher"],
      ["Technical data", "Only the cookies needed to keep you logged in and remember your language. No advertising or cross-site tracking cookies"],
    ],
    use: [
      "Running classes, scheduling, roll call and leave requests",
      "Producing the monthly 6-I report, compared only with the learner's own past results; we never rank learners or share scores with others",
      "Checking slips and confirming payments",
      "Contacting you about classes, trial classes and news related to your learning",
      "Keeping the system secure and preventing misuse",
    ],
    useBasis: "Our legal bases are performance of the service contract, the consent you give when signing up or booking, and our legitimate interest in keeping the system secure. We don't sell, rent or use your data for advertising.",
    minor: [
      "For learners under 20, a parent or guardian must create the account and add the learner. The parent gives consent on the learner's behalf and can view, correct or delete the learner's data at any time.",
      "Game results and the 6-I report are tools for tracking skill practice, not a medical or psychological diagnosis. If a teacher sees signs that call for a specialist, we always tell the parent first and never share data without consent.",
    ],
    share: [
      "Parents see only the learners in their own account",
      "Teachers see only learners in the classes they teach",
      "MeditSkill administrators see data to check slips, organise classes and look after learners",
      "Service providers we use, such as our database and cloud provider (Supabase) and web host, store data on our behalf under data-protection agreements and may have servers outside Thailand",
      "Government authorities, only when required by law",
    ],
    keep: [
      "Data travels over encrypted connections (HTTPS). Every database table is access-restricted so each person sees only the data relevant to them. Slips are stored privately and can only be opened with a temporary link.",
      "We keep data while the account is active, and delete or anonymise it within 90 days of a deletion request, except payment records we must keep under accounting and tax law. Trial bookings that don't lead to enrolment are deleted within 1 year.",
    ],
    rights: [
      ["Access and copy", "The data we hold about you or the learners in your care"],
      ["Correction", "Data that is wrong or out of date"],
      ["Deletion", "Your account and all learner data, or anonymisation"],
      ["Restriction or objection", "To some uses, such as not receiving news"],
      ["Portability", "Receive your data in a machine-readable file"],
      ["Withdraw consent", "At any time. This doesn't affect what was done before, but some services may stop working"],
    ],
    rightsHow: "Send requests via our LINE OA and we'll reply within 30 days. If you believe we've misused your data, you can complain to Thailand's Personal Data Protection Committee Office (PDPC).",
    contactName: "MeditSkill focus-skills center",
    changes: "If we make significant changes to this policy, we'll announce them on LINE OA or the website before they take effect.",
  },
  zh: {
    title: "隐私政策",
    desc: "MeditSkill 如何依据泰国《个人数据保护法》B.E. 2562（PDPA）收集、使用和保护个人数据",
    heroText: "MeditSkill 专注力训练中心依据泰国《个人数据保护法》B.E. 2562（2019 年），只收集教学和评估所必需的数据。本页说明我们收集什么、用于何处，以及你享有哪些权利。",
    updated: "最近更新：2026 年 11 月 26 日",
    translation: "本页为方便阅读的译文，如与泰文版本有出入，以泰文版本为准。",
    h: ["1. 我们收集的数据", "2. 数据用途", "3. 未成年人数据", "4. 谁能看到你的数据", "5. 存储与安全", "6. 你的权利", "7. 联系我们"],
    collect: [
      ["家长或学员账户", "姓名、邮箱、电话、密码（加密存储，我们无法读取）"],
      ["学员信息", "昵称以及出生年份或年龄，用于分配年龄组。我们不收集学员的真实姓名、照片、学校或身份证号码"],
      ["学习成果", "大脑训练游戏分数、准确率、反应速度、出勤、每日任务和老师记录，用于计算 6-I 报告"],
      ["付款", "金额、日期和上传的转账凭证。我们不保存银行卡号或银行账号"],
      ["预约体验课", "姓名、电话、学员昵称和年龄，以及给老师的留言"],
      ["技术数据", "仅使用登录和记住所选语言所必需的 Cookie，不使用广告或跨站追踪 Cookie"],
    ],
    use: [
      "提供课程服务、安排课表、点名和处理请假",
      "制作每月 6-I 成长报告，只与学员自己比较，不排名也不向他人公开分数",
      "核对转账凭证并确认付款",
      "就课程、体验课及与你学习相关的消息联系你",
      "维护系统安全，防止异常使用",
    ],
    useBasis: "我们依据的法律基础是履行服务合同、你在注册或预约时给予的同意，以及维护系统安全的正当利益。我们不出售、不出租，也不将你的数据用于广告。",
    minor: [
      "未满 20 岁的学员须由家长注册账户并添加学员信息。家长代为给予同意，并可随时查看、更正或删除学员数据。",
      "游戏结果和 6-I 报告是追踪技能练习的工具，并非医学或心理诊断。如老师发现需要专业人士介入的迹象，一定会先告知家长，未经同意不会将数据提供给他人。",
    ],
    share: [
      "家长只能看到自己账户内学员的数据",
      "老师只能看到自己所教班级的学员",
      "MeditSkill 管理员为核对付款凭证、安排课程和照顾学员而查看数据",
      "我们使用的服务提供商，例如数据库与云服务（Supabase）和网站托管服务，依据数据保护协议代我们存储数据，服务器可能位于泰国境外",
      "政府机关，仅限法律要求时",
    ],
    keep: [
      "数据通过加密连接（HTTPS）传输。数据库每张表都设有权限限制，每个人只能看到与自己相关的数据。转账凭证存放在私有空间，只能通过临时链接查看。",
      "账户使用期间我们会保存数据，收到删除请求后 90 天内删除或匿名化，但依会计和税法须保存的付款记录除外。未继续报名的体验课预约数据将在 1 年内删除。",
    ],
    rights: [
      ["查阅与复制", "我们保存的关于你或你监护学员的数据"],
      ["更正", "不正确或已过时的数据"],
      ["删除", "账户及全部学员数据，或要求匿名化"],
      ["限制或反对", "部分数据用途，例如不接收消息"],
      ["数据可携", "以机器可读的文件格式获取你的数据"],
      ["撤回同意", "可随时撤回，不影响撤回前已进行的处理，但部分服务可能无法继续使用"],
    ],
    rightsHow: "可通过 LINE OA 提出请求，我们会在 30 天内回复。如认为我们不当使用了你的数据，可向泰国个人数据保护委员会办公室（PDPC）投诉。",
    contactName: "MeditSkill 专注力训练中心",
    changes: "如本政策有重大修改，我们会在生效前通过 LINE OA 或网站通知。",
  },
});

const IDS = ["h-collect", "h-use", "h-minor", "h-share", "h-keep", "h-rights", "h-contact"];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-3 border-t border-line py-8">
      <h2 id={id} className="text-xl font-semibold">{title}</h2>
      <div className="grid gap-3 text-[16px] leading-relaxed text-soft">{children}</div>
    </section>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

export default async function PrivacyPage() {
  const t = T[await getLocale()];
  return (
    <>
      <SiteHeader />
      <main className="wrap max-w-[860px]">
        <PageHero eyebrow="PDPA" title={t.title} text={t.heroText}>
          <p className="hint mt-3">{t.updated}</p>
          {t.translation && <p className="hint mt-1">{t.translation}</p>}
        </PageHero>

        <Section id={IDS[0]} title={t.h[0]}>
          <dl className="grid gap-3">
            {t.collect.map(([title, d]) => (
              <div key={title} className="rounded-xl border border-line bg-surface p-4">
                <dt className="font-semibold text-ink">{title}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id={IDS[1]} title={t.h[1]}>
          <ul className="grid list-disc gap-1.5 pl-6">
            {t.use.map((u) => <li key={u}>{u}</li>)}
          </ul>
          <p>{t.useBasis}</p>
        </Section>

        <Section id={IDS[2]} title={t.h[2]}>
          {t.minor.map((p) => <p key={p}>{p}</p>)}
        </Section>

        <Section id={IDS[3]} title={t.h[3]}>
          <ul className="grid list-disc gap-1.5 pl-6">
            {t.share.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </Section>

        <Section id={IDS[4]} title={t.h[4]}>
          {t.keep.map((p) => <p key={p}>{p}</p>)}
        </Section>

        <Section id={IDS[5]} title={t.h[5]}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {t.rights.map(([title, d]) => (
              <li key={title} className="rounded-xl border border-line bg-surface p-4">
                <b className="block font-semibold text-ink">{title}</b>
                {d}
              </li>
            ))}
          </ul>
          <p>{t.rightsHow}</p>
        </Section>

        <Section id={IDS[6]} title={t.h[6]}>
          <p>
            {t.contactName} ·{" "}
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-brand">LINE @meditskill</a>
          </p>
          <p>{t.changes}</p>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
