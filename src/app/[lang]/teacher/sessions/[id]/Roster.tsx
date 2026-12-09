"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { saveAttendance, type AttendanceState } from "../../actions";

const T = {
  th: {
    count: (p: React.ReactNode, n: number) => <>มาเรียน {p} จาก {n} คน</>, all: "มาครบทุกคน (ยกเว้นคนลา)", leave: "แจ้งลา", attOf: (n: string) => `การเข้าเรียนของ ${n}`,
    present: "มา", absent: "ขาด", onLeave: "ลา", focus: "คะแนนจดจ่อในคาบ", note: "บันทึกพฤติกรรม (ไม่บังคับ)", notePh: "เช่น ตั้งใจดีช่วงหายใจ แต่วอกแวกช่วงเกม",
    saving: "กำลังบันทึก…", save: "บันทึกการเช็กชื่อ",
    group: "คาบนี้มีกิจกรรมกลุ่ม", groupHint: "เปิดเพื่อให้คะแนนกิจกรรมกลุ่ม (SQ) กับผู้เรียนที่มาเรียน คะแนนนี้ใช้คิดด้าน SQ ในรายงาน 6-I",
    report: "รายงาน 6-I", reportOf: (n: string) => `รายงาน 6-I ของ ${n}`,
    sq: "คะแนนกิจกรรมกลุ่ม (SQ)", sqNote: "หมายเหตุกิจกรรมกลุ่ม (ไม่บังคับ)", sqNotePh: "เช่น ช่วยเพื่อนในทีม เป็นผู้นำกลุ่ม",
  },
  en: {
    count: (p: React.ReactNode, n: number) => <>{p} of {n} present</>, all: "All present (except on leave)", leave: "On leave", attOf: (n: string) => `Attendance for ${n}`,
    present: "Present", absent: "Absent", onLeave: "Leave", focus: "Focus score this session", note: "Behaviour note (optional)", notePh: "e.g. Focused well during breathing but distracted during games",
    saving: "Saving…", save: "Save roll call",
    group: "This session had a group activity", groupHint: "Turn on to give a group activity (SQ) score to learners who are present. It counts toward SQ in the 6-I report",
    report: "6-I report", reportOf: (n: string) => `6-I report for ${n}`,
    sq: "Group activity score (SQ)", sqNote: "Group activity note (optional)", sqNotePh: "e.g. Helped teammates, led the group",
  },
  zh: {
    count: (p: React.ReactNode, n: number) => <>出席 {p} / {n} 人</>, all: "全部出席（请假者除外）", leave: "已请假", attOf: (n: string) => `${n} 的出勤`,
    present: "出席", absent: "缺席", onLeave: "请假", focus: "本节课专注评分", note: "行为记录（选填）", notePh: "例如：呼吸练习时很专注，但玩游戏时分心",
    saving: "正在保存…", save: "保存点名",
    group: "本节课有团体活动", groupHint: "开启后可为出席学员评团体活动分（SQ），计入 6-I 报告的 SQ",
    report: "6-I 报告", reportOf: (n: string) => `${n} 的 6-I 报告`,
    sq: "团体活动评分（SQ）", sqNote: "团体活动备注（选填）", sqNotePh: "例如：帮助队友、带领小组",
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
  sq: number | null;
  sqNote: string | null;
};

export function Roster({ sessionId, rows }: { sessionId: string; rows: RosterRow[] }) {
  const t = T[useLocale()];
  const [state, action, pending] = useActionState<AttendanceState, FormData>(saveAttendance, null);
  const [status, setStatus] = useState<Record<string, string>>(() =>
    Object.fromEntries(rows.map((r) => [r.id, r.present == null ? (r.leave ? "absent" : "") : r.present ? "present" : "absent"])),
  );
  const [focus, setFocus] = useState<Record<string, number>>(() => Object.fromEntries(rows.map((r) => [r.id, r.focus ?? 70])));
  const hadSq = rows.some((r) => r.sq != null);
  const [group, setGroup] = useState(hadSq);
  const [sq, setSq] = useState<Record<string, number>>(() => Object.fromEntries(rows.map((r) => [r.id, r.sq ?? 70])));
  const presentCount = Object.values(status).filter((s) => s === "present").length;

  // Submit by hand instead of <form action>: React 19 resets the form after an action,
  // which unticks the controlled checkbox and radios in the DOM while state still shows them on.
  // A second save would then send "no group activity" and wipe the SQ scores.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  }

  function markAll() {
    setStatus(Object.fromEntries(rows.map((r) => [r.id, r.leave ? "absent" : "present"])));
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <input type="hidden" name="session_id" value={sessionId} />
      {hadSq && <input type="hidden" name="had_sq" value="1" />}
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface p-4 has-[:checked]:border-brand has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-brand">
        <input type="checkbox" name="group_activity" checked={group} onChange={(e) => setGroup(e.target.checked)} className="mt-1 size-5 flex-none accent-brand" />
        <span className="grid gap-0.5">
          <b className="font-medium">{t.group}</b>
          <span className="hint">{t.groupHint}</span>
        </span>
      </label>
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
                    <span className="hint">
                      {r.group} ·{" "}
                      <Link href={`/teacher/learners/${r.id}?from=${sessionId}`} aria-label={t.reportOf(r.nickname)} className="text-brand">{t.report}</Link>
                    </span>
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
              {s === "present" && group && (
                <div className="grid gap-3 rounded-lg bg-orange-tint p-3">
                  <div className="grid gap-1">
                    <label htmlFor={`sq_${r.id}`} className="flex justify-between text-sm">
                      <span>{t.sq}</span>
                      <b className="tabular-nums">{sq[r.id]}/100</b>
                    </label>
                    <input
                      id={`sq_${r.id}`}
                      name={`sq_${r.id}`}
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={sq[r.id]}
                      onChange={(e) => setSq({ ...sq, [r.id]: Number(e.target.value) })}
                      className="min-h-8 accent-orange"
                    />
                  </div>
                  <div className="grid gap-1">
                    <label htmlFor={`sq_note_${r.id}`} className="text-sm">{t.sqNote}</label>
                    <input id={`sq_note_${r.id}`} name={`sq_note_${r.id}`} type="text" maxLength={500} defaultValue={r.sqNote ?? ""} className="input" placeholder={t.sqNotePh} />
                  </div>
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
