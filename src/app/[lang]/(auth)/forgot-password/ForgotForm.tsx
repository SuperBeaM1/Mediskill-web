"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { requestReset } from "../actions";
import { FieldError } from "../FieldError";

const T = {
  th: { email: "อีเมล", pending: "กำลังส่ง…", submit: "ส่งลิงก์ตั้งรหัสผ่านใหม่", check: "ตรวจอีเมลของคุณ", back: "กลับไปหน้าเข้าสู่ระบบ" },
  en: { email: "Email", pending: "Sending…", submit: "Send reset link", check: "Check your email", back: "Back to log in" },
  zh: { email: "邮箱", pending: "正在发送…", submit: "发送重设链接", check: "请查看邮箱", back: "返回登录" },
};

export function ForgotForm() {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState(requestReset, null);
  const f = state?.fields ?? {};
  const v = state?.values ?? {};

  if (state?.done) {
    return (
      <div role="status" className="mt-6 grid gap-3 rounded-xl bg-brand-tint p-5">
        <b className="font-display text-lg">{t.check}</b>
        <p>{state.done}</p>
        <Link href="/login" className="btn-primary justify-self-start">{t.back}</Link>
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
      <div className="field">
        <label htmlFor="email">{t.email}</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="input" defaultValue={v.email} aria-invalid={!!f.email} aria-describedby="email-err" />
        <FieldError id="email-err" msg={f.email} />
      </div>
      <button className="btn-primary w-full" type="submit" disabled={pending}>
        {pending ? t.pending : t.submit}
      </button>
      <p className="text-center text-sm">
        <Link href="/login" className="text-brand">{t.back}</Link>
      </p>
    </form>
  );
}
