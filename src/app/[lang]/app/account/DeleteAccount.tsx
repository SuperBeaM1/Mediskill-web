"use client";

import { useActionState, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { deleteAccount } from "../actions";

// word must match CONFIRM_WORD in ../actions.ts
const T = {
  th: { word: "ลบ", open: "ลบบัญชี", warn: "ลบบัญชีนี้และข้อมูลผู้เรียนทุกคนในบัญชีถาวร กู้คืนไม่ได้ (เก็บไว้เฉพาะหลักฐานการชำระเงินตามกฎหมายบัญชีและภาษี)", label: (w: string) => `พิมพ์คำว่า "${w}" เพื่อยืนยัน`, cancel: "ยกเลิก", deleting: "กำลังลบ…", submit: "ลบบัญชีถาวร" },
  en: { word: "DELETE", open: "Delete account", warn: "This permanently deletes this account and every learner in it. It can't be undone (only payment evidence required by accounting and tax law is kept).", label: (w: string) => `Type "${w}" to confirm`, cancel: "Cancel", deleting: "Deleting…", submit: "Delete permanently" },
  zh: { word: "删除", open: "删除账户", warn: "将永久删除本账户及其中所有学员的数据，无法恢复（仅保留会计和税法要求的付款凭证）。", label: (w: string) => `请输入"${w}"以确认`, cancel: "取消", deleting: "正在删除…", submit: "永久删除" },
};

export function DeleteAccount() {
  const t = T[useLocale()];
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [state, action, pending] = useActionState(deleteAccount, null);

  if (!open) {
    return <button type="button" className="btn-ghost justify-self-start text-err" onClick={() => setOpen(true)}>{t.open}</button>;
  }
  return (
    <form action={action} className="grid gap-2.5 rounded-xl border border-line bg-coral-tint p-4">
      <p className="text-[0.9375rem] text-err">{t.warn}</p>
      <label htmlFor="confirm" className="text-[0.9375rem] font-medium">{t.label(t.word)}</label>
      <input id="confirm" name="confirm" autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className="max-w-xs rounded-lg border border-line bg-surface px-3 py-2" />
      {state?.error && <p role="alert" className="text-sm text-err">{state.error}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn-primary" disabled={pending || typed.trim() !== t.word}>{pending ? t.deleting : t.submit}</button>
        <button type="button" className="btn-ghost" disabled={pending} onClick={() => { setOpen(false); setTyped(""); }}>{t.cancel}</button>
      </div>
    </form>
  );
}
