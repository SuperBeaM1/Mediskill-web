import type { Metadata } from "next";
import { PageHead } from "@/components/ChildSwitcher";
import { fmtLongDate } from "@/lib/format";
import { dict, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { setRole } from "../actions";

const PILL: Record<string, string> = { parent: "pill-wait", teacher: "pill-ok", admin: "pill-ok" };

const T = dict({
  th: {
    title: "ทีมงาน",
    sub: "ให้คนที่สมัครแล้วเป็นครูหรือแอดมิน ครูเข้าหน้าของตัวเองที่ /teacher",
    search: "ค้นหาชื่อ", find: "ค้นหา",
    roles: { parent: "ผู้ใช้ทั่วไป", teacher: "ครู", admin: "แอดมิน" } as Record<string, string>,
    staff: (n: number) => `ครูและแอดมิน (${n})`, users: (n: number) => `ผู้ใช้ทั่วไป (${n})`,
    noStaff: "ยังไม่มีครู เลือกจากรายชื่อด้านล่างแล้วเปลี่ยนบทบาทเป็นครู", notFound: (q: string) => `ไม่พบ “${q}”`, noUsers: "ยังไม่มีผู้ใช้",
    you: "(คุณ)", noPhone: "ไม่มีเบอร์โทร", joined: (d: string) => `สมัคร ${d}`, teaches: (c: string) => `สอน ${c}`,
    self: "เปลี่ยนบทบาทตัวเองไม่ได้", roleOf: (n: string) => `บทบาทของ ${n}`, save: "บันทึก",
  },
  en: {
    title: "Staff",
    sub: "Make registered users teachers or admins. Teachers use their own page at /teacher",
    search: "Search by name", find: "Search",
    roles: { parent: "Regular user", teacher: "Teacher", admin: "Admin" },
    staff: (n: number) => `Teachers and admins (${n})`, users: (n: number) => `Regular users (${n})`,
    noStaff: "No teachers yet. Pick someone from the list below and change their role to teacher", notFound: (q: string) => `No match for “${q}”`, noUsers: "No users yet",
    you: "(you)", noPhone: "No phone number", joined: (d: string) => `Joined ${d}`, teaches: (c: string) => `Teaches ${c}`,
    self: "You can't change your own role", roleOf: (n: string) => `Role of ${n}`, save: "Save",
  },
  zh: {
    title: "团队",
    sub: "将已注册用户设为老师或管理员，老师可在 /teacher 进入自己的页面",
    search: "搜索姓名", find: "搜索",
    roles: { parent: "普通用户", teacher: "老师", admin: "管理员" },
    staff: (n: number) => `老师与管理员（${n}）`, users: (n: number) => `普通用户（${n}）`,
    noStaff: "还没有老师，请从下方名单中选择并将角色改为老师", notFound: (q: string) => `找不到“${q}”`, noUsers: "还没有用户",
    you: "（你）", noPhone: "无电话号码", joined: (d: string) => `注册于 ${d}`, teaches: (c: string) => `任教 ${c}`,
    self: "不能修改自己的角色", roleOf: (n: string) => `${n} 的角色`, save: "保存",
  },
});
type Text = (typeof T)["th"];

type Row = { id: string; full_name: string; phone: string | null; role: string; created_at: string; classes: { title: string }[] };

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function StaffPage({ searchParams }: PageProps<"/[lang]/admin/staff">) {
  const l = await getLocale();
  const t = T[l];
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 60) : "";
  const { supabase, user } = await requireAdmin();

  let query = supabase
    .from("profiles")
    .select("id, full_name, phone, role, created_at, classes!classes_teacher_id_fkey(title)")
    .order("role", { ascending: false })
    .order("created_at")
    .limit(100);
  if (q) query = query.ilike("full_name", `%${q.replace(/[%,()*\\]/g, "")}%`);
  const rows = ((await query).data ?? []) as unknown as Row[];
  const staff = rows.filter((r) => r.role !== "parent");
  const others = rows.filter((r) => r.role === "parent");

  return (
    <>
      <PageHead title={t.title} sub={t.sub}>
        <form className="flex w-full gap-2 sm:w-auto" role="search">
          <label htmlFor="q" className="sr-only">{t.search}</label>
          <input id="q" name="q" defaultValue={q} placeholder={t.search} className="input sm:w-64" />
          <button className="btn-ghost">{t.find}</button>
        </form>
      </PageHead>

      <Group title={t.staff(staff.length)} rows={staff} me={user.id} empty={t.noStaff} t={t} l={l} />
      <Group title={t.users(others.length)} rows={others} me={user.id} empty={q ? t.notFound(q) : t.noUsers} t={t} l={l} />
    </>
  );
}

function Group({ title, rows, me, empty, t, l }: { title: string; rows: Row[]; me: string; empty: string; t: Text; l: Locale }) {
  return (
    <section className="panel">
      <h2 className="text-lg font-semibold">{title}</h2>
      {rows.length === 0 ? (
        <p className="hint">{empty}</p>
      ) : (
        <ul className="grid">
          {rows.map((r) => (
            <li key={r.id} className="grid gap-3 border-t border-line py-3.5 first:border-t-0 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <b className="font-medium">{r.full_name}</b>
                  <span className={PILL[r.role] ?? "pill-wait"}>{t.roles[r.role] ?? r.role}</span>
                  {r.id === me && <span className="hint">{t.you}</span>}
                </div>
                <span className="hint block">
                  {r.phone ?? t.noPhone} · {t.joined(fmtLongDate(r.created_at, l))}
                  {r.classes.length > 0 && ` · ${t.teaches(r.classes.map((c) => c.title).join(", "))}`}
                </span>
              </div>
              {r.id === me ? (
                <span className="hint">{t.self}</span>
              ) : (
                <form action={setRole} className="flex gap-2">
                  <input type="hidden" name="user_id" value={r.id} />
                  <label htmlFor={`role-${r.id}`} className="sr-only">{t.roleOf(r.full_name)}</label>
                  <select id={`role-${r.id}`} name="role" defaultValue={r.role} className="input min-h-11 w-36">
                    {(["parent", "teacher", "admin"] as const).map((k) => (
                      <option key={k} value={k}>{t.roles[k]}</option>
                    ))}
                  </select>
                  <button className="btn-ghost min-h-11">{t.save}</button>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
