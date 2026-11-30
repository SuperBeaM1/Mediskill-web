"use client";

import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { setPrice, type PriceState } from "../actions";

const T = {
  th: { baht: "บาท", saving: "กำลังบันทึก…", save: "บันทึก" },
  en: { baht: "baht", saving: "Saving…", save: "Save" },
  zh: { baht: "泰铢", saving: "正在保存…", save: "保存" },
};

export function PriceForm({ kind, itemKey, name, sub, price }: { kind: "course" | "package"; itemKey: string; name: string; sub: string; price: number }) {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState<PriceState, FormData>(setPrice, {});
  const id = `price-${itemKey}`;
  return (
    <form action={action} className="grid gap-3 border-t border-line py-4 first:border-t-0 sm:grid-cols-[1fr_200px_auto] sm:items-end">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="key" value={itemKey} />
      <div className="min-w-0">
        <label htmlFor={id} className="block font-medium">{name}</label>
        <span className="hint">{sub}</span>
      </div>
      <div className="relative">
        <input id={id} name="price" type="number" inputMode="numeric" min={0} max={1000000} step={1} defaultValue={price} required className="input pr-12 tabular-nums" />
        <span className="pointer-events-none absolute inset-y-0 right-3.5 grid place-items-center text-sm text-soft">{t.baht}</span>
      </div>
      <div className="flex items-center gap-3">
        <button className="btn-primary" disabled={pending}>{pending ? t.saving : t.save}</button>
        <span role="status" className={`text-sm ${state.error ? "text-err" : "text-brand"}`}>{state.error ?? state.ok}</span>
      </div>
    </form>
  );
}
