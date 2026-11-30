"use client";

import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { submitSlip } from "../actions";

const T = {
  th: { label: "แนบสลิปโอนเงิน", hint: "JPG, PNG หรือ WEBP ไม่เกิน 5 MB", sent: "ส่งสลิปแล้ว ทีมงานจะตรวจภายใน 1 วันทำการ", sending: "กำลังส่ง…", submit: "แจ้งชำระเงิน" },
  en: { label: "Attach transfer slip", hint: "JPG, PNG or WEBP, up to 5 MB", sent: "Slip sent. Our team will check it within 1 business day", sending: "Sending…", submit: "Submit payment" },
  zh: { label: "上传转账凭证", hint: "JPG、PNG 或 WEBP，不超过 5 MB", sent: "凭证已提交，工作人员将在 1 个工作日内审核", sending: "正在提交…", submit: "提交付款" },
};

export function SlipForm({ paymentId }: { paymentId: string }) {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState(submitSlip, null);
  const inputId = `slip-${paymentId}`;
  return (
    <form action={action} className="grid gap-2.5">
      <input type="hidden" name="payment_id" value={paymentId} />
      <label htmlFor={inputId} className="text-[0.9375rem] font-medium">{t.label}</label>
      <input id={inputId} name="slip" type="file" accept="image/jpeg,image/png,image/webp" required className="max-w-full text-sm text-soft file:mr-3 file:min-h-10 file:cursor-pointer file:rounded-lg file:border file:border-line file:bg-surface file:px-3 file:text-ink" />
      <span className="hint">{t.hint}</span>
      {state?.error && <p role="alert" className="text-sm text-err">{state.error}</p>}
      {state?.ok && <p role="status" className="text-sm text-brand">{t.sent}</p>}
      <button type="submit" className="btn-primary justify-self-start" disabled={pending}>
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
