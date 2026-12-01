import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ChildSwitcher";
import { fmtBaht, fmtDate, fmtLongDate, fmtTime } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireAdmin } from "@/lib/supabase/server";
import { reviewPayment } from "../actions";

const STATUSES = ["submitted", "pending", "approved", "rejected"] as const;
type Status = (typeof STATUSES)[number];

type Row = {
  id: string;
  amount: number;
  description: string;
  status: Status;
  slip_path: string | null;
  due_date: string | null;
  paid_at: string | null;
  created_at: string;
  parent: { full_name: string; phone: string | null } | null;
};

const T = dict({
  th: {
    title: "ตรวจสลิป",
    sub: "อนุมัติแล้วการลงทะเบียนของเด็กจะเปลี่ยนเป็น “กำลังเรียน” ทันที",
    tabs: ["รอตรวจ", "ยังไม่ชำระ", "อนุมัติแล้ว", "ไม่ผ่าน"],
    tabLabel: "สถานะการชำระ",
    empty: "ไม่มีรายการในสถานะนี้",
    noPhone: "ไม่มีเบอร์โทร",
    item: "รายการ", created: "สร้างเมื่อ", due: "ครบกำหนด", approvedAt: "อนุมัติเมื่อ",
    slipOf: (n: string) => `สลิปของ ${n}`, parent: "ผู้ปกครอง", fullSize: "เปิดสลิปขนาดเต็ม", noSlip: "ไม่มีไฟล์สลิป",
    approve: "อนุมัติ", reject: "ไม่ผ่าน ให้ส่งใหม่",
  },
  en: {
    title: "Slip review",
    sub: "Once approved, the learner's enrolment changes to “Studying” immediately",
    tabs: ["To review", "Unpaid", "Approved", "Rejected"],
    tabLabel: "Payment status",
    empty: "Nothing in this status",
    noPhone: "No phone number",
    item: "Item", created: "Created", due: "Due", approvedAt: "Approved",
    slipOf: (n: string) => `Slip from ${n}`, parent: "parent", fullSize: "Open full-size slip", noSlip: "No slip file",
    approve: "Approve", reject: "Reject, ask to resend",
  },
  zh: {
    title: "审核凭证",
    sub: "审核通过后，学员的报名状态会立即变为“在读”",
    tabs: ["待审核", "未付款", "已通过", "未通过"],
    tabLabel: "付款状态",
    empty: "此状态下没有记录",
    noPhone: "无电话号码",
    item: "项目", created: "创建时间", due: "截止日期", approvedAt: "审核时间",
    slipOf: (n: string) => `${n} 的凭证`, parent: "家长", fullSize: "查看完整凭证", noSlip: "没有凭证文件",
    approve: "通过", reject: "不通过，请重新提交",
  },
});

// Per-user data read at request time (login, role, Bangkok clock), so navigation waits for it.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function PaymentsPage({ searchParams }: PageProps<"/[lang]/admin/payments">) {
  const l = await getLocale();
  const t = T[l];
  const sp = await searchParams;
  const status: Status = STATUSES.some((k) => k === sp.status) ? (sp.status as Status) : "submitted";
  const { supabase } = await requireAdmin();

  const { data } = await supabase
    .from("payments")
    .select("id, amount, description, status, slip_path, due_date, paid_at, created_at, parent:profiles(full_name, phone)")
    .eq("status", status)
    .order("created_at", { ascending: status === "submitted" })
    .limit(50);
  const rows = (data ?? []) as unknown as Row[];

  // Short-lived signed links: the slips bucket is private.
  const paths = rows.map((r) => r.slip_path).filter((p): p is string => !!p);
  const signed = paths.length ? (await supabase.storage.from("slips").createSignedUrls(paths, 600)).data ?? [] : [];
  const urlOf = new Map(signed.map((s) => [s.path, s.signedUrl]));

  return (
    <>
      <PageHead title={t.title} sub={t.sub} />

      <div role="tablist" aria-label={t.tabLabel} className="flex gap-2 overflow-x-auto">
        {STATUSES.map((k, i) => (
          <Link
            key={k}
            href={`/admin/payments?status=${k}`}
            role="tab"
            aria-selected={k === status}
            className={`min-h-11 shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium no-underline ${k === status ? "border-brand bg-brand text-brand-ink" : "border-line bg-surface text-soft hover:text-ink"}`}
          >
            {t.tabs[i]}
          </Link>
        ))}
      </div>

      {rows.length === 0 && <p className="panel hint">{t.empty}</p>}

      <div className="grid gap-4 xl:grid-cols-2">
        {rows.map((p) => {
          const url = p.slip_path ? urlOf.get(p.slip_path) : undefined;
          return (
            <article key={p.id} className="panel">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <b className="block font-display text-lg">{p.parent?.full_name ?? "–"}</b>
                  <span className="hint block">
                    {p.parent?.phone ? <a href={`tel:${p.parent.phone}`} className="text-brand">{p.parent.phone}</a> : t.noPhone}
                  </span>
                </div>
                <span className="font-display text-2xl font-bold tabular-nums">{fmtBaht(p.amount)} ฿</span>
              </div>
              <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-1 text-[0.9375rem]">
                <dt className="text-soft">{t.item}</dt>
                <dd className="min-w-0">{p.description}</dd>
                <dt className="text-soft">{t.created}</dt>
                <dd>{fmtDate(p.created_at, l)} {fmtTime(p.created_at, l)}</dd>
                {p.due_date && (
                  <>
                    <dt className="text-soft">{t.due}</dt>
                    <dd>{fmtLongDate(p.due_date, l)}</dd>
                  </>
                )}
                {p.paid_at && (
                  <>
                    <dt className="text-soft">{t.approvedAt}</dt>
                    <dd>{fmtDate(p.paid_at, l)} {fmtTime(p.paid_at, l)}</dd>
                  </>
                )}
              </dl>

              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-line bg-mute">
                  {/* eslint-disable-next-line @next/next/no-img-element -- signed URL from private storage */}
                  <img src={url} alt={t.slipOf(p.parent?.full_name ?? t.parent)} className="max-h-[420px] w-full object-contain" />
                  <span className="block border-t border-line px-3 py-2 text-center text-sm text-brand">{t.fullSize}</span>
                </a>
              ) : (
                p.status !== "pending" && <p className="hint">{t.noSlip}</p>
              )}

              {p.status === "submitted" && (
                <form action={reviewPayment} className="flex flex-wrap gap-3">
                  <input type="hidden" name="payment_id" value={p.id} />
                  <button name="decision" value="approve" className="btn-primary flex-1">{t.approve}</button>
                  <button name="decision" value="reject" className="btn-ghost flex-1 hover:border-coral hover:text-coral">{t.reject}</button>
                </form>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
