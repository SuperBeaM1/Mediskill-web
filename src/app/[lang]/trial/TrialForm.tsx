"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { dict } from "@/lib/i18n";
import { bookTrial, type TrialState } from "./actions";

export type OpenSlot = { id: string; dateLabel: string; timeLabel: string; format: "onsite" | "online"; group: string | null; note: string | null; seats: number };

const T = dict({
  th: {
    booked: "จองสำเร็จ", register: "สมัครบัญชีไว้ก่อน", home: "กลับหน้าแรก",
    none: "ตอนนี้ยังไม่มีรอบทดลองที่เปิดรับ ทักไลน์ @meditskill เพื่อนัดรอบที่สะดวกได้เลย",
    pickLegend: "เลือกรอบทดลอง", step1: "1. เลือกรอบ", online: "ออนไลน์ Google Meet", onsite: "ที่ศูนย์", allAges: "ทุกวัย",
    full: "เต็ม", left: (n: number) => `ว่าง ${n}`,
    step2: "2. ข้อมูลติดต่อ", name: "ชื่อผู้ติดต่อ", phone: "เบอร์โทร", nickname: "ชื่อเล่นผู้เรียน", age: "อายุผู้เรียน (ปี)",
    note: "อยากบอกอะไรครู (ไม่บังคับ)", notePh: "เช่น ลูกสมาธิสั้น อยากลองดูก่อน หรืออยากฝึกจดจ่อตอนทำงาน",
    consent: "ยินยอมให้ MeditSkill ใช้ชื่อและเบอร์โทรนี้ติดต่อเรื่องคลาสทดลอง ตาม", policy: "นโยบายความเป็นส่วนตัว",
    booking: "กำลังจอง…", submit: "จองคลาสทดลอง",
  },
  en: {
    booked: "Booked", register: "Create an account now", home: "Back to home",
    none: "There are no open trial sessions right now. Message us on LINE @meditskill to arrange a time that suits you.",
    pickLegend: "Choose a trial session", step1: "1. Choose a session", online: "Online · Google Meet", onsite: "At the center", allAges: "All ages",
    full: "Full", left: (n: number) => `${n} left`,
    step2: "2. Contact details", name: "Contact name", phone: "Phone number", nickname: "Learner's nickname", age: "Learner's age (years)",
    note: "Anything to tell the teacher? (optional)", notePh: "e.g. My child has a short attention span, or I want to focus better at work",
    consent: "I agree that MeditSkill may use this name and phone number to contact me about the trial class, under the ", policy: "privacy policy",
    booking: "Booking…", submit: "Book a trial class",
  },
  zh: {
    booked: "预约成功", register: "先注册账户", home: "返回首页",
    none: "目前没有开放的体验课时段，请通过 LINE @meditskill 联系我们约定方便的时间。",
    pickLegend: "选择体验课时段", step1: "1. 选择时段", online: "线上 Google Meet", onsite: "在中心", allAges: "所有年龄",
    full: "已满", left: (n: number) => `剩余 ${n}`,
    step2: "2. 联系信息", name: "联系人姓名", phone: "电话号码", nickname: "学员昵称", age: "学员年龄（岁）",
    note: "想对老师说什么？（选填）", notePh: "例如：孩子注意力不集中想先试试，或想提升工作时的专注力",
    consent: "我同意 MeditSkill 依据", policy: "隐私政策",
    booking: "正在预约…", submit: "预约体验课",
  },
});

const CONSENT_TAIL = { th: "", en: ".", zh: "，使用此姓名和电话联系我关于体验课的事宜" };

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? <span id={id} role="alert" className="text-sm text-err">{msg}</span> : null;
}

