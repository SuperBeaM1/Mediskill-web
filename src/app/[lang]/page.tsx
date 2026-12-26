import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { Sphere } from "@/components/Logo";
import { ArticleDialog } from "@/components/ArticleDialog";
import { HeroVideo } from "@/components/HeroVideo";
import { PromoVideo } from "@/components/PromoVideo";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { LINE_URL, SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { SixIRadar } from "@/components/SixIRadar";
import { SectionHead } from "@/components/SectionHead";
import { TeacherJoin } from "@/components/TeacherJoin";
import { dict, INTL_LOCALE } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { RESEARCH, researchPhoto } from "@/lib/research";

const T = dict({
  th: {
    six: ["ตรรกะและความจำ", "คุมตัวเองและคิดยืดหยุ่น", "รู้จักและคุมอารมณ์", "อดทน ลุกขึ้นใหม่หลังพลาด", "วินัยและคุณธรรม", "สังคมและภาวะผู้นำ"],
    sixMore: "ดูว่าแต่ละด้านวัดจากอะไร",
    phoneTitle: "รายงานเดือนนี้",
    sampleNote: "ข้อมูลตัวอย่าง ไม่ใช่ผลของผู้เรียนจริง",
    pillarsEyebrow: "หลักสูตร PAC'C",
    researchEyebrow: "ข่าวงานวิจัย",
    researchTitle: "งานวิจัยเบื้องหลังการฝึก",
    researchText: "สรุปงานวิจัยด้านสมาธิและสมองที่หลักสูตร PAC'C นำมาใช้ อ่านง่าย ใช้ได้จริงในบ้าน",
    readMore: "อ่านต่อ",
    sampleArticle: "บทความตัวอย่าง รอเนื้อหาและแหล่งอ้างอิงจริงจากทีมวิชาการ",
    applies: "MeditSkill นำมาใช้อย่างไร",
    close: "ปิด",
    mediaEyebrow: "ข่าวสารและกิจกรรม",
    mediaTitle: "บรรยากาศจริงในห้องเรียน",
    mediaText: "ดูคลิปและโปสเตอร์กิจกรรมล่าสุดของศูนย์ คอร์สใหม่ เวิร์กช็อป และโปรโมชันประจำเดือน",
    clipTag: "คลิปแนะนำ",
    clipTitle: "1 วันของเด็กที่ฝึกทักษะสมาธิกับ MeditSkill",
    play: "เล่นคลิป",
    sample: "ตัวอย่าง",
    hoverHint: "เอาเมาส์ชี้เพื่อหยุด",
    promos: [
      ["เปิดรับสมัคร", "คอร์สปิดเทอม ซัมเมอร์ 2027", "เริ่ม 1 เม.ย. · รับ 12 คนต่อห้อง"],
      ["เวิร์กช็อป", "ผู้ปกครองฝึกทักษะสมาธิไปพร้อมลูก", "ทุกเสาร์ที่ 2 ของเดือน"],
      ["โปรโมชัน", "Bundle ระดับ 1–3 ประหยัดกว่า", "จองภายในเดือนนี้"],
      ["ค่ายสมาธิ", "ค่าย 2 วัน 1 คืน ใกล้ชิดธรรมชาติ", "สำหรับอายุ 9–15 ปี"],
      ["ออนไลน์", "เรียนสดจากบ้าน ได้ผลเท่าที่ศูนย์", "ผ่าน Zoom กลุ่มเล็ก"],
      ["ผลลัพธ์", "รายงาน 6-I ชุดใหม่ อ่านง่ายขึ้น", "ส่งทุกต้นเดือน"],
    ],
    ctaEyebrow: "เริ่มต้นวันนี้",
    ctaTitle: "ลองฝึกทักษะสมาธิกับเรา 1 คาบ ก่อนตัดสินใจ",
    ctaText: "เลือกรอบที่สะดวก ที่ศูนย์หรือออนไลน์ ไม่ต้องสมัครบัญชีก่อน ทีมงานจะโทรยืนยันภายใน 1 วันทำการ",
    ctaLine: "สอบถามทาง LINE",
    eyebrow: "ศูนย์พัฒนาทักษะเมดิสกิล",
    h1a: "MeditSkill เมดิสกิล",
    h1b: "นวัตกรรมชีวิต",
    trial: "จองคลาสทดลอง",
    courses: "ดูหลักสูตร",
    stats: [["3", "ระดับ 10–50 ชม."], ["8", "เกมฝึกสมอง"], ["6", "ด้านในรายงาน 6-I"]],
    trustLabel: "จุดที่มั่นใจได้",
    trust: [["ครูผ่านการอบรม PAC'C", "ใช้คู่มือการสอนมาตรฐานเดียวกัน"], ["รายงานทุกเดือน", "คะแนนจริงจากเกมและบันทึกครู"], ["ข้อมูลปลอดภัยตาม PDPA", "เก็บผู้เรียนแค่ชื่อเล่นกับปีเกิด"]],
    originEyebrow: "ที่มาของ PAC'C",
    originTitle: "พัฒนาจากผลการวิจัยระดับโลกจากญี่ปุ่น",
    originText: "เพราะสมาธิ คือ นวัตกรรมของชีวิต ทักษะเดียวที่ทำให้ทุกอย่างในชีวิตดีขึ้น ตั้งแต่การเรียน การทำงาน ไปจนถึงการใช้ชีวิตหลังเกษียณ",
    chatLabel: "ถาม-ตอบ",
    chatHint: "คำถามที่ผู้ปกครองถามบ่อย",
    askLine: "ถามเพิ่มทาง LINE",
    chatEnd: "ลองฝึกด้วยตัวเอง 1 คาบก่อนตัดสินใจ",
    chat: [
      ["PAC'C มาจากไหนคะ?", "หลักสูตร PAC'C พัฒนาจากผลการวิจัยระดับโลกจากประเทศญี่ปุ่น ว่าด้วยการฝึกทักษะสมาธิ ความจำใช้งาน และการควบคุมตนเอง"],
      ["ต่างจากนั่งสมาธิทั่วไปยังไง?", "เราใช้แนวคิดแบบญี่ปุ่นค่ะ Seiso จัดพื้นที่ จัดใจ และ Monozukuri ทำสิ่งตรงหน้าอย่างใส่ใจทีละขั้น"],
      ["จะรู้ได้ยังไงว่าพัฒนาขึ้นจริง?", "ทุกการฝึกเก็บเป็นข้อมูล แล้วสรุปเป็นรายงาน 6-I ให้เห็นพัฒนาการเป็นตัวเลข"],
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
    priceTitle: "เลือกระดับที่เหมาะกับคุณ",
    levelNames: [["ระดับ 1", "ตระหนักรู้"], ["ระดับ 2", "สร้างทักษะ"], ["ระดับ 3", "นิสัยและความเชี่ยวชาญ"]],
    priceText: "เริ่มจาก ระดับ 1 ได้ทุกวัย ครูจะแนะนำระดับถัดไปจากรายงาน",
    popular: "ยอดนิยม",
    hours: (h: number) => `${h} ชม.`,
    baht: "บาท",
    plans: [["รู้จักสมาธิและการหายใจ", "เกมฝึกสมองในแอป", "รายงาน 6-I เดือนแรก"], ["ฝึกจดจ่อต่อเนื่อง", "ภารกิจที่บ้านรายสัปดาห์", "ประชุมติดตามผล"], ["สร้างนิสัยจดจ่อระยะยาว", "โปรเจกต์สร้างสรรค์", "peer coaching"]],
    signUp: (lvl: string) => `สมัคร ${lvl}`,
    bundle: "Bundle ระดับ 1–3",
    save: "ประหยัด 680 บาท",
    bundleText: "90 ชม. ครบ 3 ระดับ จ่ายครั้งเดียว ถูกกว่าซื้อแยก 680 บาท",
    bundleCta: "สมัคร Bundle",
    footnote: "แอปรายเดือน (เกมและรายงาน) 59 บาทต่อผู้เรียน 1 คน · แพ็กเกจโรงเรียน 7,900 บาทต่อห้อง (ไม่เกิน 30 คน)",
  },
  en: {
    six: ["Logic & memory", "Self-control & flexible thinking", "Knowing & managing emotions", "Grit & bouncing back", "Discipline & values", "Social skills & leadership"],
    sixMore: "See how each area is measured",
    phoneTitle: "This month's report",
    sampleNote: "Sample data, not a real learner's results",
    pillarsEyebrow: "The PAC'C program",
    researchEyebrow: "Research news",
    researchTitle: "The research behind our training",
    researchText: "Plain-language summaries of focus and brain research that the PAC'C program draws on, ready to use at home",
    readMore: "Read more",
    sampleArticle: "Sample article, awaiting the academic team's real content and sources",
    applies: "How MeditSkill applies it",
    close: "Close",
    mediaEyebrow: "News & events",
    mediaTitle: "Real moments from our classes",
    mediaText: "Watch clips and see the latest posters: new courses, workshops and this month's offers",
    clipTag: "Featured clip",
    clipTitle: "A day of focus training at MeditSkill",
    play: "Play clip",
    sample: "Sample",
    hoverHint: "Hover to pause",
    promos: [
      ["Now enrolling", "Summer break course 2027", "Starts 1 April · 12 per class"],
      ["Workshop", "Parents train focus with their kids", "Every 2nd Saturday"],
      ["Offer", "Save with Bundle Level 1–3", "Book this month"],
      ["Focus camp", "2-day nature camp", "Ages 9–15"],
      ["Online", "Live classes from home", "Small groups on Zoom"],
      ["Results", "A clearer new 6-I report", "Sent every month"],
    ],
    ctaEyebrow: "Get started",
    ctaTitle: "Try one focus session with us before you decide",
    ctaText: "Pick a time that suits you, at the center or online. No account needed. Our team will call to confirm within 1 business day.",
    ctaLine: "Ask us on LINE",
    eyebrow: "Focus-skills center for every age",
    h1a: "MeditSkill",
    h1b: "Innovation for life",
    trial: "Book a trial class",
    courses: "See courses",
    stats: [["3", "levels, 10–50 hrs"], ["8", "brain games"], ["6", "areas in the 6-I report"]],
    trustLabel: "Why you can trust us",
    trust: [["PAC'C-trained teachers", "One shared teaching standard"], ["Monthly reports", "Real scores from games and teacher notes"], ["PDPA-safe data", "We keep only a learner's nickname and birth year"]],
    originEyebrow: "Where PAC'C comes from",
    originTitle: "Built on world-class research from Japan",
    originText: "Focus is life's innovation: one skill that makes everything better, from studying and working to life after retirement.",
    chatLabel: "Q&A",
    chatHint: "Questions parents often ask",
    askLine: "Ask more on LINE",
    chatEnd: "Try one session yourself before you decide",
    chat: [
      ["Where does PAC'C come from?", "PAC'C is built on world-class Japanese research into focus training, working memory and self-control."],
      ["How is it different from ordinary meditation?", "We build on Japanese ideas. Seiso: tidy your space, tidy your mind. Monozukuri: do what's in front of you with care, one step at a time."],
      ["How do I know it's really working?", "Every practice becomes data, summed up in a 6-I report that shows progress as numbers."],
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
    levelNames: [["Level 1", "Awareness"], ["Level 2", "Skill Building"], ["Level 3", "Habit & Mastery"]],
    priceText: "Anyone can start at Level 1. Teachers recommend the next level from the report",
    popular: "Most popular",
    hours: (h: number) => `${h} hrs`,
    baht: "baht",
    plans: [["Meet focus and breathing", "Brain games in the app", "First-month 6-I report"], ["Build sustained focus", "Weekly home missions", "Progress meetings"], ["Make focus a long-term habit", "Creative projects", "Peer coaching"]],
    signUp: (lvl: string) => `Sign up for ${lvl}`,
    bundle: "Bundle Level 1–3",
    save: "Save 680 baht",
    bundleText: "90 hrs across all 3 levels in one payment, 680 baht less than buying separately",
    bundleCta: "Get the bundle",
    footnote: "Monthly app (games and reports) 59 baht per learner · School package 7,900 baht per class (up to 30 students)",
  },
  zh: {
    six: ["逻辑与记忆", "自控与灵活思维", "认识并管理情绪", "坚持与跌倒后再站起", "自律与品德", "社交与领导力"],
    sixMore: "了解每个维度如何评估",
    phoneTitle: "本月报告",
    sampleNote: "示例数据，并非真实学员成绩",
    pillarsEyebrow: "PAC'C 课程",
    researchEyebrow: "研究动态",
    researchTitle: "训练背后的研究",
    researchText: "PAC'C 课程所依据的专注力与大脑研究摘要，通俗易懂，在家也能用",
    readMore: "阅读全文",
    sampleArticle: "示例文章，等待学术团队提供真实内容和参考来源",
    applies: "MeditSkill 如何应用",
    close: "关闭",
    mediaEyebrow: "新闻与活动",
    mediaTitle: "真实的课堂氛围",
    mediaText: "观看中心的最新视频和活动海报：新课程、工作坊和每月优惠",
    clipTag: "精选视频",
    clipTitle: "在 MeditSkill 专注训练的一天",
    play: "播放视频",
    sample: "示例",
    hoverHint: "鼠标悬停可暂停",
    promos: [
      ["招生中", "2027 暑期课程", "4 月 1 日开课 · 每班 12 人"],
      ["工作坊", "家长与孩子一起练专注", "每月第二个周六"],
      ["优惠", "Bundle Level 1–3 更划算", "本月预订"],
      ["专注营", "两天一夜自然营", "9–15 岁"],
      ["线上", "在家上直播课", "Zoom 小班"],
      ["成果", "全新更易读的 6-I 报告", "每月初发送"],
    ],
    ctaEyebrow: "从今天开始",
    ctaTitle: "先跟我们体验 1 节专注力课，再做决定",
    ctaText: "选择方便的时段，在中心或线上上课，无需先注册账户。工作人员会在 1 个工作日内致电确认。",
    ctaLine: "通过 LINE 咨询",
    eyebrow: "面向各年龄段的专注力训练中心",
    h1a: "MeditSkill",
    h1b: "生命的创新",
    trial: "预约体验课",
    courses: "查看课程",
    stats: [["3", "个级别，10–50 小时"], ["8", "款大脑训练游戏"], ["6", "个 6-I 报告维度"]],
    trustLabel: "值得信赖的理由",
    trust: [["老师均受过 PAC'C 培训", "统一的教学标准"], ["每月报告", "来自游戏与老师记录的真实分数"], ["符合 PDPA 的数据安全", "只保存学员昵称与出生年份"]],
    originEyebrow: "PAC'C 的由来",
    originTitle: "源自日本世界级研究成果",
    originText: "因为专注力是生命的创新，一项能让生活各方面变得更好的能力，从学习、工作到退休生活。",
    chatLabel: "问答",
    chatHint: "家长常问的问题",
    askLine: "通过 LINE 进一步咨询",
    chatEnd: "先亲自体验 1 节课再做决定",
    chat: [
      ["PAC'C 是从哪里来的？", "PAC'C 课程源自日本关于专注训练、工作记忆与自我控制的世界级研究成果。"],
      ["和一般的打坐有什么不同？", "我们融入日式理念。Seiso：整理空间，整理心情；Monozukuri：用心做好眼前的事，一步一步来。"],
      ["怎么知道真的有进步？", "每次练习都会记录为数据，汇总成 6-I 报告，用数字呈现成长。"],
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
    levelNames: [["Level 1", "Awareness"], ["Level 2", "Skill Building"], ["Level 3", "Habit & Mastery"]],
    priceText: "任何年龄都可从 Level 1 开始，老师会根据报告推荐下一级别",
    popular: "最受欢迎",
    hours: (h: number) => `${h} 小时`,
    baht: "泰铢",
    plans: [["认识专注与呼吸", "App 中的大脑训练游戏", "首月 6-I 报告"], ["持续专注训练", "每周居家任务", "进度跟进会议"], ["养成长期专注习惯", "创意项目", "同伴互助（peer coaching）"]],
    signUp: (lvl: string) => `报名 ${lvl}`,
    bundle: "Bundle Level 1–3",
    save: "省 680 泰铢",
    bundleText: "3 个级别共 90 小时，一次付清，比分开购买便宜 680 泰铢",
    bundleCta: "报名 Bundle",
    footnote: "App 月费（游戏与报告）每位学员 59 泰铢 · 学校套餐每班 7,900 泰铢（不超过 30 人）",
  },
});

// Seconds between Q&A rounds: question, then ~0.5s later the "typing" dots, then the answer at +1.6s.
const CHAT_STEP = 2.2;

// Trust strip icons, in t.trust order: graduation cap, bar chart, shield with check
const TRUST_ICONS = [
  "M2 9l10-5 10 5-10 5-10-5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  "M4 20V11M10 20V5M16 20v-6M2 20h20",
  "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5",
];

// shortcut: prices are placeholders hard-coded here (README: real prices pending); move to the courses table when final.
// shortcut: sample Unsplash photos (free license), hotlinked: backlit sunset shots of a child, teen, adult and senior
const AGE_PHOTOS = ["1660770100606-40f0da224612", "1619296740635-5d0a8afcc221", "1470115729877-f83ae2902caf", "1517267667008-3b8018f4b4f7"];

// shortcut: sample Unsplash photos (free license), hotlinked in PAC'C card order; swap in the center's own class photos
const PILLAR_PHOTOS = ["1679539143915-947178dbea00", "1769095214748-6275b6998455", "1758612898788-38a249839c1d", "1605627079912-97c3810a11a4"];

// shortcut: sample posters drawn in CSS; swap in real images (e.g. /promo/*.jpg) once marketing has them
const POSTER_BG = [
  "radial-gradient(circle at 78% 18%,#FFBA77,#FF8319 32%,#5a1f00 92%)",
  "radial-gradient(circle at 20% 85%,#3a4bb0,#1b2a7a 42%,#070b24)",
  "linear-gradient(160deg,#F27A12,#b23a2a 58%,#2a0d1a)",
  "radial-gradient(circle at 82% 88%,#FDA85A,#1b2a7a 55%,#070b24)",
  "linear-gradient(205deg,#FFC94D,#F27A12 42%,#3d1500)",
  "radial-gradient(circle at 28% 22%,#5b6fd6,#1b2a7a 45%,#0b1036)",
];

function Poster({ p: [tag, title, sub], bg, sample, hidden }: { p: string[]; bg: string; sample: string; hidden?: boolean }) {
  return (
    <figure aria-hidden={hidden} className="relative flex aspect-[4/5] w-52 shrink-0 flex-col overflow-hidden rounded-2xl border border-white/15 p-5 shadow-xl transition duration-300 hover:-translate-y-2 hover:-rotate-1 hover:shadow-[0_30px_60px_-20px_rgba(242,122,18,.7)] md:w-64 md:p-6" style={{ background: bg }}>
      <span aria-hidden="true" className="absolute -right-10 -bottom-10 size-44 rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFF4E1,#FFBA77_45%,#FF8319)] opacity-50 blur-[2px]" />
      <span className="absolute top-4 right-4 rounded-full border border-white/30 px-2 py-0.5 text-[11px] text-white/80">{sample}</span>
      <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{tag}</span>
      <figcaption className="relative mt-auto">
        <b className="block font-display text-xl leading-snug text-white md:text-2xl">{title}</b>
        <span className="mt-2 block text-sm text-white/80">{sub}</span>
      </figcaption>
    </figure>
  );
}

const BUNDLE = { price: "2,590", full: "3,270" };

const PLANS = [
  ["590", 10, false],
  ["1,090", 30, true],
  ["1,590", 50, false],
] as const;

const SAMPLE_6I: [string, number, number][] = [
  ["IQ", 62, 70], ["EF", 55, 66], ["EQ", 68, 72], ["AQ", 50, 58], ["MQ", 60, 64], ["SQ", 58, 67],
];
function gain(k: string) {
  const [, prev, now] = SAMPLE_6I.find((r) => r[0] === k)!;
  return now - prev;
}
// Floating "+N" chips around the phone: [area, position classes]
const GAIN_CHIPS: [string, string][] = [["EF", "-left-4 sm:-left-10 top-[18%]"], ["SQ", "-right-4 sm:-right-12 top-[42%]"], ["IQ", "-left-3 sm:-left-8 bottom-[16%]"]];

export default async function Home() {
  const locale = await getLocale();
  const t = T[locale];
  return (
    <div className="theme-dark page-glow flex-1 bg-bg text-ink">
      <SiteHeader />
      <main>
        {/* Fills the screen below the sticky header (~73px); the art bleeds off the bottom-right edge. */}
        <section className="band-dark flex flex-col md:min-h-[calc(100svh-73px)] md:justify-center">
          <div className="wrap-wide relative z-10 -mt-24 pb-14 md:mt-0 md:py-20">
            <div className="max-w-[620px]">
              <span className="kicker animate-[rise_.9s_ease-out_both]">{t.eyebrow}</span>
              {/* Thai needs normal tracking and taller lines, or tone marks crowd the line above */}
              <h1 className="mt-6 animate-[rise_.9s_.15s_ease-out_both] text-[clamp(40px,5vw,72px)] leading-[1.35] font-bold">
                {t.h1a}
                <br />
                <em className="text-gradient not-italic">{t.h1b}</em>
              </h1>
              <div className="mt-10 flex animate-[rise_.9s_.45s_ease-out_both] flex-wrap items-center gap-x-8 gap-y-3">
                <Link href="/trial" className="btn-primary min-h-13 rounded-full px-8 text-[17px]">{t.trial}</Link>
                <Link href="/courses" className="group inline-flex min-h-13 items-center gap-2 font-display text-[17px] font-medium text-white/85 no-underline transition hover:text-white">
                  {t.courses}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </Link>
              </div>
              <div className="mt-12 grid animate-[rise_.9s_.6s_ease-out_both] grid-cols-3 gap-x-5 border-t border-white/10 pt-7 text-sm leading-snug text-white/65 md:flex md:gap-x-12 md:text-[15px]">
                {t.stats.map(([n, s]) => (
                  <div key={s}>
                    <b className="mb-1 block font-display text-4xl font-semibold text-white tabular-nums">{n}</b>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Background video (hand holding the glowing sphere), faded out with masks rather than colour overlays so it
              melts into the page-wide glow behind it (an overlay colour never quite matches the glow and leaves a seam).
              Outer mask fades the bottom edge; inner mask (desktop) fades the left side so the text reads.
              Mobile: a tall poster above the text, cropped around the sphere and hand. */}
          <div aria-hidden="true" className="relative order-first animate-[fade-in_1.2s_ease-out_both] [mask-image:linear-gradient(180deg,transparent,#000_14%,#000_55%,transparent_94%)] md:absolute md:inset-y-0 md:right-0 md:left-[28%] md:order-none md:[mask-image:linear-gradient(180deg,#000_65%,transparent)]">
            <HeroVideo className="aspect-[4/5] w-full md:aspect-auto md:h-full md:[mask-image:linear-gradient(90deg,transparent_8%,#000_55%)]" />
          </div>
        </section>

        <div className="band-dark">
        <div className="wrap-wide pb-4 md:pb-8">
        <section className="grid items-center gap-10 pt-16 md:grid-cols-2 md:pt-24 lg:gap-16">
          <div className="reveal">
            <span className="kicker">{t.originEyebrow}</span>
            <h2 className="mt-4 text-[clamp(28px,3.6vw,44px)] leading-[1.35] font-semibold">{t.originTitle}</h2>
            <p className="mt-4 max-w-[34em] text-lg text-soft">{t.originText}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link href="/trial" className="btn-primary min-h-12 rounded-full px-7">{t.trial}</Link>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 items-center gap-2 font-display font-medium text-ink no-underline transition hover:text-orange">
                {t.askLine}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </a>
            </div>
          </div>

          {/* Scripted Q&A, not a live chat: bubbles pop in one by one when scrolled into view */}
          <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(20,29,74,.35)]" aria-label={t.chatHint}>
            <div className="flex items-center gap-2.5 border-b border-line px-5 py-3.5">
              <Sphere className="size-6" id="chat-sphere" />
              <b className="font-display">MeditSkill</b>
              <span className="text-sm text-soft">{t.chatLabel}</span>
              <span className="ml-auto size-2.5 rounded-full bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,.15)]" aria-hidden="true" />
            </div>
            <div className="reveal-group grid gap-3 p-5">
              {t.chat.map(([q, a], i) => (
                <Fragment key={q}>
                  <p className="max-w-[85%] justify-self-end rounded-2xl rounded-br-md bg-orange px-4 py-2.5 text-[15px] text-white" style={{ animationDelay: `${i * CHAT_STEP}s` }}>{q}</p>
                  {/* Reply bubble shows "typing" dots first, then the answer (see .typing-* in globals.css) */}
                  <p
                    className="max-w-[85%] justify-self-start rounded-2xl rounded-bl-md bg-mute px-4 py-2.5 text-[15px]"
                    style={{ animationDelay: `${i * CHAT_STEP + 0.5}s`, "--done": `${i * CHAT_STEP + 1.6}s` } as CSSProperties}
                  >
                    <span className="typing-dots h-6 items-center gap-1 text-soft" aria-hidden="true">
                      {[0, 0.15, 0.3].map((d) => (
                        <i key={d} className="size-1.5 animate-[typing-bounce_1s_ease-in-out_infinite] rounded-full bg-current" style={{ animationDelay: `${d}s` }} />
                      ))}
                    </span>
                    <span className="typing-text">{a}</span>
                  </p>
                </Fragment>
              ))}
              <div className="mt-1 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange/30 bg-warm p-4" style={{ animationDelay: `${t.chat.length * CHAT_STEP}s` }}>
                <span className="font-display font-medium">{t.chatEnd}</span>
                <Link href="/trial" className="btn-primary min-h-10 rounded-full px-5 text-sm">{t.trial}</Link>
              </div>
            </div>
          </div>
        </section>
        </div>
        </div>

        <section id="pillars" className="band-dark scroll-mt-20 py-16 md:py-20">
          <div className="wrap-wide reveal">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="kicker">{t.pillarsEyebrow}</span>
                <h2 className="mt-4 text-[clamp(28px,3.6vw,44px)] leading-[1.35] font-semibold">{t.pillarsTitle}</h2>
              </div>
              <p className="max-w-[30em] text-white/65">{t.pillarsText}</p>
            </div>
            <div className="reveal-group grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.pillars.map(([letter, title, k, a], i) => (
                <article key={title} className="group relative flex min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#FDA85A]/50 hover:bg-white/[.07] hover:shadow-[0_24px_60px_-24px_rgba(242,122,18,.55)]">
                  {/* Photo bleeds to the card edges and fades out at the bottom, under the letter badge. A mask, not a colour
                      overlay: the card is translucent, so any fixed fade colour leaves a visible line where it ends. */}
                  <div className="relative -mx-6 -mt-6 aspect-[16/10] overflow-hidden [mask-image:linear-gradient(180deg,#000_45%,transparent)]">
                    {/* eslint-disable-next-line @next/next/no-img-element -- remote sample photo, no next/image config for it */}
                    <img src={`https://images.unsplash.com/photo-${PILLAR_PHOTOS[i]}?w=800&h=500&fit=crop&auto=format&q=70`} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <span aria-hidden="true" className="absolute top-3 right-4 font-display text-4xl font-bold text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,.7)] transition duration-300 group-hover:text-[#FDA85A]">0{i + 1}</span>
                  <div className="relative -mt-9 grid size-12 place-items-center rounded-xl bg-[radial-gradient(circle_at_35%_35%,#FFE9D2,#FDA85A_45%,#F27A12)] font-display text-xl font-bold text-[#2a1600] transition duration-300 group-hover:shadow-[0_0_28px_rgba(253,168,90,.75)]">{letter}</div>
                  <h3 className="mt-2 text-xl font-semibold">{title}</h3>
                  <p className="text-[15px] text-white/65">{k}</p>
                  <p className="mt-auto border-t border-dashed border-white/15 pt-3 text-[15px] text-white/85">{a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="media" className="band-dark scroll-mt-20 py-16 md:py-20">
          <div className="wrap-wide reveal grid items-center gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <span className="kicker">{t.mediaEyebrow}</span>
              <h2 className="mt-4 text-[clamp(28px,3.6vw,44px)] leading-[1.35] font-semibold">{t.mediaTitle}</h2>
              <p className="mt-4 max-w-[30em] text-soft">{t.mediaText}</p>
            </div>
            {/* shortcut: sample clip (the old hero video); point src at the real class video when it exists */}
            <PromoVideo src="/sample-clip.mp4" title={t.clipTitle} tag={`${t.clipTag} · ${t.sample}`} play={t.play} />
          </div>
          {/* Two rows of posters sliding in opposite directions; each row holds its set twice so the loop has no gap */}
          <div className="reveal mt-12 grid gap-5 md:mt-16">
            {[t.promos, [...t.promos].reverse()].map((row, r) => (
              <div key={r} className="marquee">
                <div className={`marquee-track ${r ? "reverse" : ""}`}>
                  {[...row, ...row].map((p, i) => (
                    <Poster key={i} p={p} bg={POSTER_BG[t.promos.indexOf(p)]} sample={t.sample} hidden={i >= row.length} />
                  ))}
                </div>
              </div>
            ))}
            <p className="wrap-wide hint hidden text-center md:block">{t.hoverHint}</p>
          </div>
        </section>

        <section id="research" className="band-dark scroll-mt-20 py-16 md:py-20">
          <div className="wrap-wide reveal">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="kicker">{t.researchEyebrow}</span>
                <h2 className="mt-4 text-[clamp(28px,3.6vw,44px)] leading-[1.35] font-semibold">{t.researchTitle}</h2>
              </div>
              <p className="max-w-[30em] text-soft">{t.researchText}</p>
            </div>
            {/* Bento: the newest article is a large feature, the rest stack beside it */}
            <div className="reveal-group grid gap-5 md:grid-cols-2 lg:auto-rows-[minmax(250px,auto)] lg:grid-cols-5">
              {RESEARCH.map((r, i) => {
                const a = r[locale];
                const date = new Date(r.date).toLocaleDateString(INTL_LOCALE[locale], { day: "numeric", month: "long", year: "numeric" });
                return (
                  <ArticleDialog
                    key={r.slug}
                    label={`${t.readMore}: ${a.title}`}
                    close={t.close}
                    className={`group min-w-0 rounded-3xl ${i === 0 ? "md:col-span-2 lg:col-span-3 lg:row-span-2" : "lg:col-span-2"}`}
                    card={
                      <div className={`relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl border border-white/10 p-6 transition duration-500 group-hover:-translate-y-1.5 group-hover:border-[#FDA85A]/60 group-hover:shadow-[0_30px_80px_-30px_rgba(242,122,18,.75)] md:p-8 ${i === 0 ? "min-h-[420px] lg:min-h-[520px]" : "min-h-[260px]"}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- remote sample photo, no next/image config for it */}
                        <img src={researchPhoto(r, i === 0 ? 1200 : 800, i === 0 ? 900 : 500)} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110" />
                        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(7_11_36/.15),rgb(7_11_36/.6)_45%,rgb(7_11_36/.96))]" />
                        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_0%_100%,rgb(242_122_18/.4),transparent_60%)] opacity-0 transition duration-700 group-hover:opacity-100" />
                        <span aria-hidden="true" className="absolute top-4 left-6 font-display text-6xl font-bold text-white/20 transition duration-500 group-hover:text-[#FDA85A]/70 md:left-8">0{i + 1}</span>
                        <span className="absolute top-5 right-5 rounded-full border border-white/30 bg-black/30 px-2.5 py-0.5 text-[11px] text-white/85 backdrop-blur">{t.sample}</span>
                        <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
                          <span className="rounded-full border border-[#FDA85A]/40 bg-[#FDA85A]/15 px-3 py-0.5 font-medium text-[#FFC994] backdrop-blur">{a.tag}</span>
                          <time dateTime={r.date} className="text-white/70">{date}</time>
                        </div>
                        <h3 className={`mt-3 leading-snug font-bold text-white ${i === 0 ? "text-[clamp(24px,2.6vw,36px)]" : "text-xl"}`}>{a.title}</h3>
                        <p className={`mt-2 text-[15px] text-white/75 ${i === 0 ? "line-clamp-3 max-w-[38em]" : "line-clamp-2"}`}>{a.summary}</p>
                        <span className="mt-5 flex items-center gap-3 text-[15px] font-medium text-[#FDA85A]">
                          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full border border-[#FDA85A]/60 transition duration-300 group-hover:translate-x-1 group-hover:bg-[#FDA85A] group-hover:text-[#2a1600]">→</span>
                          {t.readMore}
                        </span>
                      </div>
                    }
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- remote sample photo, no next/image config for it */}
                    <img src={researchPhoto(r, 1520, 760)} alt="" loading="lazy" className="block aspect-[2/1] w-full object-cover" />
                    <article className="p-6 md:p-10">
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="rounded-full bg-[#FDA85A]/15 px-3 py-1 font-medium text-[#FDA85A]">{a.tag}</span>
                        <time dateTime={r.date} className="text-soft">{date}</time>
                      </div>
                      <h3 className="mt-4 text-[clamp(24px,3.4vw,34px)] leading-[1.35] font-bold">{a.title}</h3>
                      <p className="mt-3 text-lg text-soft">{a.summary}</p>
                      <p role="note" className="mt-6 rounded-xl border border-dashed border-[#FDA85A]/40 px-4 py-3 text-sm text-[#FDA85A]">{t.sampleArticle}</p>
                      <div className="mt-6 grid gap-5 text-[17px] leading-8 text-white/85">
                        {a.body.map((p) => <p key={p}>{p}</p>)}
                      </div>
                      <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
                        <h4 className="text-lg font-semibold">{t.applies}</h4>
                        <ul className="mt-4 grid gap-3">
                          {a.points.map((p) => (
                            <li key={p} className="flex items-start gap-3">
                              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#FDA85A] shadow-[0_0_10px_#FDA85A]" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                        <Link href="/trial" className="btn-primary mt-6">{t.trial}</Link>
                      </div>
                    </article>
                  </ArticleDialog>
                );
              })}
            </div>
          </div>
        </section>

        <section className="band-dark py-16 md:py-20">
          <div className="wrap-wide reveal">
          <SectionHead title={t.agesTitle} text={t.agesText} />
          {/* Growth path: the logo sphere grows from child to senior; the line draws itself when the section scrolls in */}
          {/* Room above for the hovered photo, its float and its aura rings, which would otherwise reach the text above */}
          <div className="relative mt-10 md:mt-16">
            <span aria-hidden="true" className="draw-x absolute top-10 right-[12.5%] left-[12.5%] hidden h-0.5 rounded-full bg-[linear-gradient(90deg,rgb(253_168_90/.15),#FDA85A,#FFC94D)] md:block" />
            <span aria-hidden="true" className="draw-y absolute top-10 bottom-10 left-10 w-0.5 rounded-full bg-[linear-gradient(180deg,rgb(253_168_90/.15),#FDA85A,#FFC94D)] md:hidden" />
            {/* Hovering one age spotlights it and darkens the rest. Darkens, not fades: a faded photo lets the line behind show through */}
            <ol className="reveal-group relative grid gap-8 md:grid-cols-4 md:gap-6 [&:has(>li:hover)>li:not(:hover)]:brightness-[.4]">
              {t.ages.map(([title, y, d], i) => (
                <li key={title} className="group flex gap-5 transition-[filter] duration-500 md:flex-col md:items-center md:text-center" style={{ "--i": i } as CSSProperties}>
                  {/* A round sunset photo of that age, growing with age like the sphere did. It shows all the time (it opens in turn
                      on scroll-in, .age-fig in globals.css); hovering lifts it, aura rings pulse out and sparks rise. */}
                  <div className="age-box relative grid size-20 shrink-0 place-items-center">
                    {[0, 1.1].map((dl) => (
                      <span key={dl} aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border-2 border-[#FFBA77]/70 opacity-0 group-hover:animate-[ring-pulse_2.2s_ease-out_infinite]" style={{ width: 60 + i * 12, height: 60 + i * 12, animationDelay: `${dl}s` }} />
                    ))}
                    {[18, 34, 52, 68, 82].map((x, k) => (
                      <span key={x} aria-hidden="true" className="absolute bottom-5 size-1 rounded-full bg-[#FFE2C2] opacity-0 shadow-[0_0_6px_#FF8319] group-hover:animate-[spark-rise_1.8s_ease-out_infinite]" style={{ left: `${x}%`, animationDelay: `${k * 0.33}s` }} />
                    ))}
                    {/* eslint-disable-next-line @next/next/no-img-element -- remote sample photo, no next/image config for it */}
                    <img
                      src={`https://images.unsplash.com/photo-${AGE_PHOTOS[i]}?w=240&h=240&fit=crop&auto=format&q=75`}
                      alt=""
                      className="age-fig absolute top-1/2 left-1/2 max-w-none -translate-1/2 rounded-full object-cover ring-2 ring-[#FFBA77] shadow-[0_0_30px_rgba(253,168,90,.55)] transition duration-500 group-hover:scale-115 group-hover:shadow-[0_0_64px_rgba(253,168,90,.95)]"
                      style={{ width: 60 + i * 12, height: 60 + i * 12 }}
                    />
                  </div>
                  <div className="min-w-0 pt-1 md:pt-3">
                    <span className="font-display text-[15px] font-medium text-[#FDA85A]">{y}</span>
                    <h3 className="mt-1 text-2xl font-semibold transition-colors duration-300 group-hover:text-[#FDA85A]">{title}</h3>
                    <p className="mt-2 text-[15px] text-soft md:mx-auto md:max-w-[22em]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          </div>
        </section>

        <section id="report" className="band-dark scroll-mt-20 py-16 md:py-20">
          <div className="wrap-wide reveal grid items-center gap-14 md:grid-cols-[1fr_auto] lg:gap-24">
            <div>
              <span className="kicker">{t.reportEyebrow}</span>
              <h2 className="mt-4 text-[clamp(28px,3.6vw,44px)] leading-[1.35] font-semibold">{t.reportTitle}</h2>
              <p className="mt-4 max-w-[34em] text-lg text-soft">{t.reportText}</p>
              <ul className="reveal-group mt-8 grid gap-3 sm:grid-cols-2">
                {SAMPLE_6I.map(([k], i) => (
                  <li key={k} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                    <b className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-tint font-display text-sm text-brand">{k}</b>
                    <span className="text-[15px]">{t.six[i]}</span>
                  </li>
                ))}
              </ul>
              <Link href="/report-6i" className="group mt-7 inline-flex min-h-11 items-center gap-2 font-display font-medium text-ink no-underline transition hover:text-[#FDA85A]">
                {t.sixMore}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </Link>
            </div>

            {/* Phone mockup of the in-app report, with gain chips floating around it */}
            <div className="relative mx-auto w-[min(300px,80vw)]">
              <div aria-hidden="true" className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(242,122,18,.28),rgba(27,42,122,.25)_45%,transparent_70%)]" />
              <div className="relative aspect-[9/19] rounded-[44px] border-[10px] border-[#151c46] bg-[#0b1036] p-4 shadow-[0_40px_90px_-30px_rgba(0,0,0,.8),inset_0_0_0_1px_rgba(255,255,255,.06)]">
                <div aria-hidden="true" className="mx-auto mb-4 h-5 w-24 rounded-full bg-[#151c46]" />
                <div className="flex items-center gap-2">
                  <Sphere className="size-6" id="phone-sphere" />
                  <b className="font-display text-sm">{t.phoneTitle}</b>
                </div>
                <div className="mt-4">
                  <SixIRadar now={SAMPLE_6I.map((r) => r[2])} prev={SAMPLE_6I.map((r) => r[1])} label={t.reportLabel} dark />
                </div>
                <div className="mt-3 grid gap-2">
                  {SAMPLE_6I.slice(0, 3).map(([k, prev, now]) => (
                    <div key={k} className="grid grid-cols-[28px_1fr_32px] items-center gap-2 text-xs tabular-nums">
                      <b className="font-display">{k}</b>
                      <span className="relative h-2 overflow-hidden rounded-full bg-mute">
                        <span className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${now}%` }} />
                      </span>
                      <span className="text-right text-brand">+{now - prev}</span>
                    </div>
                  ))}
                </div>
              </div>
              {GAIN_CHIPS.map(([k, pos], i) => (
                <span key={k} aria-hidden="true" className={`absolute ${pos} animate-[orb-float_6s_ease-in-out_infinite] rounded-full border border-[#FDA85A]/40 bg-[#1a1530]/90 px-3.5 py-1.5 font-display text-sm font-semibold text-[#FFC94D] shadow-[0_10px_30px_-10px_rgba(242,122,18,.6)] backdrop-blur`} style={{ animationDelay: `${i * 1.5}s` }}>
                  +{gain(k)} {k}
                </span>
              ))}
            </div>
          </div>
          <p className="wrap-wide mt-10 text-[13px] text-soft">{t.sampleNote}</p>
        </section>

        <section id="price" className="band-dark scroll-mt-20 py-16 md:py-20">
          <div className="wrap-wide reveal">
          <SectionHead title={t.priceTitle} text={t.priceText} />
          {/* The popular middle card is taller and glows orange; the sphere and hours bar grow with each level */}
          <div className="reveal-group mt-4 grid gap-5 md:grid-cols-3 md:items-center">
            {PLANS.map(([price, hrs, hot], i) => {
              const [lvl, name] = t.levelNames[i];
              return (
              <article
                key={name}
                className={`group relative flex min-w-0 flex-col gap-5 rounded-3xl border p-7 transition duration-300 hover:-translate-y-1.5 ${
                  hot
                    ? "border-[#FDA85A]/60 bg-[linear-gradient(180deg,rgba(242,122,18,.14),rgba(255,255,255,.03)_60%)] shadow-[0_30px_80px_-30px_rgba(242,122,18,.6)] md:py-10"
                    : "border-line bg-surface hover:border-[#FDA85A]/40 hover:shadow-[0_24px_60px_-24px_rgba(242,122,18,.45)]"
                }`}
              >
                {hot && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,#F27A12,#FFB45C)] px-4 py-1 font-display text-sm font-semibold whitespace-nowrap text-[#2a1600] shadow-[0_8px_24px_-6px_rgba(242,122,18,.7)]">
                    {t.popular}
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center">
                    <span
                      aria-hidden="true"
                      className="rounded-full bg-[radial-gradient(circle_at_40%_35%,#FFF4E6,#FDA85A_45%,#F27A12)] shadow-[0_0_20px_rgba(253,168,90,.5)] transition duration-300 group-hover:scale-110"
                      style={{ width: 18 + i * 9, height: 18 + i * 9 }}
                    />
                  </span>
                  <div>
                    <span className="font-display text-sm font-medium text-[#FDA85A]">{lvl}</span>
                    <h3 className="text-2xl leading-tight font-semibold">{name}</h3>
                  </div>
                </div>
                <p className="flex items-baseline gap-2 tabular-nums">
                  <span className={`font-display text-5xl font-bold ${hot ? "text-gradient" : ""}`}>{price}</span>
                  <span className="text-[15px] text-soft">{t.baht}</span>
                </p>
                <div>
                  <p className="mb-1.5 text-[13px] text-soft">{t.hours(hrs)}</p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-mute">
                    <div className="h-full rounded-full bg-[linear-gradient(90deg,#F27A12,#FFC94D)]" style={{ width: `${(hrs / 50) * 100}%` }} />
                  </div>
                </div>
                <ul className="grid gap-2.5 text-[15px]">
                  {t.plans[i].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-[#FDA85A]" aria-hidden="true">
                        <circle cx="10" cy="10" r="9" fill="currentColor" fillOpacity=".15" />
                        <path d="M6 10.5l2.5 2.5L14 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`${hot ? "btn-primary" : "btn-ghost"} mt-auto min-h-12 rounded-full`}>{t.signUp(lvl)}</Link>
              </article>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 rounded-3xl border border-[#FDA85A]/30 bg-[linear-gradient(90deg,rgba(242,122,18,.16),rgba(27,42,122,.12)_70%)] p-6 md:grid-cols-[auto_1fr_auto_auto] md:items-center md:gap-8 md:p-8">
            <div aria-hidden="true" className="flex -space-x-3">
              {[22, 30, 38].map((s) => (
                <span key={s} className="rounded-full bg-[radial-gradient(circle_at_40%_35%,#FFF4E6,#FDA85A_45%,#F27A12)] shadow-[0_0_20px_rgba(253,168,90,.5)] ring-2 ring-[#070b24]" style={{ width: s, height: s }} />
              ))}
            </div>
            <div>
              <b className="font-display text-xl">{t.bundle}</b>
              <p className="mt-1 text-[15px] text-soft">{t.bundleText}</p>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 tabular-nums">
              <s className="text-soft">{BUNDLE.full}</s>
              <span className="font-display text-4xl font-bold">{BUNDLE.price}</span>
              <span className="text-[15px] text-soft">{t.baht}</span>
              <span className="rounded-full bg-[#FDA85A]/15 px-2.5 py-0.5 text-[13px] font-semibold text-[#FFC94D]">{t.save}</span>
            </div>
            <Link href="/register" className="btn-primary min-h-12 rounded-full px-7">{t.bundleCta}</Link>
          </div>
          <p className="mt-5 text-[13px] text-soft">{t.footnote}</p>
          </div>
        </section>

        {/* Closing band: call to action, then the three trust points right under the buttons */}
        <section className="band-dark py-20 md:py-28">
          <div aria-hidden="true" className="absolute top-[38%] left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2">
            <div className="size-full animate-[orb-breathe_8s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(253,168,90,.4),rgba(242,122,18,.1)_45%,transparent_70%)]" />
          </div>
          <div className="wrap-wide reveal-group relative grid justify-items-center text-center">
            <span className="kicker">{t.ctaEyebrow}</span>
            <h2 className="mt-5 max-w-[18em] text-[clamp(28px,3.8vw,48px)] leading-[1.35] font-semibold">{t.ctaTitle}</h2>
            <p className="mt-4 max-w-[34em] text-lg text-white/70">{t.ctaText}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <Link href="/trial" className="btn-primary min-h-13 rounded-full px-8 text-[17px]">{t.trial}</Link>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-13 items-center gap-2 font-display text-[17px] font-medium text-white/85 no-underline transition hover:text-white">
                {t.ctaLine}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </a>
            </div>
            <ul aria-label={t.trustLabel} className="mt-16 grid w-full max-w-[1100px] gap-6 border-t border-line pt-10 text-left sm:grid-cols-3 sm:gap-8">
              {t.trust.map(([title, s], i) => (
                <li key={title} className="group flex items-start gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#FDA85A]/30 bg-[#FDA85A]/10 text-[#FDA85A] transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(253,168,90,.5)]">
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={TRUST_ICONS[i]} />
                    </svg>
                  </span>
                  <div>
                    <b className="font-display font-semibold">{title}</b>
                    <p className="mt-0.5 text-sm text-soft">{s}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <TeacherJoin />
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
