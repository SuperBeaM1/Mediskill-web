"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { register } from "../actions";
import { FieldError } from "../FieldError";
import { PasswordInput } from "../PasswordInput";

const T = {
  th: {
    almost: "เกือบเสร็จแล้ว", toLogin: "ไปหน้าเข้าสู่ระบบ", name: "ชื่อ-นามสกุล", phone: "เบอร์โทร", email: "อีเมล", password: "ตั้งรหัสผ่าน",
    min: "อย่างน้อย 8 ตัวอักษร",
    consentA: "ยินยอมให้ MeditSkill เก็บข้อมูลบัญชี และข้อมูลผู้เรียนที่เพิ่มภายหลัง (ชื่อเล่น ปีเกิด คะแนนเกม) เพื่อทำรายงานพัฒนาการ ตาม",
    policy: "นโยบายความเป็นส่วนตัว", consentB: "",
    pending: "กำลังสร้างบัญชี…", submit: "สร้างบัญชี", have: "มีบัญชีแล้ว?", login: "เข้าสู่ระบบ",
  },
  en: {
    almost: "Almost done", toLogin: "Go to log in", name: "Full name", phone: "Phone number", email: "Email", password: "Create a password",
    min: "At least 8 characters",
    consentA: "I agree that MeditSkill may keep my account details and the learner details I add later (nickname, birth year, game scores) to produce progress reports, under the ",
    policy: "privacy policy", consentB: ".",
    pending: "Creating account…", submit: "Create account", have: "Already have an account?", login: "Log in",
  },
  zh: {
    almost: "快完成了", toLogin: "前往登录", name: "姓名", phone: "电话号码", email: "邮箱", password: "设置密码",
    min: "至少 8 个字符",
    consentA: "我同意 MeditSkill 依据",
    policy: "隐私政策", consentB: "，保存我的账户信息以及之后添加的学员信息（昵称、出生年份、游戏分数），用于制作成长报告",
    pending: "正在创建账户…", submit: "创建账户", have: "已有账户？", login: "登录",
  },
};

export function RegisterForm() {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState(register, null);
  const f = state?.fields ?? {};
  const v = state?.values ?? {};

  if (state?.done) {
    return (
      <div role="status" className="mt-6 grid gap-3 rounded-xl bg-brand-tint p-5">
        <b className="font-display text-lg">{t.almost}</b>
        <p>{state.done}</p>
        <Link href="/login" className="btn-primary justify-self-start">{t.toLogin}</Link>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="mt-6 grid gap-4">
      {state?.error && (
        <p role="alert" className="rounded-[10px] bg-coral-tint px-4 py-3 text-[0.9375rem] text-err">
          {state.error}
        </p>
      )}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="full_name">{t.name}</label>
          <input id="full_name" name="full_name" autoComplete="name" required className="input" defaultValue={v.full_name} aria-invalid={!!f.full_name} />
          <FieldError id="full_name-err" msg={f.full_name} />
        </div>
        <div className="field">
          <label htmlFor="phone">{t.phone}</label>
          <input id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel" pattern="0[0-9]{9}" required className="input" defaultValue={v.phone} aria-invalid={!!f.phone} />
          <FieldError id="phone-err" msg={f.phone} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="email">{t.email}</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="input" defaultValue={v.email} aria-invalid={!!f.email} />
        <FieldError id="email-err" msg={f.email} />
      </div>
      <div className="field">
        <label htmlFor="password">{t.password}</label>
        <PasswordInput id="password" autoComplete="new-password" invalid={!!f.password} />
        {f.password ? <FieldError id="password-err" msg={f.password} /> : <span className="hint">{t.min}</span>}
      </div>

      <div className="grid gap-1">
        <label htmlFor="consent" className="flex items-start gap-2.5 text-sm text-soft">
          <input id="consent" name="consent" type="checkbox" required className="mt-0.5 size-5 flex-none accent-brand" />
          <span>
            {t.consentA}<Link href="/privacy" target="_blank" className="text-brand underline">{t.policy}</Link>{t.consentB}
          </span>
        </label>
        <FieldError id="consent-err" msg={f.consent} />
      </div>
      <button className="btn-primary w-full" type="submit" disabled={pending}>
        {pending ? t.pending : t.submit}
      </button>
      <p className="text-center text-sm text-soft">
        {t.have} <Link href="/login" className="text-brand">{t.login}</Link>
      </p>
    </form>
  );
}
