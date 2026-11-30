"use server";

import { redirect } from "next/navigation";
import { AGE_GROUPS as GROUPS } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { revalidateAll } from "@/lib/revalidate";
import { requireAdmin } from "@/lib/supabase/server";

const UUID = /^[0-9a-f-]{36}$/i;
const AGE_GROUPS: string[] = GROUPS;

const T = dict({
  th: {
    bad: "ข้อมูลไม่ถูกต้อง", price: "ใส่ราคาเป็นจำนวนเต็ม 0–1,000,000 บาท", saveFail: "บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง", saved: "บันทึกแล้ว",
    level: "เลือกเลเวล", group: "เลือกกลุ่มวัย", title: "ตั้งชื่อคลาส ไม่เกิน 120 ตัวอักษร", room: "ชื่อห้องไม่เกิน 60 ตัวอักษร",
    seats: "ที่นั่ง 1–100", start: "เลือกวันเริ่มเรียน", time: "เลือกเวลาเริ่ม", minutes: "ความยาว 15–180 นาที", days: "เลือกอย่างน้อย 1 วัน",
    past: "วันเริ่มเรียนต้องไม่ใช่วันที่ผ่านมาแล้ว", createFail: "สร้างคลาสไม่สำเร็จ ลองใหม่อีกครั้ง",
    dateTime: "เลือกวันและเวลา", format: "เลือกรูปแบบ", badGroup: "กลุ่มวัยไม่ถูกต้อง", note: "หมายเหตุไม่เกิน 200 ตัวอักษร",
    future: "วันเวลาต้องเป็นอนาคต", openFail: "เปิดรอบไม่สำเร็จ ลองใหม่อีกครั้ง", opened: "เปิดรอบแล้ว",
  },
  en: {
    bad: "Invalid data", price: "Enter a whole number from 0 to 1,000,000 baht", saveFail: "Couldn't save. Please try again", saved: "Saved",
    level: "Choose a level", group: "Choose an age group", title: "Name the class, up to 120 characters", room: "Room name up to 60 characters",
    seats: "Seats 1–100", start: "Choose a start date", time: "Choose a start time", minutes: "Length 15–180 minutes", days: "Choose at least 1 day",
    past: "The start date can't be in the past", createFail: "Couldn't create the class. Please try again",
    dateTime: "Choose a date and time", format: "Choose a format", badGroup: "Invalid age group", note: "Note up to 200 characters",
    future: "Date and time must be in the future", openFail: "Couldn't open the session. Please try again", opened: "Session opened",
  },
  zh: {
    bad: "数据无效", price: "请输入 0–1,000,000 泰铢之间的整数", saveFail: "保存失败，请重试", saved: "已保存",
    level: "请选择级别", group: "请选择年龄组", title: "请填写班级名称，不超过 120 个字符", room: "教室名称不超过 60 个字符",
    seats: "座位数 1–100", start: "请选择开课日期", time: "请选择开始时间", minutes: "时长 15–180 分钟", days: "请至少选择 1 天",
    past: "开课日期不能是过去的日期", createFail: "创建班级失败，请重试",
    dateTime: "请选择日期和时间", format: "请选择上课形式", badGroup: "年龄组无效", note: "备注不超过 200 个字符",
    future: "日期和时间必须在未来", openFail: "开放时段失败，请重试", opened: "时段已开放",
  },
});

/** Approve or reject a submitted slip. The RPC re-checks admin and status. */
export async function reviewPayment(formData: FormData) {
  const id = String(formData.get("payment_id") ?? "");
  if (!UUID.test(id)) throw new Error("Invalid payment");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.rpc("admin_review_payment", { p_payment: id, p_approve: formData.get("decision") === "approve" });
  if (error) throw new Error(error.message);
  revalidateAll("/admin", "layout");
}

export type PriceState = { ok?: string; error?: string };

export async function setPrice(_: PriceState, formData: FormData): Promise<PriceState> {
  const t = T[await actionLocale()];
  const kind = String(formData.get("kind"));
  const key = String(formData.get("key"));
  const price = Number(formData.get("price"));
  if (!["course", "package"].includes(kind) || !/^[a-z0-9_]{1,40}$/.test(key)) return { error: t.bad };
  if (!Number.isInteger(price) || price < 0 || price > 1_000_000) return { error: t.price };
  const { supabase } = await requireAdmin();
  const { error } = await supabase.rpc("admin_set_price", { p_kind: kind, p_key: key, p_price: price });
  if (error) return { error: t.saveFail };
  revalidateAll("/admin/prices");
  return { ok: t.saved };
}

export type ClassValues = { level: string; age_group: string; title: string; room: string; capacity: string; start: string; time: string; minutes: string; days: number[] };
export type ClassState = { error?: string; fields?: Record<string, string>; values?: ClassValues } | null;

