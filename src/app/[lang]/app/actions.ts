"use server";

import { revalidateAll } from "@/lib/revalidate";
import { redirect } from "next/navigation";
import { bkkParts } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { requireUser } from "@/lib/supabase/server";

const T = dict({
  th: {
    leave: "แจ้งลาไม่สำเร็จ ต้องแจ้งก่อนเรียนอย่างน้อย 24 ชั่วโมง",
    noSlip: "แนบรูปสลิปก่อนแจ้งชำระเงิน", type: "ใช้ไฟล์ JPG, PNG หรือ WEBP", big: "ไฟล์ใหญ่เกิน 5 MB",
    upload: "อัปโหลดสลิปไม่สำเร็จ ลองใหม่อีกครั้ง", save: "บันทึกการชำระไม่สำเร็จ ลองใหม่อีกครั้ง",
    nickname: "กรอกชื่อเล่น ไม่เกิน 40 ตัวอักษร", age: "ใส่อายุเป็นตัวเลข 4–110 ปี", add: "เพิ่มผู้เรียนไม่สำเร็จ ลองใหม่อีกครั้ง",
  },
  en: {
    leave: "Couldn't request leave. You must notify us at least 24 hours before class",
    noSlip: "Attach a slip image before submitting payment", type: "Use a JPG, PNG or WEBP file", big: "File is larger than 5 MB",
    upload: "Couldn't upload the slip. Please try again", save: "Couldn't save the payment. Please try again",
    nickname: "Enter a nickname, up to 40 characters", age: "Enter an age between 4 and 110", add: "Couldn't add the learner. Please try again",
  },
  zh: {
    leave: "请假失败，须在上课前至少 24 小时申请",
    noSlip: "提交付款前请附上转账凭证图片", type: "请使用 JPG、PNG 或 WEBP 文件", big: "文件超过 5 MB",
    upload: "凭证上传失败，请重试", save: "付款记录保存失败，请重试",
    nickname: "请填写昵称，不超过 40 个字符", age: "请输入 4–110 之间的年龄数字", add: "添加学员失败，请重试",
  },
});

const UUID = /^[0-9a-f-]{36}$/i;
const id = (fd: FormData, k: string) => {
  const v = String(fd.get(k) ?? "");
  if (!UUID.test(v)) throw new Error(`Invalid ${k}`);
  return v;
};

export async function setDailyLimit(formData: FormData) {
  const childId = id(formData, "child_id");
  const minutes = Number(formData.get("minutes"));
  if (!Number.isInteger(minutes) || minutes < 10 || minutes > 30) throw new Error("Invalid limit");
  const { supabase } = await requireUser();
  const { error } = await supabase.from("children").update({ daily_limit_min: minutes }).eq("id", childId);
  if (error) throw new Error(error.message);
  revalidateAll("/app");
}

export async function enroll(formData: FormData) {
  const { supabase } = await requireUser();
  const { error } = await supabase.rpc("enroll_child", {
    p_child: id(formData, "child_id"),
    p_class: id(formData, "class_id"),
    p_bundle: formData.get("bundle") === "1",
  });
  if (error) throw new Error(error.message);
  revalidateAll("/app", "layout");
  redirect("/app/billing");
}

export async function requestLeave(formData: FormData) {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("leave_requests")
    .insert({ session_id: id(formData, "session_id"), child_id: id(formData, "child_id") });
  if (error) throw new Error(T[await actionLocale()].leave);
  revalidateAll("/app", "layout");
}

export async function cancelLeave(formData: FormData) {
  const { supabase } = await requireUser();
  const { error } = await supabase
    .from("leave_requests")
    .delete()
    .eq("session_id", id(formData, "session_id"))
    .eq("child_id", id(formData, "child_id"));
  if (error) throw new Error(error.message);
  revalidateAll("/app", "layout");
}

export type SlipState = { error?: string; ok?: boolean } | null;
const SLIP_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function submitSlip(_: SlipState, formData: FormData): Promise<SlipState> {
  const t = T[await actionLocale()];
  const paymentId = id(formData, "payment_id");
  const file = formData.get("slip");
  if (!(file instanceof File) || file.size === 0) return { error: t.noSlip };
  const ext = SLIP_TYPES[file.type];
  if (!ext) return { error: t.type };
  if (file.size > 5 * 1024 * 1024) return { error: t.big };

  const { supabase, user } = await requireUser();
  const path = `${user.id}/${paymentId}-${Date.now()}.${ext}`;
  const up = await supabase.storage.from("slips").upload(path, file, { contentType: file.type });
  if (up.error) return { error: t.upload };

  const { error } = await supabase
    .from("payments")
    .update({ slip_path: path, status: "submitted" })
    .eq("id", paymentId);
  if (error) return { error: t.save };
  revalidateAll("/app/billing");
  return { ok: true };
}

