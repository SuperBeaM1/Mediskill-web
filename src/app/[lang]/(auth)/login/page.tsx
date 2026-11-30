import type { Metadata } from "next";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { AuthShell } from "../AuthShell";
import { LoginForm } from "./LoginForm";

const T = dict({
  th: {
    title: "เข้าสู่ระบบ",
    welcome: "ยินดีต้อนรับกลับ",
    text: "ดูความคืบหน้าของผู้เรียนทุกคนในบ้าน ตั้งเวลาเล่นเกม และอ่านรายงาน 6-I ได้ในที่เดียว",
    steps: ["เช็กตารางเรียนและการเข้าเรียนรายคาบ", "ตั้งเวลาเล่นเกมวันละ 15–20 นาที", "อ่านรายงาน 6-I ทุกต้นเดือน"],
    note: "บัญชีเดียวใช้ได้ทั้งครอบครัว ผู้เรียนแต่ละคนมีโปรไฟล์และรายงานของตัวเอง",
    sub: "ใช้อีเมลและรหัสผ่านที่สมัครไว้",
  },
  en: {
    title: "Log in",
    welcome: "Welcome back",
    text: "Follow every learner in your home, set game time and read the 6-I report, all in one place",
    steps: ["Check the class schedule and attendance", "Set game time to 15–20 minutes a day", "Read the 6-I report at the start of every month"],
    note: "One account covers the whole family. Each learner has their own profile and report",
    sub: "Use the email and password you signed up with",
  },
  zh: {
    title: "登录",
    welcome: "欢迎回来",
    text: "在一个地方查看家中每位学员的进度、设定游戏时间并阅读 6-I 报告",
    steps: ["查看课表与每节课出勤", "设定每天 15–20 分钟的游戏时间", "每月初阅读 6-I 报告"],
    note: "一个账户全家共用，每位学员都有自己的档案和报告",
    sub: "使用注册时的邮箱和密码",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function LoginPage() {
  const t = T[await getLocale()];
  return (
    <AuthShell active="login" title={t.welcome} text={t.text} steps={t.steps} note={t.note}>
      <h1 className="text-3xl font-semibold">{t.title}</h1>
      <p className="mt-1.5 text-soft">{t.sub}</p>
      <LoginForm />
    </AuthShell>
  );
}
