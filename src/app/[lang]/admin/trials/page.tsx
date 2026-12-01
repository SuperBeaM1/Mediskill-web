import type { Metadata } from "next";
import { PageHead } from "@/components/ChildSwitcher";
import { AGE_GROUP_LABEL, bkkParts, fmtDate, fmtLongDate, fmtTime, nowMs, type AgeGroup } from "@/lib/format";
import { dict, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { deleteTrialSlot, setTrialStatus } from "../actions";
import { SlotForm } from "./SlotForm";

type Booking = { id: string; full_name: string; phone: string; learner_nickname: string; learner_age: number; note: string | null; status: string; created_at: string };
type Slot = { id: string; starts_at: string; minutes: number; format: string; age_group: AgeGroup | null; capacity: number; note: string | null; trial_bookings: Booking[] };

const STATUSES = ["new", "confirmed", "attended", "cancelled"] as const;
const PILL: Record<string, string> = { new: "pill-wait", confirmed: "pill-ok", attended: "pill-ok", cancelled: "pill-miss" };

const T = dict({
  th: {
    title: "คลาสทดลอง",
    sub: (n: number) => `รอโทรยืนยัน ${n} คน · หน้าจองสำหรับลูกค้าอยู่ที่ /trial`,
    open: "เปิดรอบใหม่", upcoming: "รอบที่จะถึง", noUpcoming: "ยังไม่มีรอบที่เปิด", past: "ผ่านไปแล้ว (14 วันล่าสุด)",
    status: { new: "ใหม่ รอโทร", confirmed: "ยืนยันแล้ว", attended: "มาเรียนแล้ว", cancelled: "ยกเลิก" } as Record<string, string>,
    online: "ออนไลน์", onsite: "ที่ศูนย์", allAges: "ทุกวัย", booked: (a: number, c: number) => `จอง ${a}/${c}`, close: "ปิดรอบ",
    noBookings: "ยังไม่มีคนจอง", learner: (n: string, a: number) => `${n} (${a} ปี)`,
    contact: "ติดต่อ", bookedOn: (d: string) => `จองเมื่อ ${d}`, statusOf: (n: string) => `สถานะของ ${n}`, save: "บันทึก",
  },
  en: {
    title: "Trial classes",
    sub: (n: number) => `${n} awaiting a confirmation call · the customer booking page is /trial`,
    open: "Open a new session", upcoming: "Upcoming sessions", noUpcoming: "No sessions open yet", past: "Past (last 14 days)",
    status: { new: "New, to call", confirmed: "Confirmed", attended: "Attended", cancelled: "Cancelled" },
    online: "Online", onsite: "At the center", allAges: "All ages", booked: (a: number, c: number) => `${a}/${c} booked`, close: "Close session",
    noBookings: "No bookings yet", learner: (n: string, a: number) => `${n} (${a} yrs)`,
    contact: "Contact", bookedOn: (d: string) => `booked ${d}`, statusOf: (n: string) => `Status for ${n}`, save: "Save",
  },
  zh: {
    title: "体验课",
    sub: (n: number) => `${n} 人待致电确认 · 客户预约页面为 /trial`,
    open: "开放新时段", upcoming: "即将开始的时段", noUpcoming: "还没有开放的时段", past: "已结束（最近 14 天）",
    status: { new: "新预约，待致电", confirmed: "已确认", attended: "已到课", cancelled: "已取消" },
    online: "线上", onsite: "在中心", allAges: "所有年龄", booked: (a: number, c: number) => `已约 ${a}/${c}`, close: "关闭时段",
    noBookings: "还没有人预约", learner: (n: string, a: number) => `${n}（${a} 岁）`,
    contact: "联系人", bookedOn: (d: string) => `预约于 ${d}`, statusOf: (n: string) => `${n} 的状态`, save: "保存",
  },
});
type Text = (typeof T)["th"];

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function TrialsPage() {
  const l = await getLocale();
  const t = T[l];
  const { supabase } = await requireAdmin();
  const now = nowMs();
  const since = new Date(now - 14 * 864e5).toISOString();
  const { data } = await supabase
    .from("trial_slots")
    .select("id, starts_at, minutes, format, age_group, capacity, note, trial_bookings(id, full_name, phone, learner_nickname, learner_age, note, status, created_at)")
    .gte("starts_at", since)
    .order("starts_at");
  const slots = (data ?? []) as unknown as Slot[];
  const upcoming = slots.filter((s) => Date.parse(s.starts_at) > now);
  const past = slots.filter((s) => Date.parse(s.starts_at) <= now).reverse();
  const newCount = slots.flatMap((s) => s.trial_bookings).filter((b) => b.status === "new").length;

  return (
    <>
      <PageHead title={t.title} sub={t.sub(newCount)} />

      <section className="panel" aria-labelledby="h-new-slot">
        <h2 id="h-new-slot" className="text-lg font-semibold">{t.open}</h2>
        <SlotForm today={bkkParts(new Date(now)).key} />
      </section>

      <SlotGroup title={t.upcoming} slots={upcoming} empty={t.noUpcoming} canDelete t={t} l={l} />
      {past.length > 0 && <SlotGroup title={t.past} slots={past} empty="" t={t} l={l} />}
    </>
  );
}

function SlotGroup({ title, slots, empty, canDelete = false, t, l }: { title: string; slots: Slot[]; empty: string; canDelete?: boolean; t: Text; l: Locale }) {
  return (
    <section className="grid gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {slots.length === 0 && <p className="panel hint">{empty}</p>}
      {slots.map((s) => {
        const active = s.trial_bookings.filter((b) => b.status !== "cancelled");
        return (
          <article key={s.id} className="panel">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <b className="block font-display text-lg">
                  {fmtLongDate(s.starts_at, l)} · {fmtTime(s.starts_at, l)}–{fmtTime(new Date(Date.parse(s.starts_at) + s.minutes * 6e4), l)}
                </b>
                <span className="hint">
                  {s.format === "online" ? t.online : t.onsite} · {s.age_group ? AGE_GROUP_LABEL[l][s.age_group] : t.allAges}
                  {s.note ? ` · ${s.note}` : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={active.length >= s.capacity ? "pill-miss" : "pill-ok"}>{t.booked(active.length, s.capacity)}</span>
                {canDelete && active.length === 0 && (
                  <form action={deleteTrialSlot}>
                    <input type="hidden" name="slot_id" value={s.id} />
                    <button className="btn-ghost min-h-10 px-3 text-sm hover:border-coral hover:text-coral">{t.close}</button>
                  </form>
                )}
              </div>
            </div>
            {s.trial_bookings.length === 0 ? (
              <p className="hint">{t.noBookings}</p>
            ) : (
              <ul className="grid">
                {s.trial_bookings.map((b) => (
                  <li key={b.id} className="grid gap-2 border-t border-line py-3 first:border-t-0 md:grid-cols-[1fr_auto] md:items-center">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <b className="font-medium">{t.learner(b.learner_nickname, b.learner_age)}</b>
                        <span className={PILL[b.status] ?? "pill-wait"}>{t.status[b.status] ?? b.status}</span>
                      </div>
                      <span className="hint block">
                        {t.contact} {b.full_name} · <a href={`tel:${b.phone}`} className="text-brand">{b.phone}</a> · {t.bookedOn(fmtDate(b.created_at, l))}
                      </span>
                      {b.note && <p className="mt-1 text-[0.9375rem]">“{b.note}”</p>}
                    </div>
                    <form action={setTrialStatus} className="flex gap-2">
                      <input type="hidden" name="booking_id" value={b.id} />
                      <label htmlFor={`st-${b.id}`} className="sr-only">{t.statusOf(b.learner_nickname)}</label>
                      <select id={`st-${b.id}`} name="status" defaultValue={b.status} className="input min-h-11 w-40">
                        {STATUSES.map((k) => (
                          <option key={k} value={k}>{t.status[k]}</option>
                        ))}
                      </select>
                      <button className="btn-ghost min-h-11">{t.save}</button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </section>
  );
}
