import type { Locale } from "./i18n";

type Text = { tag: string; title: string; summary: string; body: string[]; points: string[] };
export type Research = { slug: string; date: string; photo: string } & Record<Locale, Text>;

// shortcut: placeholder articles with general explanations only (no figures or citations) and hotlinked Unsplash photos;
// replace with the academic team's real write-ups, sources and photos before launch
export const RESEARCH: Research[] = [
  {
    slug: "focus-and-working-memory",
    date: "2026-11-20",
    photo: "1758612898114-4b1504db79a7",
    th: {
      tag: "เด็ก · ความจำ",
      title: "สมาธิกับความจำใช้งาน: ทำไมเด็กที่จดจ่อได้นานจึงเรียนรู้ได้ดีขึ้น",
      summary: "ความจำใช้งาน (working memory) คือ \"กระดานทด\" ของสมองที่ใช้ถือข้อมูลไว้ชั่วคราวระหว่างคิด งานวิจัยด้านพัฒนาการเด็กชี้ว่าทักษะนี้ฝึกได้",
      body: [
        "เวลาเด็กทำโจทย์เลขหลายขั้นหรือทำตามคำสั่งยาว ๆ สมองต้องถือข้อมูลหลายชิ้นไว้พร้อมกัน ความสามารถนี้เรียกว่าความจำใช้งาน และเป็นหนึ่งในทักษะบริหารจัดการตนเอง (Executive Functions) ที่นักจิตวิทยาพัฒนาการให้ความสำคัญ",
        "งานวิจัยหลายชิ้นในต่างประเทศศึกษาการฝึกสมาธิและเกมฝึกสมองแบบมีโครงสร้างในเด็กวัยเรียน และพบแนวโน้มว่าการฝึกสม่ำเสมอช่วยให้เด็กจดจ่อได้นานขึ้น ส่วนการนำผลไปใช้ในห้องเรียนจริงยังเป็นหัวข้อที่นักวิจัยศึกษาต่อเนื่อง",
      ],
      points: ["ฝึกสั้นแต่บ่อย วันละ 15–20 นาที", "เกม Memory Sequence ฝึกการจำลำดับ", "รายงาน 6-I ติดตามด้าน EF ทุกเดือน"],
    },
    en: {
      tag: "Children · Memory",
      title: "Focus and working memory: why children who can concentrate longer learn better",
      summary: "Working memory is the brain's \"scratchpad\" for holding information while thinking. Child development research suggests it can be trained.",
      body: [
        "When a child solves a multi-step sum or follows a long instruction, the brain has to hold several pieces of information at once. This is working memory, one of the Executive Functions that developmental psychologists pay close attention to.",
        "A number of studies abroad have looked at focus practice and structured brain games for school-age children, and point to longer concentration with regular practice. How these results carry over to real classrooms is still being studied.",
      ],
      points: ["Short, frequent practice: 15–20 minutes a day", "Memory Sequence game trains recalling order", "The 6-I report tracks EF every month"],
    },
    zh: {
      tag: "儿童 · 记忆",
      title: "专注力与工作记忆：为什么能长时间专注的孩子学得更好",
      summary: "工作记忆是大脑在思考时暂存信息的\"草稿板\"。儿童发展研究表明这项能力可以训练。",
      body: [
        "孩子做多步骤算术或听从较长的指令时，大脑需要同时记住多条信息，这就是工作记忆，也是发展心理学家重视的执行功能（EF）之一。",
        "国外多项研究探讨了学龄儿童的专注练习和结构化脑力游戏，结果显示规律练习有助于延长专注时间。这些成果在真实课堂中的应用仍在持续研究中。",
      ],
      points: ["短时高频练习，每天 15–20 分钟", "Memory Sequence 游戏训练顺序记忆", "6-I 报告每月追踪 EF"],
    },
  },
  {
    slug: "screen-time-and-attention",
    date: "2026-10-28",
    photo: "1648055937354-a72c568a2864",
    th: {
      tag: "วัยรุ่น · หน้าจอ",
      title: "เวลาหน้าจอกับช่วงความสนใจของวัยรุ่น: ฝึกได้ ไม่ต้องห้ามทั้งหมด",
      summary: "การสลับแอปไปมาบ่อย ๆ ทำให้สมองเคยชินกับสิ่งเร้าใหม่ตลอดเวลา แต่การจัดเวลาและฝึกจดจ่อช่วยดึงสมาธิกลับมาได้",
      body: [
        "วัยรุ่นใช้เวลากับหน้าจอมากขึ้นทั้งเรียนและพักผ่อน นักวิจัยด้านการรับรู้สนใจว่าการสลับงานบ่อย ๆ ส่งผลต่อความสามารถในการจดจ่อกับงานยาวอย่างไร",
        "แนวทางที่ผู้เชี่ยวชาญมักแนะนำไม่ใช่การห้ามหน้าจอทั้งหมด แต่เป็นการตั้งเวลาชัดเจน ลดการแจ้งเตือน และฝึกทักษะยับยั้งตนเอง (inhibitory control) อย่างเป็นระบบ",
      ],
      points: ["ตั้งเวลาเล่นเกมรายวันจากแอปผู้ปกครอง", "เกม Go/No-Go ฝึกการยับยั้งตนเอง", "เทคนิคหายใจก่อนเริ่มทำการบ้าน"],
    },
    en: {
      tag: "Teens · Screens",
      title: "Screen time and teen attention: train it, no need for a total ban",
      summary: "Jumping between apps gets the brain used to constant novelty, but planned screen time and focus practice help bring attention back.",
      body: [
        "Teens spend more time on screens for both study and leisure. Cognitive researchers are interested in how frequent task-switching affects the ability to stay with a long task.",
        "Experts usually recommend clear time limits, fewer notifications and systematic practice of inhibitory control, rather than banning screens altogether.",
      ],
      points: ["Daily game time limits set in the parent app", "Go/No-Go game trains inhibitory control", "A breathing routine before homework"],
    },
    zh: {
      tag: "青少年 · 屏幕",
      title: "屏幕时间与青少年注意力：可以训练，无需完全禁止",
      summary: "频繁切换应用会让大脑习惯不断的新刺激，但合理安排时间并练习专注可以把注意力拉回来。",
      body: [
        "青少年在学习和休闲中使用屏幕的时间越来越多。认知研究人员关注频繁切换任务如何影响专注于长时间任务的能力。",
        "专家通常建议设定明确的时间、减少通知，并系统地练习抑制控制能力，而不是完全禁止屏幕。",
      ],
      points: ["在家长端设定每日游戏时间", "Go/No-Go 游戏训练抑制控制", "做作业前的呼吸练习"],
    },
  },
  {
    slug: "mindfulness-older-adults",
    date: "2026-09-15",
    photo: "1774618623709-1a9fb053faba",
    th: {
      tag: "วัยเกษียณ · สติ",
      title: "ฝึกสติในวัยเกษียณ: ดูแลความจำและใจไปพร้อมกัน",
      summary: "การฝึกสติและกิจกรรมที่ใช้สมาธิอย่างต่อเนื่องเป็นหัวข้อที่นักวิจัยด้านผู้สูงอายุให้ความสนใจ ทั้งด้านความจำและอารมณ์",
      body: [
        "เมื่ออายุมากขึ้น หลายคนเริ่มสังเกตว่าลืมง่ายหรือวอกแวกง่ายกว่าเดิม นักวิจัยด้านผู้สูงอายุศึกษาว่ากิจกรรมฝึกสติ การเคลื่อนไหวช้า ๆ อย่างไทเก๊ก และการเรียนรู้สิ่งใหม่ส่งผลต่อการรับรู้อย่างไร",
        "ผลการศึกษาโดยรวมสนับสนุนให้ผู้สูงอายุทำกิจกรรมที่ใช้สมาธิอย่างสม่ำเสมอและมีเพื่อนร่วมกลุ่ม ซึ่งช่วยทั้งด้านอารมณ์และการเข้าสังคม",
      ],
      points: ["คลาสกลุ่มเล็กสำหรับวัย 60+", "ฝึกความจำผ่านกิจกรรมสร้างสรรค์", "ทำร่วมกับเพื่อนใหม่ทุกสัปดาห์"],
    },
    en: {
      tag: "Seniors · Mindfulness",
      title: "Mindfulness in retirement: caring for memory and mood together",
      summary: "Regular mindfulness and focus activities are a topic of interest in ageing research, for both memory and mood.",
      body: [
        "As we age, many people notice they forget or get distracted more easily. Ageing researchers study how mindfulness practice, slow movement such as tai chi, and learning new things affect cognition.",
        "Overall, the findings support regular focus activities done with a group, which help mood and social connection as well.",
      ],
      points: ["Small group classes for ages 60+", "Memory practice through creative activities", "Meet new friends every week"],
    },
    zh: {
      tag: "银发族 · 正念",
      title: "退休后的正念练习：同时照顾记忆与心情",
      summary: "规律的正念与专注活动是老龄研究关注的课题，涉及记忆与情绪两方面。",
      body: [
        "随着年龄增长，许多人发现自己更容易忘事或分心。老龄研究人员探讨正念练习、太极等缓慢运动以及学习新事物对认知的影响。",
        "总体而言，研究支持老年人规律地参加需要专注的团体活动，这对情绪和社交都有帮助。",
      ],
      points: ["60 岁以上小班课程", "通过创意活动练习记忆", "每周结识新朋友"],
    },
  },
];

export const researchPhoto = (r: Research, w: number, h: number) =>
  `https://images.unsplash.com/photo-${r.photo}?w=${w}&h=${h}&fit=crop&auto=format&q=75`;
