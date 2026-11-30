"use client";

import { useActionState, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { saveAttendance, type AttendanceState } from "../../actions";

const T = {
  th: {
    count: (p: React.ReactNode, n: number) => <>มาเรียน {p} จาก {n} คน</>, all: "มาครบทุกคน (ยกเว้นคนลา)", leave: "แจ้งลา", attOf: (n: string) => `การเข้าเรียนของ ${n}`,
    present: "มา", absent: "ขาด", onLeave: "ลา", focus: "คะแนนจดจ่อในคาบ", note: "บันทึกพฤติกรรม (ไม่บังคับ)", notePh: "เช่น ตั้งใจดีช่วงหายใจ แต่วอกแวกช่วงเกม",
    saving: "กำลังบันทึก…", save: "บันทึกการเช็กชื่อ",
  },
  en: {
    count: (p: React.ReactNode, n: number) => <>{p} of {n} present</>, all: "All present (except on leave)", leave: "On leave", attOf: (n: string) => `Attendance for ${n}`,
    present: "Present", absent: "Absent", onLeave: "Leave", focus: "Focus score this session", note: "Behaviour note (optional)", notePh: "e.g. Focused well during breathing but distracted during games",
    saving: "Saving…", save: "Save roll call",
  },
  zh: {
    count: (p: React.ReactNode, n: number) => <>出席 {p} / {n} 人</>, all: "全部出席（请假者除外）", leave: "已请假", attOf: (n: string) => `${n} 的出勤`,
    present: "出席", absent: "缺席", onLeave: "请假", focus: "本节课专注评分", note: "行为记录（选填）", notePh: "例如：呼吸练习时很专注，但玩游戏时分心",
    saving: "正在保存…", save: "保存点名",
  },
};

export type RosterRow = {
  id: string;
  nickname: string;
  group: string;
  leave: boolean;
  present: boolean | null;
  focus: number | null;
  note: string | null;
};

export function Roster({ sessionId, rows }: { sessionId: string; rows: RosterRow[] }) {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState<AttendanceState, FormData>(saveAttendance, null);
  const [status, setStatus] = useState<Record<string, string>>(() =>
    Object.fromEntries(rows.map((r) => [r.id, r.present == null ? (r.leave ? "absent" : "") : r.present ? "present" : "absent"])),
  );
  const [focus, setFocus] = useState<Record<string, number>>(() => Object.fromEntries(rows.map((r) => [r.id, r.focus ?? 70])));
  const presentCount = Object.values(status).filter((s) => s === "present").length;

  function markAll() {
    setStatus(Object.fromEntries(rows.map((r) => [r.id, r.leave ? "absent" : "present"])));
  }

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="session_id" value={sessionId} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.9375rem]">{t.count(<b className="tabular-nums">{presentCount}</b>, rows.length)}</p>
        <button type="button" onClick={markAll} className="btn-ghost min-h-10 text-sm">{t.all}</button>
      </div>

      <ul className="grid gap-3">
        {rows.map((r) => {
          const s = status[r.id] ?? "";
          return (
            <li key={r.id} className="grid gap-3 rounded-xl border border-line bg-surface p-4">
              <input type="hidden" name="child" value={r.id} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 flex-none place-items-center rounded-lg bg-brand-tint font-display font-semibold text-brand">{r.nickname.slice(0, 1)}</span>
                  <div className="min-w-0">
                    <b className="block truncate font-medium">{r.nickname}</b>
                    <span className="hint">{r.group}</span>
                  </div>
                  {r.leave && <span className="pill-wait">{t.leave}</span>}
                </div>
                <fieldset className="flex gap-2">
                  <legend className="sr-only">{t.attOf(r.nickname)}</legend>
                  {[["present", t.present], ["absent", r.leave ? t.onLeave : t.absent]].map(([val, label]) => (
                    <label
                      key={val}
                      className={`grid min-h-11 min-w-16 cursor-pointer place-items-center rounded-[10px] border px-3 font-medium transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-brand ${s === val ? (val === "present" ? "border-brand bg-brand text-brand-ink" : "border-coral bg-coral-tint text-coral") : "border-line hover:border-brand"}`}
                    >
                      <input type="radio" name={`status_${r.id}`} value={val} checked={s === val} onChange={() => setStatus({ ...status, [r.id]: val })} className="sr-only" />
                      {label}
                    </label>
                  ))}
                </fieldset>
              </div>

              {s === "present" && (
                <div className="grid gap-1">
                  <label htmlFor={`focus_${r.id}`} className="flex justify-between text-sm">
                    <span>{t.focus}</span>
                    <b className="tabular-nums">{focus[r.id]}/100</b>
                  </label>
                  <input
                    id={`focus_${r.id}`}
                    name={`focus_${r.id}`}
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={focus[r.id]}
                    onChange={(e) => setFocus({ ...focus, [r.id]: Number(e.target.value) })}
                    className="min-h-8 accent-brand"
                  />
                </div>
              )}
              <div className="grid gap-1">
                <label htmlFor={`note_${r.id}`} className="text-sm">{t.note}</label>
                <textarea id={`note_${r.id}`} name={`note_${r.id}`} rows={2} maxLength={500} defaultValue={r.note ?? ""} className="input min-h-16 py-2.5" placeholder={t.notePh} />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur">
        <button className="btn-primary" disabled={pending}>{pending ? t.saving : t.save}</button>
        <span role="status" className={`text-sm ${state?.error ? "text-err" : "text-brand"}`}>{state?.error ?? state?.ok}</span>
      </div>
    </form>
  );
}
