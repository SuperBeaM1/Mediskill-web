"use server";

import { revalidateAll } from "@/lib/revalidate";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { requireTeacher } from "@/lib/supabase/server";

const UUID = /^[0-9a-f-]{36}$/i;

export type AttendanceState = { ok?: string; error?: string } | null;

/** Saves the whole roster of one session. RLS only allows the class's own teacher. */
const T = dict({
  th: {
    bad: "ข้อมูลคาบไม่ถูกต้อง",
    pick: "เลือก มา หรือ ขาด อย่างน้อย 1 คน",
    fail: "บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง",
    ok: (n: number) => `บันทึก ${n} คนแล้ว`,
    okSq: (n: number, s: number) => `บันทึก ${n} คนแล้ว · คะแนนกิจกรรมกลุ่ม ${s} คน`,
    sqFail: (n: number) => `บันทึกการเช็กชื่อ ${n} คนแล้ว แต่บันทึกคะแนนกิจกรรมกลุ่มไม่สำเร็จ ลองกดบันทึกอีกครั้ง`,
  },
  en: {
    bad: "Invalid session data",
    pick: "Mark at least 1 learner present or absent",
    fail: "Couldn't save. Please try again",
    ok: (n: number) => `Saved ${n} learner(s)`,
    okSq: (n: number, s: number) => `Saved ${n} learner(s) · group activity score for ${s}`,
    sqFail: (n: number) => `Saved roll call for ${n} learner(s), but the group activity scores didn't save. Please save again`,
  },
  zh: {
    bad: "课时数据无效",
    pick: "请至少为 1 人选择出席或缺席",
    fail: "保存失败，请重试",
    ok: (n: number) => `已保存 ${n} 人`,
    okSq: (n: number, s: number) => `已保存 ${n} 人 · 团体活动评分 ${s} 人`,
    sqFail: (n: number) => `已保存 ${n} 人的点名，但团体活动评分保存失败，请再保存一次`,
  },
});

/** 0–100 whole number, or null for an empty/invalid field. */
function score(raw: FormDataEntryValue | null) {
  const s = String(raw ?? "");
  if (s === "") return null;
  const n = Math.round(Number(s));
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

export async function saveAttendance(_: AttendanceState, formData: FormData): Promise<AttendanceState> {
  const t = T[await actionLocale()];
  const sessionId = String(formData.get("session_id") ?? "");
  if (!UUID.test(sessionId)) return { error: t.bad };
  const groupActivity = formData.get("group_activity") === "on";
  // The page sends had_sq=1 when this session already has SQ scores, so turning group activity off can clear them.
  const hadSq = formData.get("had_sq") === "1";

  const marked = formData
    .getAll("child")
    .map(String)
    .filter((id) => UUID.test(id))
    .flatMap((id) => {
      const status = String(formData.get(`status_${id}`) ?? "");
      if (!["present", "absent"].includes(status)) return [];
      return [{ id, present: status === "present" }];
    });
  if (!marked.length) return { error: t.pick };

  const rows = marked.map(({ id, present }) => {
    const focus = present ? score(formData.get(`focus_${id}`)) : null;
    const note = String(formData.get(`note_${id}`) ?? "").trim().slice(0, 500);
    return {
      session_id: sessionId,
      child_id: id,
      present,
      focus_score: focus,
      behavior_note: note || null,
    };
  });

  const { supabase, user } = await requireTeacher();
  const { error } = await supabase.from("attendance").upsert(rows, { onConflict: "session_id,child_id" });
  if (error) return { error: t.fail };
  revalidateAll(`/teacher/sessions/${sessionId}`);

  // SQ (group activity), one score per learner per session, only for learners who were present.
  // Learners marked absent, or every learner when the session had no group activity, lose any old score.
  const sqRows = groupActivity
    ? marked.flatMap(({ id, present }) => {
        const sq = present ? score(formData.get(`sq_${id}`)) : null;
        if (sq == null) return [];
        const note = String(formData.get(`sq_note_${id}`) ?? "").trim().slice(0, 500);
        return [{ session_id: sessionId, child_id: id, teacher_id: user.id, score: sq, note: note || null }];
      })
    : [];
  if (!groupActivity && !hadSq) return { ok: t.ok(rows.length) };
  const scored = new Set(sqRows.map((r) => r.child_id));
  const unscored = marked.map((m) => m.id).filter((id) => !scored.has(id));

  const [up, del] = await Promise.all([
    sqRows.length
      ? supabase.from("sq_group_scores").upsert(sqRows, { onConflict: "session_id,child_id" })
      : Promise.resolve({ error: null }),
    unscored.length
      ? supabase.from("sq_group_scores").delete().eq("session_id", sessionId).in("child_id", unscored)
      : Promise.resolve({ error: null }),
  ]);
  if (up.error || del.error) return { error: t.sqFail(rows.length) };

  return { ok: sqRows.length ? t.okSq(rows.length, sqRows.length) : t.ok(rows.length) };
}
