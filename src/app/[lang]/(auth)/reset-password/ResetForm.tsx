"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { updatePassword } from "../actions";
import { FieldError } from "../FieldError";
import { PasswordInput } from "../PasswordInput";

const T = {
  th: { password: "รหัสผ่านใหม่", min: "อย่างน้อย 8 ตัวอักษร", pending: "กำลังบันทึก…", submit: "บันทึกรหัสผ่านใหม่", again: "ขอลิงก์ใหม่" },
  en: { password: "New password", min: "At least 8 characters", pending: "Saving…", submit: "Save new password", again: "Request a new link" },
  zh: { password: "新密码", min: "至少 8 个字符", pending: "正在保存…", submit: "保存新密码", again: "重新申请链接" },
};

export function ResetForm() {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState(updatePassword, null);
  const f = state?.fields ?? {};

  return (
    <form action={action} noValidate className="mt-6 grid gap-4">
      {state?.error && (
        <p role="alert" className="rounded-[10px] bg-coral-tint px-4 py-3 text-[0.9375rem] text-err">
          {state.error}
        </p>
      )}
      <div className="field">
        <label htmlFor="password">{t.password}</label>
        <PasswordInput id="password" autoComplete="new-password" invalid={!!f.password} />
        {f.password ? <FieldError id="password-err" msg={f.password} /> : <span className="hint">{t.min}</span>}
      </div>
      <button className="btn-primary w-full" type="submit" disabled={pending}>
        {pending ? t.pending : t.submit}
      </button>
      <p className="text-center text-sm">
        <Link href="/forgot-password" className="text-brand">{t.again}</Link>
      </p>
    </form>
  );
}
