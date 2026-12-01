import Link from "next/link";
import { PageHead } from "@/components/ChildSwitcher";
import { bkkParts, fmtBaht, fmtDate, fmtTime, nowMs } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { Icon } from "./AdminNav";

const T = dict({
  th: {
    hello: (n: string) => `สวัสดี ${n}`,
    sub: "ภาพรวมของศูนย์วันนี้",
    parents: "ผู้ปกครอง", accounts: "บัญชี", kids: "นักเรียน", people: "คน", active: "กำลังเรียน", pending: (n: number) => `รอชำระ ${n}`,
    revenue: "รายรับเดือนนี้", revenueSub: "บาท (อนุมัติแล้ว)",
    slips: "สลิปรอตรวจ", all: "ดูทั้งหมด", noSlips: "ไม่มีสลิปรอตรวจ", sent: (d: string) => `ส่งเมื่อ ${d}`, review: "ตรวจสลิป",
    week: "คาบเรียน 7 วันข้างหน้า", allClasses: "ดูคลาสทั้งหมด", noWeek: "ไม่มีคาบเรียนใน 7 วันนี้",
    session: (n: number, topic: string) => `คาบ ${n} · ${topic}`,
  },
  en: {
    hello: (n: string) => `Hello, ${n}`,
    sub: "Today's overview of the center",
    parents: "Parents", accounts: "accounts", kids: "Learners", people: "people", active: "Studying now", pending: (n: number) => `${n} unpaid`,
    revenue: "Revenue this month", revenueSub: "baht (approved)",
    slips: "Slips awaiting review", all: "See all", noSlips: "No slips to review", sent: (d: string) => `Sent ${d}`, review: "Review slips",
    week: "Sessions in the next 7 days", allClasses: "See all classes", noWeek: "No sessions in the next 7 days",
    session: (n: number, topic: string) => `Session ${n} · ${topic}`,
  },
  zh: {
    hello: (n: string) => `${n}，您好`,
    sub: "中心今日概览",
    parents: "家长", accounts: "个账户", kids: "学员", people: "人", active: "在读", pending: (n: number) => `待付款 ${n}`,
    revenue: "本月收入", revenueSub: "泰铢（已审核）",
    slips: "待审核凭证", all: "查看全部", noSlips: "没有待审核的凭证", sent: (d: string) => `提交于 ${d}`, review: "审核凭证",
    week: "未来 7 天的课", allClasses: "查看全部班级", noWeek: "未来 7 天没有课",
    session: (n: number, topic: string) => `第 ${n} 节 · ${topic}`,
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export default async function AdminHome() {
  const l = await getLocale();
  const t = T[l];
  const { supabase, name } = await requireAdmin();
  const nowT = nowMs();
  const today = bkkParts(new Date(nowT));
  const monthStart = `${today.key.slice(0, 7)}-01T00:00:00+07:00`;
  const now = new Date(nowT).toISOString();
  const weekEnd = new Date(nowT + 7 * 864e5).toISOString();
  const head = { count: "exact" as const, head: true };

  const [parents, kids, active, pendingEnr, slips, paid, upcoming] = await Promise.all([
    supabase.from("profiles").select("id", head).eq("role", "parent"),
    supabase.from("children").select("id", head),
    supabase.from("enrollments").select("id", head).eq("status", "active"),
    supabase.from("enrollments").select("id", head).eq("status", "pending"),
    supabase
      .from("payments")
      .select("id, amount, description, created_at, parent:profiles(full_name)")
      .eq("status", "submitted")
      .order("created_at")
      .limit(5),
    supabase.from("payments").select("amount").eq("status", "approved").gte("paid_at", monthStart),
    supabase
      .from("class_sessions")
      .select("id, session_no, topic, starts_at, class:classes(title, room)")
      .gte("starts_at", now)
      .lt("starts_at", weekEnd)
      .order("starts_at")
      .limit(8),
  ]);

  const revenue = (paid.data ?? []).reduce((a, r) => a + (r.amount as number), 0);
  const slipRows = (slips.data ?? []) as unknown as { id: string; amount: number; description: string; created_at: string; parent: { full_name: string } | null }[];
  const sessions = (upcoming.data ?? []) as unknown as { id: string; session_no: number; topic: string; starts_at: string; class: { title: string; room: string | null } }[];

  const kpis: [string, string | number, string][] = [
    [t.parents, parents.count ?? 0, t.accounts],
    [t.kids, kids.count ?? 0, t.people],
    [t.active, active.count ?? 0, t.pending(pendingEnr.count ?? 0)],
    [t.revenue, fmtBaht(revenue), t.revenueSub],
  ];

  return (
    <>
      <PageHead title={t.hello(name)} sub={t.sub} />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map(([k, v, s]) => (
          <div key={k} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
            <span className="text-sm text-soft">{k}</span>
            <b className="mt-1 block font-display text-[clamp(24px,3vw,32px)] font-semibold tabular-nums">{v}</b>
            <span className="hint">{s}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="panel" aria-labelledby="h-slips">
          <div className="flex items-center justify-between gap-3">
            <h2 id="h-slips" className="text-lg font-semibold">{t.slips}</h2>
            <Link href="/admin/payments" className="text-sm font-medium text-brand">{t.all}</Link>
          </div>
          {slipRows.length === 0 ? (
            <p className="hint">{t.noSlips}</p>
          ) : (
            <ul className="grid">
              {slipRows.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 border-t border-line py-3 first:border-t-0">
                  <div className="min-w-0">
                    <b className="block truncate font-medium">{p.parent?.full_name ?? "–"}</b>
                    <span className="hint block truncate">{p.description} · {t.sent(fmtDate(p.created_at, l))}</span>
                  </div>
                  <span className="font-display font-semibold tabular-nums">{fmtBaht(p.amount)}</span>
                </li>
              ))}
            </ul>
          )}
          {slipRows.length > 0 && (
            <Link href="/admin/payments" className="btn-primary justify-self-start">
              <Icon name="pay" /> {t.review}
            </Link>
          )}
        </section>

        <section className="panel" aria-labelledby="h-week">
          <div className="flex items-center justify-between gap-3">
            <h2 id="h-week" className="text-lg font-semibold">{t.week}</h2>
            <Link href="/admin/classes" className="text-sm font-medium text-brand">{t.allClasses}</Link>
          </div>
          {sessions.length === 0 ? (
            <p className="hint">{t.noWeek}</p>
          ) : (
            <ul className="grid">
              {sessions.map((s) => (
                <li key={s.id} className="grid grid-cols-[88px_1fr] gap-3 border-t border-line py-3 first:border-t-0">
                  <span className="text-sm tabular-nums">
                    <b className="block font-medium">{fmtDate(s.starts_at, l)}</b>
                    <span className="text-soft">{fmtTime(s.starts_at, l)}</span>
                  </span>
                  <div className="min-w-0">
                    <b className="block truncate font-medium">{s.class.title}</b>
                    <span className="hint block truncate">{t.session(s.session_no, s.topic)}{s.class.room ? ` · ${s.class.room}` : ""}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
