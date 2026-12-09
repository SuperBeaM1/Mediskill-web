import type { Metadata } from "next";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { AuthShell } from "../AuthShell";
import { ForgotForm } from "./ForgotForm";

const T = dict({
  th: {
    title: "ลืมรหัสผ่าน",
    welcome: "ตั้งรหัสผ่านใหม่ได้ใน 1 นาที",
    text: "กรอกอีเมลที่ใช้สมัคร เราจะส่งลิงก์สำหรับตั้งรหัสผ่านใหม่ให้",
    steps: ["กรอกอีเมลที่ใช้สมัคร", "เปิดลิงก์ในอีเมลที่เราส่งไป", "ตั้งรหัสผ่านใหม่แล้วเข้าใช้งานต่อได้ทันที"],
    note: "ไม่เจออีเมล? ลองดูในโฟลเดอร์จดหมายขยะหรือโปรโมชัน",
    sub: "เราจะส่งลิงก์ตั้งรหัสผ่านใหม่ไปที่อีเมลนี้",
  },
  en: {
    title: "Forgot password",
    welcome: "Set a new password in a minute",
    text: "Enter the email you signed up with and we'll send you a link to set a new password",
    steps: ["Enter the email you signed up with", "Open the link in the email we send", "Set a new password and carry on"],
    note: "Can't find the email? Check your spam or promotions folder",
    sub: "We'll send a reset link to this email",
  },
  zh: {
    title: "忘记密码",
    welcome: "一分钟重设密码",
    text: "输入注册时的邮箱，我们会发送重设密码的链接",
    steps: ["输入注册时的邮箱", "打开我们发送的邮件中的链接", "设置新密码后即可继续使用"],
    note: "没收到邮件？请查看垃圾邮件或推广邮件文件夹",
    sub: "我们会将重设链接发送到此邮箱",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function ForgotPasswordPage() {
  const t = T[await getLocale()];
  return (
    <AuthShell title={t.welcome} text={t.text} steps={t.steps} note={t.note}>
      <h1 className="text-3xl font-semibold">{t.title}</h1>
      <p className="mt-1.5 text-soft">{t.sub}</p>
      <ForgotForm />
    </AuthShell>
  );
}
