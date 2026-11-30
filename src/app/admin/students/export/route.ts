import { AGE_GROUP_LABEL, ageOf } from "@/lib/format";
import { requireAdmin } from "@/lib/supabase/server";
import { loadParents, readFilters } from "../data";

const ENR: Record<string, string> = { active: "กำลังเรียน", pending: "รอชำระ", completed: "เรียนจบ", cancelled: "ยกเลิก" };

// Leading =,+,-,@ would make a spreadsheet run the cell as a formula.
const cell = (v: string | number) => {
  const s = String(v).replace(/^([=+\-@])/, "'$1");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: Request) {
  const { supabase } = await requireAdmin();
  const sp = Object.fromEntries(new URL(req.url).searchParams);
  const parents = await loadParents(supabase, readFilters(sp, Object.keys(AGE_GROUP_LABEL)), 2000);

  const head = ["ผู้ปกครอง", "เบอร์โทร", "วันที่สมัคร", "ยินยอม PDPA", "ชื่อเล่นผู้เรียน", "อายุ", "ช่วงวัย", "คลาส", "สถานะ"];
  const lines = [head];
  for (const p of parents) {
    const base = [p.full_name, p.phone ?? "", p.created_at.slice(0, 10), p.pdpa_consent_at ? "ใช่" : "ไม่"];
    if (p.children.length === 0) lines.push([...base, "", "", "", "", ""]);
    for (const c of p.children) {
      const enr = c.enrollments.length ? c.enrollments : [{ status: "", class: null }];
      for (const e of enr) {
        lines.push([...base, c.nickname, String(ageOf(c.birth_year)), AGE_GROUP_LABEL[c.age_group], e.class?.title ?? "", ENR[e.status] ?? "ยังไม่ลงทะเบียน"]);
      }
    }
  }

  const csv = "﻿" + lines.map((l) => l.map(cell).join(",")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="students-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
