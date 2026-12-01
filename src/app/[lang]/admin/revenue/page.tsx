import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ChildSwitcher";
import { bkkParts, fmtBaht, fmtDate, fmtMonth, nowMs } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { lastMonths } from "@/lib/sixI";
import { requireAdmin } from "@/lib/supabase/server";

const startOf = (k: string) => `${k}-01T00:00:00+07:00`;
const nextMonth = (k: string) => {
  const d = new Date(Date.UTC(Number(k.slice(0, 4)), Number(k.slice(5)), 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
};

type Paid = { id: string; amount: number; description: string; paid_at: string; parent: { full_name: string } | null };

const T = dict({
  th: {
    title: "สรุปยอดรายเดือน",
    sub: (m: string) => `เดือน${m} · นับเฉพาะรายการที่แอดมินอนุมัติแล้ว`,
    pickMonth: "เลือกเดือน", view: "ดู",
    revenue: "รายรับเดือนนี้", prev: (n: string) => `เดือนก่อน ${n} ฿`,
    approved: "รายการที่อนุมัติ", byApproval: "นับตามวันที่อนุมัติสลิป",
    review: "รอตรวจสลิป", unpaid: "ยังไม่ชำระ", items: (n: number) => `${n} รายการ`,
    trend: (n: number) => `รายรับย้อนหลัง ${n} เดือน`, trendLabel: (m: string, v: string) => `${m} ${v} บาท`,
    byItem: "แยกตามรายการ", noItems: "ยังไม่มีรายการที่อนุมัติในเดือนนี้",
    list: (n: number) => `รายการที่อนุมัติ (${n})`, none: "ไม่มีรายการ",
    cols: ["วันที่อนุมัติ", "ผู้ปกครอง", "รายการ", "ยอด (฿)"], total: "รวม",
  },
  en: {
    title: "Monthly revenue",
    sub: (m: string) => `${m} · only payments approved by an admin`,
    pickMonth: "Choose month", view: "View",
    revenue: "Revenue this month", prev: (n: string) => `Last month ${n} ฿`,
    approved: "Approved payments", byApproval: "Counted by slip approval date",
    review: "Slips to review", unpaid: "Unpaid", items: (n: number) => `${n} items`,
    trend: (n: number) => `Revenue, last ${n} months`, trendLabel: (m: string, v: string) => `${m} ${v} baht`,
    byItem: "By item", noItems: "No approved payments this month yet",
    list: (n: number) => `Approved payments (${n})`, none: "Nothing here",
    cols: ["Approved on", "Parent", "Item", "Amount (฿)"], total: "Total",
  },
  zh: {
    title: "月度营收",
    sub: (m: string) => `${m} · 仅统计管理员已审核通过的款项`,
    pickMonth: "选择月份", view: "查看",
    revenue: "本月收入", prev: (n: string) => `上月 ${n} ฿`,
    approved: "已通过的款项", byApproval: "按凭证审核日期统计",
    review: "待审核凭证", unpaid: "未付款", items: (n: number) => `${n} 笔`,
    trend: (n: number) => `近 ${n} 个月收入`, trendLabel: (m: string, v: string) => `${m} ${v} 泰铢`,
    byItem: "按项目", noItems: "本月还没有已通过的款项",
    list: (n: number) => `已通过的款项（${n}）`, none: "没有记录",
    cols: ["审核日期", "家长", "项目", "金额（฿）"], total: "合计",
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function RevenuePage({ searchParams }: PageProps<"/[lang]/admin/revenue">) {
  const l = await getLocale();
  const t = T[l];
  const label = (k: string) => fmtMonth(k, l);
  const sp = await searchParams;
  const options = lastMonths(nowMs(), 12);
  const month = typeof sp.m === "string" && options.includes(sp.m) ? sp.m : options[11];
  const trend = options.slice(0, options.indexOf(month) + 1).slice(-6);
  const { supabase } = await requireAdmin();

  const [{ data: paid }, { data: open }] = await Promise.all([
    supabase
      .from("payments")
      .select("id, amount, description, paid_at, parent:profiles(full_name)")
      .eq("status", "approved")
      .gte("paid_at", startOf(trend[0]))
      .lt("paid_at", startOf(nextMonth(month)))
      .order("paid_at", { ascending: false }),
    supabase.from("payments").select("amount, status").in("status", ["pending", "submitted"]),
  ]);
  const rows = (paid ?? []) as unknown as Paid[];
  const keyOf = (iso: string) => bkkParts(new Date(iso)).key.slice(0, 7);

  const byMonth = new Map(trend.map((k) => [k, 0]));
  for (const r of rows) {
    const k = keyOf(r.paid_at);
    if (byMonth.has(k)) byMonth.set(k, byMonth.get(k)! + r.amount);
  }
  const inMonth = rows.filter((r) => keyOf(r.paid_at) === month);
  const total = byMonth.get(month) ?? 0;
  const prevTotal = trend.length > 1 ? byMonth.get(trend[trend.length - 2]) ?? 0 : null;
  const max = Math.max(...byMonth.values(), 1);

  const byItem = new Map<string, { sum: number; n: number }>();
  for (const r of inMonth) {
    const it = byItem.get(r.description) ?? { sum: 0, n: 0 };
    byItem.set(r.description, { sum: it.sum + r.amount, n: it.n + 1 });
  }
  const items = [...byItem.entries()].sort((a, b) => b[1].sum - a[1].sum);

  const openRows = open ?? [];
  const sumOf = (s: string) => openRows.filter((r) => r.status === s).reduce((a, r) => a + r.amount, 0);
  const countOf = (s: string) => openRows.filter((r) => r.status === s).length;

  const stats: [string, string, string][] = [
    [t.revenue, `${fmtBaht(total)} ฿`, prevTotal == null ? "" : t.prev(fmtBaht(prevTotal))],
    [t.approved, `${inMonth.length}`, t.byApproval],
    [t.review, `${fmtBaht(sumOf("submitted"))} ฿`, t.items(countOf("submitted"))],
    [t.unpaid, `${fmtBaht(sumOf("pending"))} ฿`, t.items(countOf("pending"))],
  ];

  return (
    <>
      <PageHead title={t.title} sub={t.sub(label(month))}>
        <form className="flex gap-2">
          <label htmlFor="m" className="sr-only">{t.pickMonth}</label>
          <select id="m" name="m" defaultValue={month} className="input min-h-11">
            {[...options].reverse().map((k) => (
              <option key={k} value={k}>{label(k)}</option>
            ))}
          </select>
          <button className="btn-ghost min-h-11">{t.view}</button>
        </form>
      </PageHead>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([k, v, h]) => (
          <div key={k} className="panel gap-1">
            <span className="text-sm text-soft">{k}</span>
            <b className="font-display text-[clamp(22px,3vw,30px)] leading-tight tabular-nums">{v}</b>
            {h && <span className="hint">{h}</span>}
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="panel" aria-labelledby="h-trend">
          <h2 id="h-trend" className="text-lg font-semibold">{t.trend(trend.length)}</h2>
          <ol className="flex h-48 items-end gap-3" role="img" aria-label={trend.map((k) => t.trendLabel(label(k), fmtBaht(byMonth.get(k) ?? 0))).join(", ")}>
            {trend.map((k) => {
              const v = byMonth.get(k) ?? 0;
              return (
                <li key={k} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-xs tabular-nums text-soft">{v ? fmtBaht(v) : "–"}</span>
                  <span className={`w-full rounded-t-md ${k === month ? "bg-orange" : "bg-brand/30"}`} style={{ height: `${Math.max((v / max) * 100, 2)}%` }} />
                  <Link href={`/admin/revenue?m=${k}`} className={`text-xs ${k === month ? "font-semibold text-ink" : "text-soft"}`}>{label(k)}</Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="panel" aria-labelledby="h-items">
          <h2 id="h-items" className="text-lg font-semibold">{t.byItem}</h2>
          {items.length === 0 ? (
            <p className="hint">{t.noItems}</p>
          ) : (
            <ul className="grid gap-2.5">
              {items.map(([d, { sum, n }]) => (
                <li key={d} className="grid gap-1">
                  <div className="flex items-baseline justify-between gap-3 text-[0.9375rem]">
                    <span className="min-w-0 truncate">{d} <span className="text-soft">({n})</span></span>
                    <b className="tabular-nums">{fmtBaht(sum)} ฿</b>
                  </div>
                  <span className="h-2 overflow-hidden rounded-full bg-mute" aria-hidden="true">
                    <span className="block h-full rounded-full bg-brand" style={{ width: `${(sum / total) * 100}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="panel" aria-labelledby="h-list">
        <h2 id="h-list" className="text-lg font-semibold">{t.list(inMonth.length)}</h2>
        {inMonth.length === 0 ? (
          <p className="hint">{t.none}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-[0.9375rem]">
              <thead className="border-b border-line text-sm text-soft">
                <tr>
                  <th className="py-2 font-medium">{t.cols[0]}</th>
                  <th className="py-2 font-medium">{t.cols[1]}</th>
                  <th className="py-2 font-medium">{t.cols[2]}</th>
                  <th className="py-2 text-right font-medium">{t.cols[3]}</th>
                </tr>
              </thead>
              <tbody>
                {inMonth.map((r) => (
                  <tr key={r.id} className="border-b border-line last:border-0">
                    <td className="py-2.5 tabular-nums">{fmtDate(r.paid_at, l)}</td>
                    <td className="py-2.5">{r.parent?.full_name ?? "–"}</td>
                    <td className="py-2.5">{r.description}</td>
                    <td className="py-2.5 text-right tabular-nums">{fmtBaht(r.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-line font-semibold">
                  <td colSpan={3} className="py-2.5">{t.total}</td>
                  <td className="py-2.5 text-right tabular-nums">{fmtBaht(total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
