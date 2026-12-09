"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { createClient } from "@/lib/supabase/server";

export type FormState = {
  error?: string;
  fields?: Record<string, string>;
  values?: Record<string, string>;
  done?: string;
} | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const T = dict({
  th: {
    email: "กรอกอีเมลให้ถูกรูปแบบ เช่น name@email.com",
    password: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
    notConfirmed: "ยังไม่ได้ยืนยันอีเมล เปิดลิงก์ในอีเมลที่เราส่งไปก่อน",
    wrong: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
    name: "กรอกชื่อ-นามสกุล",
    phone: "เบอร์โทร 10 หลัก ขึ้นต้นด้วย 0",
    consent: "ต้องยินยอมก่อนสมัคร เพราะรายงานใช้ข้อมูลนี้",
    exists: "อีเมลนี้สมัครไว้แล้ว ลองเข้าสู่ระบบแทน",
    weak: "รหัสผ่านง่ายเกินไป ลองผสมตัวอักษรและตัวเลข",
    failed: "สมัครไม่สำเร็จ ลองใหม่อีกครั้ง",
    sent: (e: string) => `ส่งลิงก์ยืนยันไปที่ ${e} แล้ว เปิดลิงก์ในอีเมลเพื่อเริ่มใช้งาน`,
    resetSent: (e: string) => `ถ้ามีบัญชีของ ${e} เราได้ส่งลิงก์ตั้งรหัสผ่านใหม่ไปแล้ว ลิงก์ใช้ได้ครั้งเดียว`,
    resetFailed: "ส่งลิงก์ไม่สำเร็จ ลองใหม่อีกครั้งในอีกสักครู่",
    expired: "ลิงก์หมดอายุหรือถูกใช้ไปแล้ว ขอลิงก์ใหม่อีกครั้ง",
    same: "รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสเดิม",
    updateFailed: "เปลี่ยนรหัสผ่านไม่สำเร็จ ลองใหม่อีกครั้ง",
  },
  en: {
    email: "Enter a valid email, e.g. name@email.com",
    password: "Password must be at least 8 characters",
    notConfirmed: "Your email isn't confirmed yet. Open the link in the email we sent you first",
    wrong: "Incorrect email or password",
    name: "Enter your full name",
    phone: "10-digit phone number starting with 0",
    consent: "Please agree before signing up, as the reports use this data",
    exists: "This email is already registered. Try logging in instead",
    weak: "Password is too easy. Try mixing letters and numbers",
    failed: "Sign-up failed. Please try again",
    sent: (e: string) => `We've sent a confirmation link to ${e}. Open it to get started.`,
    resetSent: (e: string) => `If ${e} has an account, we've sent a link to set a new password. The link works once.`,
    resetFailed: "Couldn't send the link. Please try again in a moment",
    expired: "This link has expired or was already used. Request a new one",
    same: "The new password must differ from the old one",
    updateFailed: "Couldn't change the password. Please try again",
  },
  zh: {
    email: "请输入正确的邮箱格式，例如 name@email.com",
    password: "密码至少 8 个字符",
    notConfirmed: "邮箱尚未验证，请先打开我们发送的邮件中的链接",
    wrong: "邮箱或密码错误",
    name: "请填写姓名",
    phone: "以 0 开头的 10 位电话号码",
    consent: "注册前须同意，因为报告会使用这些数据",
    exists: "该邮箱已注册，请直接登录",
    weak: "密码过于简单，请混合使用字母和数字",
    failed: "注册失败，请重试",
    sent: (e: string) => `验证链接已发送至 ${e}，请打开邮件中的链接开始使用。`,
    resetSent: (e: string) => `如果 ${e} 已注册，我们已发送重设密码的链接。该链接仅可使用一次。`,
    resetFailed: "链接发送失败，请稍后重试",
    expired: "链接已过期或已被使用，请重新申请",
    same: "新密码不能与旧密码相同",
    updateFailed: "密码修改失败，请重试",
  },
});

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  const t = T[await actionLocale()];
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fields: Record<string, string> = {};
  if (!EMAIL.test(email)) fields.email = t.email;
  if (password.length < 8) fields.password = t.password;
  const values = { email };
  if (Object.keys(fields).length) return { fields, values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { values, error: error.code === "email_not_confirmed" ? t.notConfirmed : t.wrong };
  }
  redirect("/app");
}

export async function register(_: FormState, formData: FormData): Promise<FormState> {
  const t = T[await actionLocale()];
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const fullName = get("full_name");
  const phone = get("phone");
  const email = get("email");
  const password = String(formData.get("password") ?? "");
  const consent = formData.get("consent") === "on";

  const fields: Record<string, string> = {};
  if (!fullName) fields.full_name = t.name;
  if (!/^0[0-9]{9}$/.test(phone)) fields.phone = t.phone;
  if (!EMAIL.test(email)) fields.email = t.email;
  if (password.length < 8) fields.password = t.password;
  if (!consent) fields.consent = t.consent;
  const values = { full_name: fullName, phone, email };
  if (Object.keys(fields).length) return { fields, values };

  const origin = (await headers()).get("origin") ?? "";
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/confirm`,
      data: {
        full_name: fullName,
        phone,
        pdpa_consent: true,
      },
    },
  });
  if (error) {
    return {
      values,
      error: error.code === "user_already_exists" ? t.exists : error.code === "weak_password" ? t.weak : t.failed,
    };
  }
  if (data.session) redirect("/app");
  return { done: t.sent(email) };
}

export async function requestReset(_: FormState, formData: FormData): Promise<FormState> {
  const t = T[await actionLocale()];
  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL.test(email)) return { fields: { email: t.email }, values: { email } };

  const origin = (await headers()).get("origin") ?? "";
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/confirm?next=/reset-password`,
  });
  // Same message whether or not the account exists, so the form can't be used to probe emails
  if (error && error.status !== 400) return { values: { email }, error: t.resetFailed };
  return { done: t.resetSent(email) };
}

export async function updatePassword(_: FormState, formData: FormData): Promise<FormState> {
  const t = T[await actionLocale()];
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) return { fields: { password: t.password } };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: t.expired };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return { error: error.code === "same_password" ? t.same : error.code === "weak_password" ? t.weak : t.updateFailed };
  }
  redirect("/app");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
