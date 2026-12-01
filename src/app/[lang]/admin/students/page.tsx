import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, YEARS } from "@/components/ChildSwitcher";
import { AGE_GROUP_LABEL, AGE_GROUPS, ageOf, fmtLongDate } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { ENR_LABEL, filterQuery, loadParents, readFilters, STATUS_FILTER, STATUS_KEYS } from "./data";

const PILL: Record<string, string> = { active: "pill-ok", pending: "pill-wait", completed: "pill-ok", cancelled: "pill-miss" };

const T = dict({
  th: {
    title: "นักเรียน",
    sub: (p: number, k: number) => `ผู้ปกครอง ${p} บัญชี · เด็ก ${k} คน`,
    csv: "ส่งออก CSV", search: "ค้นหา", searchPh: "ชื่อผู้ปกครองหรือเบอร์โทร",
    age: "ช่วงวัย", allAges: "ทุกช่วงวัย", status: "สถานะ", allStatus: "ทุกสถานะ", filter: "กรอง", clear: "ล้าง",
    noMatch: "ไม่พบผู้เรียนตามเงื่อนไขนี้", noParents: "ยังไม่มีผู้ปกครองสมัคร",
    noPhone: "ไม่มีเบอร์โทร", joined: (d: string) => `สมัคร ${d}`, pdpa: "ยินยอม PDPA", noPdpa: "ยังไม่ยินยอม PDPA",
    noKids: "ยังไม่ได้เพิ่มโปรไฟล์ลูก", kid: (n: string) => `น้อง${n}`, noEnroll: "ยังไม่ลงทะเบียนเรียน",
  },
  en: {
    title: "Learners",
    sub: (p: number, k: number) => `${p} parent accounts · ${k} learners`,
    csv: "Export CSV", search: "Search", searchPh: "Parent name or phone number",
    age: "Age group", allAges: "All age groups", status: "Status", allStatus: "All statuses", filter: "Filter", clear: "Clear",
    noMatch: "No learners match these filters", noParents: "No parents have signed up yet",
    noPhone: "No phone number", joined: (d: string) => `Joined ${d}`, pdpa: "PDPA consent given", noPdpa: "No PDPA consent",
    noKids: "No learner profiles added yet", kid: (n: string) => n, noEnroll: "Not enrolled",
  },
  zh: {
    title: "学员",
    sub: (p: number, k: number) => `家长 ${p} 个账户 · 学员 ${k} 人`,
    csv: "导出 CSV", search: "搜索", searchPh: "家长姓名或电话号码",
    age: "年龄组", allAges: "全部年龄组", status: "状态", allStatus: "全部状态", filter: "筛选", clear: "清除",
    noMatch: "没有符合条件的学员", noParents: "还没有家长注册",
    noPhone: "无电话号码", joined: (d: string) => `注册于 ${d}`, pdpa: "已同意 PDPA", noPdpa: "未同意 PDPA",
    noKids: "尚未添加学员档案", kid: (n: string) => n, noEnroll: "未报名",
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function StudentsPage({ searchParams }: PageProps<"/[lang]/admin/students">) {
  const l = await getLocale();
  const t = T[l];
  const sp = await searchParams;
  const f = readFilters(sp, AGE_GROUPS);
  const { q } = f;
  const filtered = !!(f.q || f.age || f.status);
  const { supabase } = await requireAdmin();
  const parents = await loadParents(supabase, f, 200);

  return (
    <>
      <PageHead title={t.title} sub={t.sub(parents.length, parents.reduce((a, p) => a + p.children.length, 0))}>
        <a href={`/admin/students/export${filterQuery(f)}`} className="btn-ghost" download>{t.csv}</a>
      </PageHead>

      <form className="panel grid gap-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-end" role="search">
        <div className="field">
          <label htmlFor="q">{t.search}</label>
          <input id="q" name="q" defaultValue={q} placeholder={t.searchPh} className="input" />
        </div>
        <div className="field">
          <label htmlFor="age">{t.age}</label>
          <select id="age" name="age" defaultValue={f.age} className="input">
            <option value="">{t.allAges}</option>
            {AGE_GROUPS.map((k) => <option key={k} value={k}>{AGE_GROUP_LABEL[l][k]}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="status">{t.status}</label>
          <select id="status" name="status" defaultValue={f.status} className="input">
            <option value="">{t.allStatus}</option>
            {STATUS_KEYS.map((k) => <option key={k} value={k}>{STATUS_FILTER[l][k]}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary">{t.filter}</button>
          {filtered && <Link href="/admin/students" className="btn-ghost">{t.clear}</Link>}
        </div>
      </form>

      {parents.length === 0 && <p className="panel hint">{filtered ? t.noMatch : t.noParents}</p>}

      <div className="grid gap-4 xl:grid-cols-2">
        {parents.map((p) => (
          <article key={p.id} className="panel">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <b className="block font-display text-lg">{p.full_name}</b>
                <span className="hint">
                  {p.phone ? <a href={`tel:${p.phone}`} className="text-brand">{p.phone}</a> : t.noPhone} · {t.joined(fmtLongDate(p.created_at, l))}
                </span>
              </div>
              <span className={p.pdpa_consent_at ? "pill-ok" : "pill-miss"}>{p.pdpa_consent_at ? t.pdpa : t.noPdpa}</span>
            </div>
            {p.children.length === 0 ? (
              <p className="hint">{t.noKids}</p>
            ) : (
              <ul className="grid gap-2">
                {p.children.map((c) => (
                  <li key={c.id} className="rounded-[10px] border border-line px-3.5 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <b className="font-medium">{t.kid(c.nickname)}</b>
                      <span className="hint">{YEARS[l](ageOf(c.birth_year))} · {AGE_GROUP_LABEL[l][c.age_group]}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {c.enrollments.length === 0 && <span className="hint">{t.noEnroll}</span>}
                      {c.enrollments.map((e, i) => (
                        <span key={i} className={PILL[e.status] ?? "pill-wait"}>{e.class?.title ?? "–"} · {ENR_LABEL[l][e.status] ?? e.status}</span>
                      ))}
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
