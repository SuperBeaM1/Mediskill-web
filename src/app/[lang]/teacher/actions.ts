"use server";

import { revalidateAll } from "@/lib/revalidate";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { requireTeacher } from "@/lib/supabase/server";

const UUID = /^[0-9a-f-]{36}$/i;

export type AttendanceState = { ok?: string; error?: string } | null;

/** Saves the whole roster of one session. RLS only allows the class's own teacher. */
const T = dict({
  th: { bad: "ข้อมูลคาบไม่ถูกต้อง", pick: "เลือก มา หรือ ขาด อย่างน้อย 1 คน", fail: "บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง", ok: (n: number) => `บันทึก ${n} คนแล้ว` },
  en: { bad: "Invalid session data", pick: "Mark at least 1 learner present or absent", fail: "Couldn't save. Please try again", ok: (n: number) => `Saved ${n} learner(s)` },
  zh: { bad: "课时数据无效", pick: "请至少为 1 人选择出席或缺席", fail: "保存失败，请重试", ok: (n: number) => `已保存 ${n} 人` },
});

export async function saveAttendance(_: AttendanceState, formData: FormData): Promise<AttendanceState> {
  const t = T[await actionLocale()];
  const sessionId = String(formData.get("session_id") ?? "");
  if (!UUID.test(sessionId)) return { error: t.bad };

  const rows = formData
    .getAll("child")
    .map(String)
    .filter((id) => UUID.test(id))
    .flatMap((id) => {
      const status = String(formData.get(`status_${id}`) ?? "");
      if (!["present", "absent"].includes(status)) return [];
      const focusRaw = String(formData.get(`focus_${id}`) ?? "");
      const focus = status === "present" && focusRaw !== "" ? Math.round(Number(focusRaw)) : null;
      const note = String(formData.get(`note_${id}`) ?? "").trim().slice(0, 500);
      return [{
        session_id: sessionId,
        child_id: id,
        present: status === "present",
        focus_score: focus != null && focus >= 0 && focus <= 100 ? focus : null,
        behavior_note: note || null,
      }];
    });
  if (!rows.length) return { error: t.pick };

  const { supabase } = await requireTeacher();
  const { error } = await supabase.from("attendance").upsert(rows, { onConflict: "session_id,child_id" });
  if (error) return { error: t.fail };
  revalidateAll(`/teacher/sessions/${sessionId}`);
  return { ok: t.ok(rows.length) };
}
