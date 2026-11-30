"use client";

import { useActionState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { AGE_GROUP_LABEL, AGE_GROUPS } from "@/lib/format";
import { createTrialSlot, type SlotState } from "../actions";

const T = {
  th: {
    date: "วันที่", time: "เวลาเริ่ม", minutes: "ความยาว (นาที)", format: "รูปแบบ", onsite: "ที่ศูนย์", online: "ออนไลน์ Google Meet",
    group: "กลุ่มวัย", allAges: "ทุกวัย", seats: "ที่นั่ง", note: "หมายเหตุที่ผู้จองเห็น (ไม่บังคับ)", notePh: "เช่น ห้อง Focus 1 หรือ ผู้ปกครองนั่งด้วย",
    opening: "กำลังเปิดรอบ…", open: "เปิดรอบทดลอง",
  },
  en: {
    date: "Date", time: "Start time", minutes: "Length (minutes)", format: "Format", onsite: "At the center", online: "Online · Google Meet",
    group: "Age group", allAges: "All ages", seats: "Seats", note: "Note shown to bookers (optional)", notePh: "e.g. Focus Room 1, or parent joins",
    opening: "Opening…", open: "Open trial session",
  },
  zh: {
    date: "日期", time: "开始时间", minutes: "时长（分钟）", format: "形式", onsite: "在中心", online: "线上 Google Meet",
    group: "年龄组", allAges: "所有年龄", seats: "座位数", note: "预约者可见的备注（选填）", notePh: "例如：Focus 1 教室，或需家长陪同",
    opening: "正在开放…", open: "开放体验课时段",
  },
};

export function SlotForm({ today }: { today: string }) {
  const l = useLocale();
  const t = T[l];
  const [state, action, pending] = useActionState<SlotState, FormData>(createTrialSlot, null);
  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="field">
          <label htmlFor="date">{t.date}</label>
          <input id="date" name="date" type="date" min={today} required className="input" />
        </div>
        <div className="field">
          <label htmlFor="time">{t.time}</label>
          <input id="time" name="time" type="time" defaultValue="10:00" required className="input" />
        </div>
        <div className="field">
          <label htmlFor="minutes">{t.minutes}</label>
          <input id="minutes" name="minutes" type="number" min={15} max={180} step={5} defaultValue={60} required className="input tabular-nums" />
        </div>
        <div className="field">
          <label htmlFor="format">{t.format}</label>
          <select id="format" name="format" className="input" defaultValue="onsite">
            <option value="onsite">{t.onsite}</option>
            <option value="online">{t.online}</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="age_group">{t.group}</label>
          <select id="age_group" name="age_group" className="input" defaultValue="">
            <option value="">{t.allAges}</option>
            {AGE_GROUPS.map((g) => (
              <option key={g} value={g}>{AGE_GROUP_LABEL[l][g]}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="capacity">{t.seats}</label>
          <input id="capacity" name="capacity" type="number" min={1} max={100} defaultValue={6} required className="input tabular-nums" />
        </div>
        <div className="field sm:col-span-3">
          <label htmlFor="note">{t.note}</label>
          <input id="note" name="note" maxLength={200} className="input" placeholder={t.notePh} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn-primary" disabled={pending}>{pending ? t.opening : t.open}</button>
        <span role="status" className={`text-sm ${state?.error ? "text-err" : "text-brand"}`}>{state?.error ?? state?.ok}</span>
      </div>
    </form>
  );
}
