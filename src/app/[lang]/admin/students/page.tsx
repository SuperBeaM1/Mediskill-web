import type { Metadata } from "next";
import { PageHead } from "@/components/ChildSwitcher";
import Link from "next/link";
import { AGE_GROUP_LABEL, ageOf, fmtLongDate } from "@/lib/format";
import { requireAdmin } from "@/lib/supabase/server";
import { filterQuery, loadParents, readFilters, STATUS_FILTER } from "./data";

export const metadata: Metadata = { title: "นักเรียน" };

const ENR: Record<string, [string, string]> = {
  active: ["pill-ok", "กำลังเรียน"],
  pending: ["pill-wait", "รอชำระ"],
  completed: ["pill-ok", "เรียนจบ"],
  cancelled: ["pill-miss", "ยกเลิก"],
};

export default async function StudentsPage({ searchParams }: PageProps<"/admin/students">) {
  const sp = await searchParams;
  const f = readFilters(sp, Object.keys(AGE_GROUP_LABEL));
  const { q } = f;
  const filtered = !!(f.q || f.age || f.status);
  const { supabase } = await requireAdmin();
  const parents = await loadParents(supabase, f, 200);

  return (
    <>
      <PageHead title="นักเรียน" sub={`ผู้ปกครอง ${parents.length} บัญชี · เด็ก ${parents.reduce((a, p) => a + p.children.length, 0)} คน`}>
        <a href={`/admin/students/export${filterQuery(f)}`} className="btn-ghost" download>ส่งออก CSV</a>
      </PageHead>

      <form className="panel grid gap-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-end" role="search">
        <div className="field">
          <label htmlFor="q">ค้นหา</label>
          <input id="q" name="q" defaultValue={q} placeholder="ชื่อผู้ปกครองหรือเบอร์โทร" className="input" />
        </div>
        <div className="field">
          <label htmlFor="age">ช่วงวัย</label>
          <select id="age" name="age" defaultValue={f.age} className="input">
            <option value="">ทุกช่วงวัย</option>
            {Object.entries(AGE_GROUP_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="status">สถานะ</label>
          <select id="status" name="status" defaultValue={f.status} className="input">
            <option value="">ทุกสถานะ</option>
            {Object.entries(STATUS_FILTER).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary">กรอง</button>
          {filtered && <Link href="/admin/students" className="btn-ghost">ล้าง</Link>}
        </div>
      </form>

      {parents.length === 0 && <p className="panel hint">{filtered ? "ไม่พบผู้เรียนตามเงื่อนไขนี้" : "ยังไม่มีผู้ปกครองสมัคร"}</p>}

      <div className="grid gap-4 xl:grid-cols-2">
        {parents.map((p) => (
          <article key={p.id} className="panel">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <b className="block font-display text-lg">{p.full_name}</b>
                <span className="hint">
                  {p.phone ? <a href={`tel:${p.phone}`} className="text-brand">{p.phone}</a> : "ไม่มีเบอร์โทร"} · สมัคร {fmtLongDate(p.created_at)}
                </span>
              </div>
              <span className={p.pdpa_consent_at ? "pill-ok" : "pill-miss"}>{p.pdpa_consent_at ? "ยินยอม PDPA" : "ยังไม่ยินยอม PDPA"}</span>
            </div>
            {p.children.length === 0 ? (
              <p className="hint">ยังไม่ได้เพิ่มโปรไฟล์ลูก</p>
            ) : (
              <ul className="grid gap-2">
                {p.children.map((c) => (
                  <li key={c.id} className="rounded-[10px] border border-line px-3.5 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <b className="font-medium">น้อง{c.nickname}</b>
                      <span className="hint">{ageOf(c.birth_year)} ปี · {AGE_GROUP_LABEL[c.age_group]}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {c.enrollments.length === 0 && <span className="hint">ยังไม่ลงทะเบียนเรียน</span>}
                      {c.enrollments.map((e, i) => {
                        const [cls, label] = ENR[e.status] ?? ["pill-wait", e.status];
                        return <span key={i} className={cls}>{e.class?.title ?? "–"} · {label}</span>;
                      })}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
