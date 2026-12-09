import type { Metadata } from "next";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { AuthShell } from "../AuthShell";
import { ResetForm } from "./ResetForm";

const T = dict({
  th: {
    title: "ตั้งรหัสผ่านใหม่",
    welcome: "อีกขั้นเดียว",
    text: "ตั้งรหัสผ่านใหม่ แล้วระบบจะพาเข้าสู่หน้าหลักทันที",
    steps: ["ใช้อย่างน้อย 8 ตัวอักษร", "ผสมตัวอักษรและตัวเลข", "อย่าใช้รหัสเดียวกับเว็บอื่น"],
    note: "ลิงก์ในอีเมลใช้ได้ครั้งเดียว ถ้าหมดอายุ ขอลิงก์ใหม่ได้ที่หน้าลืมรหัสผ่าน",
    sub: "รหัสผ่านใหม่จะใช้แทนรหัสเดิมทันที",
  },
  en: {
    title: "Set a new password",
    welcome: "One more step",
    text: "Set a new password and we'll take you straight to your dashboard",
    steps: ["Use at least 8 characters", "Mix letters and numbers", "Don't reuse a password from another site"],
    note: "The email link works once. If it has expired, request a new one from the forgot-password page",
    sub: "Your new password replaces the old one right away",
  },
  zh: {
    title: "设置新密码",
    welcome: "还差一步",
    text: "设置新密码后将直接进入主页",
    steps: ["至少 8 个字符", "混合使用字母和数字", "不要使用其他网站的密码"],
    note: "邮件中的链接仅可使用一次，若已过期，请在忘记密码页面重新申请",
    sub: "新密码将立即替换旧密码",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function ResetPasswordPage() {
  const t = T[await getLocale()];
  return (
    <AuthShell title={t.welcome} text={t.text} steps={t.steps} note={t.note}>
      <h1 className="text-3xl font-semibold">{t.title}</h1>
      <p className="mt-1.5 text-soft">{t.sub}</p>
      <ResetForm />
    </AuthShell>
  );
}