export type LearnerState = { error?: string; fields?: Record<string, string>; values?: { nickname: string; age: string } } | null;

/** Adds a learner (the account holder or a family member, any age 4+) under this account. */
export async function addLearner(_: LearnerState, formData: FormData): Promise<LearnerState> {
  const t = T[await actionLocale()];
  const nickname = String(formData.get("nickname") ?? "").trim();
  const age = Number(formData.get("age"));
  const birthYear = new Date().getFullYear() - age;
  const fields: Record<string, string> = {};
  if (!nickname || nickname.length > 40) fields.nickname = t.nickname;
  if (!Number.isInteger(age) || age < 4 || age > 110) fields.age = t.age;
  const values = { nickname, age: String(formData.get("age") ?? "") };
  if (Object.keys(fields).length) return { fields, values };

  const { supabase, user } = await requireUser();
  const { data, error } = await supabase
    .from("children")
    .insert({ parent_id: user.id, nickname, birth_year: birthYear })
    .select("id")
    .single();
  if (error) {
    console.error("addLearner failed", { user: user.id, code: error.code, message: error.message, details: error.details });
    return { error: t.add, values };
  }
  revalidateAll("/app", "layout");
  redirect(`/app?child=${data.id}`);
}

export type DeleteState = { error?: string } | null;
// Must match the word shown in app/account/DeleteAccount.tsx (a "use server" file can't export it).
const CONFIRM_WORD = { th: "ลบ", en: "DELETE", zh: "删除" } as const;
const DEL = {
  th: { word: `พิมพ์คำว่า "${CONFIRM_WORD.th}" เพื่อยืนยัน`, staff: "บัญชีครูหรือแอดมินต้องให้แอดมินเป็นผู้ลบ", fail: "ลบบัญชีไม่สำเร็จ ลองใหม่อีกครั้ง" },
  en: { word: `Type "${CONFIRM_WORD.en}" to confirm`, staff: "Staff accounts are removed by an admin", fail: "Couldn't delete the account. Please try again" },
  zh: { word: `请输入"${CONFIRM_WORD.zh}"以确认`, staff: "教师或管理员账户需由管理员删除", fail: "删除账户失败，请重试" },
};

/** PDPA erasure. Order matters: slip files (Storage API only), then the account, then sign out. */
export async function deleteAccount(_: DeleteState, formData: FormData): Promise<DeleteState> {
  const l = await actionLocale();
  const t = DEL[l];
  if (String(formData.get("confirm") ?? "").trim() !== CONFIRM_WORD[l]) return { error: t.word };

  const { supabase, user } = await requireUser();
  const { data: files } = await supabase.storage.from("slips").list(user.id);
  // Storage policy silently keeps slips that are payment evidence.
  if (files?.length) await supabase.storage.from("slips").remove(files.map((f) => `${user.id}/${f.name}`));

  const { error } = await supabase.rpc("delete_my_account");
  if (error) {
    console.error("deleteAccount failed", { user: user.id, message: error.message });
    return { error: error.message.includes("Staff accounts") ? t.staff : t.fail };
  }
  await supabase.auth.signOut();
  redirect("/");
}

/** Tick or untick today's off-screen mission (Bangkok day). RLS checks ownership and the day. */
export async function toggleMission(formData: FormData) {
  const childId = String(formData.get("child_id") ?? "");
  const code = String(formData.get("code") ?? "");
  if (!UUID.test(childId) || !/^[a-z_]{1,40}$/.test(code)) throw new Error("Invalid input");
  const day = bkkParts(new Date()).key;
  const { supabase } = await requireUser();
  const { error } =
    formData.get("done") === "1"
      ? await supabase.from("mission_checks").delete().eq("child_id", childId).eq("day", day).eq("code", code)
      : await supabase.from("mission_checks").upsert({ child_id: childId, day, code }, { onConflict: "child_id,day,code", ignoreDuplicates: true });
  if (error) throw new Error(error.message);
  revalidateAll("/app/missions");
}
