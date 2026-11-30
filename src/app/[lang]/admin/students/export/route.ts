import { AGE_GROUP_LABEL, AGE_GROUPS, ageOf } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { requireAdmin } from "@/lib/supabase/server";
import { ENR_LABEL, loadParents, readFilters } from "../data";

const T = dict({
  th: { head: ["ผู้ปกครอง", "เบอร์โทร", "วันที่สมัคร", "ยินยอม PDPA", "ชื่อเล่นผู้เรียน", "อายุ", "ช่วงวัย", "คลาส", "สถานะ"], yes: "ใช่", no: "ไม่", none: "ยังไม่ลงทะเบียน" },
  en: { head: ["Parent", "Phone", "Joined", "PDPA consent", "Learner nickname", "Age", "Age group", "Class", "Status"], yes: "Yes", no: "No", none: "Not enrolled" },
  zh: { head: ["家长", "电话", "注册日期", "同意 PDPA", "学员昵称", "年龄", "年龄组", "班级", "状态"], yes: "是", no: "否", none: "未报名" },
});

// Leading =,+,-,@ would make a spreadsheet run the cell as a formula.
const cell = (v: string | number) => {
  const s = String(v).replace(/^([=+\-@])/, "'$1");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: Request) {
  const l = await actionLocale();
  const t = T[l];
  const { supabase } = await requireAdmin();
  const sp = Object.fromEntries(new URL(req.url).searchParams);
  const parents = await loadParents(supabase, readFilters(sp, AGE_GROUPS), 2000);

  const lines = [t.head];
  for (const p of parents) {
    const base = [p.full_name, p.phone ?? "", p.created_at.slice(0, 10), p.pdpa_consent_at ? t.yes : t.no];
    if (p.children.length === 0) lines.push([...base, "", "", "", "", ""]);
    for (const c of p.children) {
      const enr = c.enrollments.length ? c.enrollments : [{ status: "", class: null }];
      for (const e of enr) {
        lines.push([...base, c.nickname, String(ageOf(c.birth_year)), AGE_GROUP_LABEL[l][c.age_group], e.class?.title ?? "", ENR_LABEL[l][e.status] ?? t.none]);
      }
    }
  }

  const csv = "﻿" + lines.map((row) => row.map(cell).join(",")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="students-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
