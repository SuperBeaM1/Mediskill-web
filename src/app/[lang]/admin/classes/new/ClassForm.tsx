"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { AGE_GROUP_LABEL, AGE_GROUPS, DOW, type AgeGroup } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { createClass, type ClassState } from "../../actions";

type Course = { level: number; name: string; sessions: number };

const T = dict({
  th: {
    ages: { seed: "5–7 ปี", sprout: "8–10 ปี", tree: "11–12 ปี", teen: "13–19 ปี", adult: "20–59 ปี", senior: "60 ปีขึ้นไป" } as Record<AgeGroup, string>,
    info: "ข้อมูลคลาส", course: "คอร์ส", sessions: (n: number) => `${n} คาบ`, group: "กลุ่มวัย",
    name: "ชื่อคลาส", namePh: "เช่น Level 1 · วัยทำงาน (เสาร์เช้า)", room: "ห้อง", roomPh: "เช่น ห้อง Focus 1 หรือ Google Meet", seats: "จำนวนที่นั่ง",
    schedule: "ตารางเรียน", start: "วันเริ่มเรียน", time: "เวลาเริ่ม", minutes: "ความยาวต่อคาบ (นาที)", days: "เรียนทุกวัน",
    summary: (n: number) => `ระบบจะสร้าง ${n} คาบให้อัตโนมัติ`, weeks: (d: number, w: number) => `เรียนสัปดาห์ละ ${d} วัน ประมาณ ${w} สัปดาห์`, pickDays: "เลือกวันเรียนก่อน",
    creating: "กำลังสร้าง…", create: "สร้างคลาส", cancel: "ยกเลิก",
  },
  en: {
    ages: { seed: "5–7 yrs", sprout: "8–10 yrs", tree: "11–12 yrs", teen: "13–19 yrs", adult: "20–59 yrs", senior: "60+ yrs" },
    info: "Class details", course: "Course", sessions: (n: number) => `${n} sessions`, group: "Age group",
    name: "Class name", namePh: "e.g. Level 1 · Adults (Saturday morning)", room: "Room", roomPh: "e.g. Focus Room 1 or Google Meet", seats: "Seats",
    schedule: "Schedule", start: "Start date", time: "Start time", minutes: "Length per session (minutes)", days: "Class days",
    summary: (n: number) => `${n} sessions will be created automatically.`, weeks: (d: number, w: number) => `${d} day(s) a week, about ${w} weeks`, pickDays: "Choose class days first",
    creating: "Creating…", create: "Create class", cancel: "Cancel",
  },
  zh: {
    ages: { seed: "5–7 岁", sprout: "8–10 岁", tree: "11–12 岁", teen: "13–19 岁", adult: "20–59 岁", senior: "60 岁以上" },
    info: "班级信息", course: "课程", sessions: (n: number) => `${n} 节`, group: "年龄组",
    name: "班级名称", namePh: "例如：Level 1 · 职场人士（周六上午）", room: "教室", roomPh: "例如：Focus 1 教室或 Google Meet", seats: "座位数",
    schedule: "课表", start: "开课日期", time: "开始时间", minutes: "每节时长（分钟）", days: "上课日",
    summary: (n: number) => `系统将自动生成 ${n} 节课，`, weeks: (d: number, w: number) => `每周上 ${d} 天，约 ${w} 周`, pickDays: "请先选择上课日",
    creating: "正在创建…", create: "创建班级", cancel: "取消",
  },
});

function Err({ msg }: { msg?: string }) {
  return msg ? <span role="alert" className="text-sm text-err">{msg}</span> : null;
}