/** Creates a class and its sessions through admin_create_class, then opens the class list. */
export async function createClass(_: ClassState, formData: FormData): Promise<ClassState> {
  const t = T[await actionLocale()];
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const level = Number(get("level"));
  const ageGroup = get("age_group");
  const title = get("title");
  const room = get("room");
  const capacity = Number(get("capacity"));
  const start = get("start");
  const time = get("time");
  const minutes = Number(get("minutes"));
  const days = formData.getAll("days").map(Number);

  const values: ClassValues = { level: get("level"), age_group: ageGroup, title, room, capacity: get("capacity"), start, time, minutes: get("minutes"), days };
  const fields: Record<string, string> = {};
  if (![1, 2, 3].includes(level)) fields.level = t.level;
  if (!AGE_GROUPS.includes(ageGroup)) fields.age_group = t.group;
  if (!title || title.length > 120) fields.title = t.title;
  if (room.length > 60) fields.room = t.room;
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 100) fields.capacity = t.seats;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) fields.start = t.start;
  if (!/^\d{2}:\d{2}$/.test(time)) fields.time = t.time;
  if (!Number.isInteger(minutes) || minutes < 15 || minutes > 180) fields.minutes = t.minutes;
  if (!days.length || days.some((d) => !Number.isInteger(d) || d < 0 || d > 6)) fields.days = t.days;
  if (Object.keys(fields).length) return { fields, values };

  const { supabase } = await requireAdmin();
  const { error } = await supabase.rpc("admin_create_class", {
    p_level: level,
    p_age_group: ageGroup,
    p_title: title,
    p_room: room,
    p_capacity: capacity,
    p_start: start,
    p_days: days,
    p_time: time,
    p_minutes: minutes,
  });
  if (error) {
    return { values, error: error.message.includes("past") ? t.past : t.createFail };
  }
  revalidateAll("/admin", "layout");
  redirect("/admin/classes");
}

const ROLES = ["parent", "teacher", "admin"];

/** Change a user's role (not your own). Demoting a teacher frees their classes. */
export async function setRole(formData: FormData) {
  const userId = String(formData.get("user_id") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!UUID.test(userId) || !ROLES.includes(role)) throw new Error("Invalid input");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.rpc("admin_set_role", { p_user: userId, p_role: role });
  if (error) throw new Error(error.message);
  revalidateAll("/admin", "layout");
}

/** Assign (or clear, with an empty value) the teacher of a class. */
export async function assignTeacher(formData: FormData) {
  const classId = String(formData.get("class_id") ?? "");
  const teacher = String(formData.get("teacher_id") ?? "");
  if (!UUID.test(classId) || (teacher && !UUID.test(teacher))) throw new Error("Invalid input");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.rpc("admin_assign_teacher", { p_class: classId, p_teacher: teacher || null });
  if (error) throw new Error(error.message);
  revalidateAll("/admin/classes");
}

export type SlotState = { ok?: string; error?: string } | null;

/** Opens a trial slot. Bangkok local date + time from the form. */
export async function createTrialSlot(_: SlotState, formData: FormData): Promise<SlotState> {
  const t = T[await actionLocale()];
  const date = String(formData.get("date") ?? "");
  const time = String(formData.get("time") ?? "");
  const minutes = Number(formData.get("minutes"));
  const capacity = Number(formData.get("capacity"));
  const format = String(formData.get("format") ?? "");
  const group = String(formData.get("age_group") ?? "");
  const note = String(formData.get("note") ?? "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return { error: t.dateTime };
  if (!Number.isInteger(minutes) || minutes < 15 || minutes > 180) return { error: t.minutes };
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 100) return { error: t.seats };
  if (!["onsite", "online"].includes(format)) return { error: t.format };
  if (group && !AGE_GROUPS.includes(group)) return { error: t.badGroup };
  if (note.length > 200) return { error: t.note };
  const startsAt = new Date(`${date}T${time}:00+07:00`);
  if (Number.isNaN(startsAt.getTime()) || startsAt.getTime() < Date.now()) return { error: t.future };

  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("trial_slots").insert({
    starts_at: startsAt.toISOString(),
    minutes,
    capacity,
    format,
    age_group: group || null,
    note: note || null,
  });
  if (error) return { error: t.openFail };
  revalidateAll("/admin/trials");
  return { ok: t.opened };
}

export async function deleteTrialSlot(formData: FormData) {
  const id = String(formData.get("slot_id") ?? "");
  if (!UUID.test(id)) throw new Error("Invalid slot");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("trial_slots").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll("/admin/trials");
}

export async function setTrialStatus(formData: FormData) {
  const id = String(formData.get("booking_id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!UUID.test(id) || !["new", "confirmed", "attended", "cancelled"].includes(status)) throw new Error("Invalid input");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("trial_bookings").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidateAll("/admin", "layout");
}
