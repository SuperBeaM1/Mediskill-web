"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { useLocale } from "@/components/LocaleProvider";

const T = {
  th: { label: "เวลาสูงสุดต่อวัน", min: (n: number) => `${n} นาที`, saving: "กำลังบันทึก…", save: "บันทึกเวลา", saved: "บันทึกแล้ว" },
  en: { label: "Daily maximum", min: (n: number) => `${n} min`, saving: "Saving…", save: "Save time", saved: "Saved" },
  zh: { label: "每日最长时间", min: (n: number) => `${n} 分钟`, saving: "正在保存…", save: "保存时间", saved: "已保存" },
};
type Text = (typeof T)["th"];

export function LimitForm({
  action,
  childId,
  value,
  hint,
}: {
  action: (fd: FormData) => Promise<void>;
  childId: string;
  value: number;
  hint: string;
}) {
  const t = T[useLocale()];
  const [v, setV] = useState(value);
  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="child_id" value={childId} />
      <label htmlFor="minutes" className="text-[0.9375rem] font-medium">{t.label}</label>
      <div className="flex items-center gap-3">
        <input id="minutes" name="minutes" type="range" min={10} max={30} step={5} value={v} onChange={(e) => setV(Number(e.target.value))} className="min-h-8 flex-1 accent-brand" />
        <output htmlFor="minutes" className="min-w-[72px] text-right font-display font-semibold tabular-nums">{t.min(v)}</output>
      </div>
      <span className="hint">{hint}</span>
      <Save dirty={v !== value} t={t} />
    </form>
  );
}

function Save({ dirty, t }: { dirty: boolean; t: Text }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-primary justify-self-start" disabled={!dirty || pending}>
      {pending ? t.saving : dirty ? t.save : t.saved}
    </button>
  );
}
