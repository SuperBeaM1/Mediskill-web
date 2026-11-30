import type { Metadata } from "next";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { AuthShell } from "../AuthShell";
import { RegisterForm } from "./RegisterForm";

const T = dict({
  th: {
    title: "สมัครสมาชิก",
    heading: "เริ่มต้นใน 3 ขั้น",
    text: "บัญชีเดียวใช้ได้ทั้งครอบครัว เพิ่มผู้เรียนได้ทุกวัย ทั้งตัวเองและคนในบ้าน แต่ละคนมีรายงานของตัวเอง",
    steps: ["สร้างบัญชีด้วยอีเมล", "เพิ่มผู้เรียนในแอป ระบบจัดกลุ่มตามวัยจากปีเกิด", "เลือกรอบเรียน Level 1 และชำระเงิน"],
    note: "เราเก็บข้อมูลผู้เรียนแค่ชื่อเล่นกับปีเกิด และขอลบข้อมูลได้ทุกเมื่อ ตาม PDPA",
    sub: "ใช้เวลาไม่ถึง 1 นาที",
  },
  en: {
    title: "Sign up",
    heading: "Get started in 3 steps",
    text: "One account covers the whole family. Add learners of any age, yourself included, and each gets their own report",
    steps: ["Create an account with your email", "Add learners in the app; age groups are set from birth year", "Choose a Level 1 class and pay"],
    note: "We keep only a learner's nickname and birth year, and you can ask us to delete it any time, under PDPA",
    sub: "Takes less than a minute",
  },
  zh: {
    title: "注册",
    heading: "3 步开始",
    text: "一个账户全家共用，可添加任何年龄的学员，包括你自己和家人，每人都有自己的报告",
    steps: ["用邮箱创建账户", "在 App 中添加学员，系统根据出生年份自动分组", "选择 Level 1 班级并付款"],
    note: "依照 PDPA，我们只保存学员昵称与出生年份，可随时申请删除",
    sub: "不到 1 分钟即可完成",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function RegisterPage() {
  const t = T[await getLocale()];
  return (
    <AuthShell active="register" title={t.heading} text={t.text} steps={t.steps} note={t.note}>
      <h1 className="text-3xl font-semibold">{t.title}</h1>
      <p className="mt-1.5 text-soft">{t.sub}</p>
      <RegisterForm />
    </AuthShell>
  );
}
