"use client";

import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { FieldError } from "../(auth)/FieldError";
import { addLearner, type LearnerState } from "./actions";

const T = {
  th: { nickname: "ชื่อเล่นผู้เรียน", age: "อายุ (ปี)", hint: "เพิ่มตัวเองหรือคนในครอบครัวก็ได้ ระบบจัดกลุ่มเนื้อหาตามวัยให้อัตโนมัติ", saving: "กำลังบันทึก…", next: "ไปต่อ", add: "เพิ่มผู้เรียน" },
  en: { nickname: "Learner's nickname", age: "Age (years)", hint: "Add yourself or a family member. Content is grouped by age automatically", saving: "Saving…", next: "Continue", add: "Add learner" },
  zh: { nickname: "学员昵称", age: "年龄（岁）", hint: "可以添加自己或家人，系统会按年龄自动分组内容", saving: "正在保存…", next: "继续", add: "添加学员" },
};

export function AddLearner({ first = false }: { first?: boolean }) {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState<LearnerState, FormData>(addLearner, null);
  const f = state?.fields ?? {};
  const v = state?.values;
  return (
    <form action={action} noValidate className="grid gap-3.5">
      {state?.error && <p role="alert" className="rounded-[10px] bg-coral-tint px-4 py-3 text-[0.9375rem] text-err">{state.error}</p>}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="nickname">{t.nickname}</label>
          <input id="nickname" name="nickname" maxLength={40} required className="input" defaultValue={v?.nickname} aria-invalid={!!f.nickname} />
          <FieldError id="nickname-err" msg={f.nickname} />
        </div>
        <div className="field">
          <label htmlFor="age">{t.age}</label>
          <input id="age" name="age" type="number" inputMode="numeric" min={4} max={110} required className="input tabular-nums" defaultValue={v?.age} aria-invalid={!!f.age} />
          <FieldError id="age-err" msg={f.age} />
        </div>
      </div>
      <span className="hint">{t.hint}</span>
      <button className={`btn-primary ${first ? "w-full sm:w-auto sm:min-w-40" : "justify-self-start"}`} disabled={pending}>
        {pending ? t.saving : first ? t.next : t.add}
      </button>
    </form>
  );
}