export function ClassForm({ courses, today }: { courses: Course[]; today: string }) {
  const l = useLocale();
  const t = T[l];
  const [state, action, pending] = useActionState<ClassState, FormData>(createClass, null);
  const v = state?.values;
  const f = state?.fields ?? {};
  const [level, setLevel] = useState(v?.level ?? "1");
  const [days, setDays] = useState<number[]>(v?.days ?? [6]);
  const course = courses.find((c) => String(c.level) === level);
  const weeks = course ? Math.ceil(course.sessions / Math.max(days.length, 1)) : 0;

  return (
    <form action={action} noValidate className="grid gap-5">
      {state?.error && <p role="alert" className="rounded-[10px] bg-coral-tint px-4 py-3 text-[0.9375rem] text-err">{state.error}</p>}

      <section className="panel">
        <h2 className="text-lg font-semibold">{t.info}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="field">
            <label htmlFor="level">{t.course}</label>
            <select id="level" name="level" className="input" value={level} onChange={(e) => setLevel(e.target.value)}>
              {courses.map((c) => (
                <option key={c.level} value={c.level}>{c.name} ({t.sessions(c.sessions)})</option>
              ))}
            </select>
            <Err msg={f.level} />
          </div>
          <div className="field">
            <label htmlFor="age_group">{t.group}</label>
            <select id="age_group" name="age_group" className="input" defaultValue={v?.age_group ?? "adult"} aria-invalid={!!f.age_group}>
              {AGE_GROUPS.map((g) => (
                <option key={g} value={g}>{AGE_GROUP_LABEL[l][g]} · {t.ages[g]}</option>
              ))}
            </select>
            <Err msg={f.age_group} />
          </div>
          <div className="field sm:col-span-2">
            <label htmlFor="title">{t.name}</label>
            <input id="title" name="title" maxLength={120} required className="input" defaultValue={v?.title} placeholder={t.namePh} aria-invalid={!!f.title} />
            <Err msg={f.title} />
          </div>
          <div className="field">
            <label htmlFor="room">{t.room}</label>
            <input id="room" name="room" maxLength={60} className="input" defaultValue={v?.room} placeholder={t.roomPh} aria-invalid={!!f.room} />
            <Err msg={f.room} />
          </div>
          <div className="field">
            <label htmlFor="capacity">{t.seats}</label>
            <input id="capacity" name="capacity" type="number" inputMode="numeric" min={1} max={100} required className="input tabular-nums" defaultValue={v?.capacity ?? "10"} aria-invalid={!!f.capacity} />
            <Err msg={f.capacity} />
          </div>
        </div>
      </section>

      <section className="panel">
        <h2 className="text-lg font-semibold">{t.schedule}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="field">
            <label htmlFor="start">{t.start}</label>
            <input id="start" name="start" type="date" min={today} required className="input" defaultValue={v?.start} aria-invalid={!!f.start} />
            <Err msg={f.start} />
          </div>
          <div className="field">
            <label htmlFor="time">{t.time}</label>
            <input id="time" name="time" type="time" required className="input" defaultValue={v?.time ?? "10:00"} aria-invalid={!!f.time} />
            <Err msg={f.time} />
          </div>
          <div className="field">
            <label htmlFor="minutes">{t.minutes}</label>
            <input id="minutes" name="minutes" type="number" inputMode="numeric" min={15} max={180} step={5} required className="input tabular-nums" defaultValue={v?.minutes ?? "60"} aria-invalid={!!f.minutes} />
            <Err msg={f.minutes} />
          </div>
        </div>
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-[0.9375rem] font-medium">{t.days}</legend>
          <div className="flex flex-wrap gap-2">
            {DOW[l].map((d, i) => {
              const on = days.includes(i);
              return (
                <label key={d} className={`grid size-12 cursor-pointer place-items-center rounded-[10px] border font-display font-medium transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-brand ${on ? "border-brand bg-brand text-brand-ink" : "border-line bg-surface hover:border-brand"}`}>
                  <input type="checkbox" name="days" value={i} checked={on} onChange={() => setDays(on ? days.filter((x) => x !== i) : [...days, i].sort())} className="sr-only" />
                  {d}
                </label>
              );
            })}
          </div>
          <Err msg={f.days} />
        </fieldset>
        <p className="rounded-[10px] bg-brand-tint px-4 py-3 text-[0.9375rem] text-brand" aria-live="polite">
          {t.summary(course?.sessions ?? 0)} {days.length ? t.weeks(days.length, weeks) : t.pickDays}
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <button className="btn-primary" disabled={pending}>{pending ? t.creating : t.create}</button>
        <Link href="/admin/classes" className="btn-ghost">{t.cancel}</Link>
      </div>
    </form>
  );
}
