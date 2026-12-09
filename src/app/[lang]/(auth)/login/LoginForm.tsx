"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { login } from "../actions";
import { FieldError } from "../FieldError";
import { PasswordInput } from "../PasswordInput";

const T = {
  th: { email: "อีเมล", password: "รหัสผ่าน", forgot: "ลืมรหัสผ่าน?", pending: "กำลังเข้าสู่ระบบ…", submit: "เข้าสู่ระบบ", noAccount: "ยังไม่มีบัญชี?", register: "สมัครสมาชิก" },
  en: { email: "Email", password: "Password", forgot: "Forgot password?", pending: "Logging in…", submit: "Log in", noAccount: "No account yet?", register: "Sign up" },
  zh: { email: "邮箱", password: "密码", forgot: "忘记密码？", pending: "正在登录…", submit: "登录", noAccount: "还没有账户？", register: "注册" },
};

export function LoginForm() {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState(login, null);
  const f = state?.fields ?? {};
  const v = state?.values ?? {};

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
      <div className="field">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="password" className="text-[0.9375rem] font-medium">{t.password}</label>
          <Link href="/forgot-password" className="text-sm text-brand">{t.forgot}</Link>
        </div>
        <PasswordInput id="password" autoComplete="current-password" invalid={!!f.password} />
        <FieldError id="password-err" msg={f.password} />
      </div>
      <button className="btn-primary w-full" type="submit" disabled={pending}>
        {pending ? t.pending : t.submit}
      </button>
      <p className="text-center text-sm text-soft">
        {t.noAccount} <Link href="/register" className="text-brand">{t.register}</Link>
      </p>
    </form>
  );
}
