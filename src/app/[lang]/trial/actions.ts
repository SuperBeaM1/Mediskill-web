"use server";

import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { createClient } from "@/lib/supabase/server";

export type TrialValues = { slot: string; full_name: string; phone: string; nickname: string; age: string; note: string };
export type TrialState = { done?: string; error?: string; fields?: Record<string, string>; values?: TrialValues } | null;

const UUID = /^[0-9a-f-]{36}$/i;

const T = dict({
  th: {
    slot: "เลือกรอบที่ต้องการ", name: "กรอกชื่อผู้ติดต่อ", phone: "เบอร์โทร 10 หลัก ขึ้นต้นด้วย 0", nickname: "กรอกชื่อเล่นผู้เรียน",
    age: "อายุ 4–110 ปี", note: "ไม่เกิน 500 ตัวอักษร", consent: "ต้องยินยอมก่อน เพื่อให้ทีมงานโทรยืนยันได้",
    full: "รอบนี้เต็มแล้ว เลือกรอบอื่นได้เลย", wrongAge: "รอบนี้สำหรับกลุ่มวัยอื่น เลือกรอบที่ตรงกับอายุผู้เรียน",
    tooMany: "เบอร์นี้จองไว้หลายรอบแล้ว รอทีมงานโทรยืนยันก่อน", closed: "รอบนี้ปิดรับแล้ว เลือกรอบอื่นได้เลย", failed: "จองไม่สำเร็จ ลองใหม่อีกครั้ง",
    done: (n: string, p: string) => `จองรอบทดลองให้ ${n} แล้ว ทีมงานจะโทรยืนยันที่เบอร์ ${p} ภายใน 1 วันทำการ`,
  },
  en: {
    slot: "Choose a session", name: "Enter a contact name", phone: "10-digit phone number starting with 0", nickname: "Enter the learner's nickname",
    age: "Age 4–110", note: "500 characters max", consent: "Please agree first so our team can call to confirm",
    full: "This session is full. Please choose another", wrongAge: "This session is for a different age group. Choose one that matches the learner's age",
    tooMany: "This number already has several bookings. Please wait for our call", closed: "This session is closed. Please choose another", failed: "Booking failed. Please try again",
    done: (n: string, p: string) => `Trial booked for ${n}. Our team will call ${p} to confirm within 1 business day.`,
  },
  zh: {
    slot: "请选择时段", name: "请填写联系人姓名", phone: "以 0 开头的 10 位电话号码", nickname: "请填写学员昵称",
    age: "年龄 4–110 岁", note: "不超过 500 字", consent: "请先同意，以便工作人员致电确认",
    full: "该时段已满，请选择其他时段", wrongAge: "该时段面向其他年龄组，请选择与学员年龄相符的时段",
    tooMany: "该号码已预约多个时段，请等待工作人员致电确认", closed: "该时段已停止预约，请选择其他时段", failed: "预约失败，请重试",
    done: (n: string, p: string) => `已为 ${n} 预约体验课，工作人员将在 1 个工作日内致电 ${p} 确认。`,
  },
});

export async function bookTrial(_: TrialState, formData: FormData): Promise<TrialState> {
  const t = T[await actionLocale()];
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values: TrialValues = { slot: get("slot"), full_name: get("full_name"), phone: get("phone").replace(/\D/g, ""), nickname: get("nickname"), age: get("age"), note: get("note") };
  const age = Number(values.age);

  const fields: Record<string, string> = {};
  if (!UUID.test(values.slot)) fields.slot = t.slot;
  if (!values.full_name || values.full_name.length > 120) fields.full_name = t.name;
  if (!/^0[0-9]{9}$/.test(values.phone)) fields.phone = t.phone;
  if (!values.nickname || values.nickname.length > 40) fields.nickname = t.nickname;
  if (!Number.isInteger(age) || age < 4 || age > 110) fields.age = t.age;
  if (values.note.length > 500) fields.note = t.note;
  if (formData.get("consent") !== "on") fields.consent = t.consent;
  if (Object.keys(fields).length) return { fields, values };

  const supabase = await createClient();
  const { error } = await supabase.rpc("book_trial", {
    p_slot: values.slot,
    p_full_name: values.full_name,
    p_phone: values.phone,
    p_nickname: values.nickname,
    p_age: age,
    p_note: values.note || null,
  });
  if (error) {
    const m = error.message;
    return {
      values,
      error: m.includes("full") ? t.full : m.includes("age") ? t.wrongAge : m.includes("Too many") ? t.tooMany : m.includes("closed") ? t.closed : t.failed,
    };
  }
  return { done: t.done(values.nickname, values.phone) };
}