export function TrialForm({ slots }: { slots: OpenSlot[] }) {
  const l = useLocale();
  const t = T[l];
  const [state, action, pending] = useActionState<TrialState, FormData>(bookTrial, null);
  const v = state?.values;
  const f = state?.fields ?? {};
  const [slot, setSlot] = useState(v?.slot ?? "");

  if (state?.done) {
    return (
      <div role="status" className="grid gap-3 rounded-2xl border-2 border-brand bg-brand-tint p-6">
        <b className="font-display text-xl">{t.booked}</b>
        <p>{state.done}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/register" className="btn-primary">{t.register}</Link>
          <Link href="/" className="btn-ghost">{t.home}</Link>
        </div>
      </div>
    );
  }

  if (slots.length === 0) {
    return <p className="panel text-soft">{t.none}</p>;
  }

  const days = [...new Set(slots.map((s) => s.dateLabel))];

  return (
    <form action={action} noValidate className="grid gap-5">
      {state?.error && <p role="alert" className="rounded-[10px] bg-coral-tint px-4 py-3 text-[0.9375rem] text-err">{state.error}</p>}

      <fieldset className="panel">
        <legend className="sr-only">{t.pickLegend}</legend>
        <h2 className="text-lg font-semibold">{t.step1}</h2>
        <Err id="slot-err" msg={f.slot} />
        <div className="grid gap-4">
          {days.map((d) => (
            <div key={d} className="grid gap-2">
              <b className="font-display text-[0.9375rem]">{d}</b>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {slots.filter((s) => s.dateLabel === d).map((s) => {
                  const full = s.seats <= 0;
                  const on = slot === s.id;
                  return (
                    <label
                      key={s.id}
                      className={`flex min-h-16 cursor-pointer items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-brand ${full ? "cursor-not-allowed opacity-50" : on ? "border-brand bg-brand-tint" : "border-line bg-surface hover:border-brand"}`}
                    >
                      <input type="radio" name="slot" value={s.id} checked={on} disabled={full} onChange={() => setSlot(s.id)} className="sr-only" />
                      <span className="min-w-0">
                        <b className="block font-display text-lg tabular-nums">{s.timeLabel}</b>
                        <span className="hint block">
                          {s.format === "online" ? t.online : t.onsite}
                          {` · ${s.group ?? t.allAges}`}
                          {s.note ? ` · ${s.note}` : ""}
                        </span>
                      </span>
                      <span className={full ? "pill-miss" : s.seats <= 2 ? "pill-wait" : "pill-ok"}>{full ? t.full : t.left(s.seats)}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <section className="panel">
        <h2 className="text-lg font-semibold">{t.step2}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="field">
            <label htmlFor="full_name">{t.name}</label>
            <input id="full_name" name="full_name" autoComplete="name" required maxLength={120} className="input" defaultValue={v?.full_name} aria-invalid={!!f.full_name} aria-describedby="full_name-err" />
            <Err id="full_name-err" msg={f.full_name} />
          </div>
          <div className="field">
            <label htmlFor="phone">{t.phone}</label>
            <input id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel" required className="input" defaultValue={v?.phone} aria-invalid={!!f.phone} aria-describedby="phone-err" />
            <Err id="phone-err" msg={f.phone} />
          </div>
          <div className="field">
            <label htmlFor="nickname">{t.nickname}</label>
            <input id="nickname" name="nickname" required maxLength={40} className="input" defaultValue={v?.nickname} aria-invalid={!!f.nickname} aria-describedby="nickname-err" />
            <Err id="nickname-err" msg={f.nickname} />
          </div>
          <div className="field">
            <label htmlFor="age">{t.age}</label>
            <input id="age" name="age" type="number" inputMode="numeric" min={4} max={110} required className="input tabular-nums" defaultValue={v?.age} aria-invalid={!!f.age} aria-describedby="age-err" />
            <Err id="age-err" msg={f.age} />
          </div>
          <div className="field sm:col-span-2">
            <label htmlFor="note">{t.note}</label>
            <textarea id="note" name="note" rows={2} maxLength={500} className="input min-h-16 py-2.5" defaultValue={v?.note} placeholder={t.notePh} />
            <Err id="note-err" msg={f.note} />
          </div>
        </div>
        <label htmlFor="consent" className="flex items-start gap-2.5 text-sm text-soft">
          <input id="consent" name="consent" type="checkbox" className="mt-0.5 size-5 flex-none accent-brand" />
          <span>
            {t.consent}<Link href="/privacy" target="_blank" className="text-brand underline">{t.policy}</Link>{CONSENT_TAIL[l]}
          </span>
        </label>
        <Err id="consent-err" msg={f.consent} />
      </section>

      <button className="btn-primary min-h-14 text-lg sm:justify-self-start sm:px-10" disabled={pending}>{pending ? t.booking : t.submit}</button>
    </form>
  );
}
