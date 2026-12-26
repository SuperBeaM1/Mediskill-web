import type { Metadata } from "next";
import { APP_KICKER, PageHead } from "@/components/ChildSwitcher";
import { PromptPayQR } from "@/components/PromptPayQR";
import { fmtBaht, fmtLongDate } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { requireUser } from "@/lib/supabase/server";
import { SlipForm } from "./SlipForm";

type Payment = {
  id: string;
  amount: number;
  description: string;
  status: "pending" | "submitted" | "approved" | "rejected";
  due_date: string | null;
  paid_at: string | null;
  created_at: string;
};

const PILL: Record<Payment["status"], string> = { pending: "pill-wait", submitted: "pill-wait", approved: "pill-ok", rejected: "pill-miss" };

const T = dict({
  th: {
    title: "ชำระเงิน",
    sub: "ค่าเรียนและแอปรายเดือนของทุกคนในบัญชีนี้",
    status: { pending: "รอชำระ", submitted: "รอตรวจสลิป", approved: "ชำระแล้ว", rejected: "สลิปไม่ผ่าน" } as Record<Payment["status"], string>,
    due: "ยอดที่ต้องชำระ",
    sentWait: "ส่งสลิปแล้ว ทีมงานจะตรวจภายใน 1 วันทำการ",
    nothing: "ไม่มียอดค้างชำระ",
    dueOn: (d: string) => `ครบกำหนด ${d}`,
    baht: (n: string) => `${n} บาท`,
    rejected: "สลิปก่อนหน้าตรวจไม่ผ่าน แนบสลิปใหม่อีกครั้ง",
    scan: "สแกน QR หรือโอนเข้า PromptPay ",
    scanOnly: "สแกน QR ด้วยแอปธนาคาร",
    counter: "โอนผ่าน PromptPay ของศูนย์ (ดูเลขที่หน้าเคาน์เตอร์)",
    account: " ชื่อบัญชี MeditSkill",
    check: (n: string) => `ตรวจยอด ${n} บาท ก่อนกดยืนยันในแอปธนาคาร`,
    attach: "แนบสลิปด้านล่าง ทีมงานตรวจให้ภายใน 1 วันทำการ",
    packages: "แพ็กเกจที่ลงทะเบียน",
    noEnroll: "ยังไม่ได้ลงทะเบียนรอบเรียน",
    enr: { active: "ใช้งาน", pending: "รอชำระ", completed: "จบแล้ว", cancelled: "ยกเลิก" } as Record<string, string>,
    history: "ประวัติการชำระเงิน",
    none: "ยังไม่มีรายการ",
    cols: ["วันที่", "รายการ", "จำนวน (บาท)", "สถานะ"],
  },
  en: {
    title: "Payments",
    sub: "Class fees and the monthly app for everyone on this account",
    status: { pending: "Unpaid", submitted: "Slip under review", approved: "Paid", rejected: "Slip rejected" },
    due: "Amount due",
    sentWait: "Slip sent. Our team will check it within 1 business day",
    nothing: "Nothing to pay",
    dueOn: (d: string) => `Due ${d}`,
    baht: (n: string) => `${n} baht`,
    rejected: "The previous slip didn't pass review. Please attach a new one",
    scan: "Scan the QR or transfer via PromptPay to ",
    scanOnly: "Scan the QR with your banking app",
    counter: "Transfer to the center's PromptPay (number available at the front desk)",
    account: ", account name MeditSkill",
    check: (n: string) => `Check the amount is ${n} baht before confirming in your banking app`,
    attach: "Attach the slip below; we'll check it within 1 business day",
    packages: "Enrolled packages",
    noEnroll: "Not enrolled in a class yet",
    enr: { active: "Active", pending: "Unpaid", completed: "Completed", cancelled: "Cancelled" },
    history: "Payment history",
    none: "No payments yet",
    cols: ["Date", "Item", "Amount (baht)", "Status"],
  },
  zh: {
    title: "付款",
    sub: "本账户所有成员的课程费用与 App 月费",
    status: { pending: "待付款", submitted: "凭证审核中", approved: "已付款", rejected: "凭证未通过" },
    due: "待付金额",
    sentWait: "凭证已提交，工作人员将在 1 个工作日内审核",
    nothing: "没有待付款项",
    dueOn: (d: string) => `截止日期 ${d}`,
    baht: (n: string) => `${n} 泰铢`,
    rejected: "上一张凭证未通过审核，请重新上传",
    scan: "扫描二维码或通过 PromptPay 转账至 ",
    scanOnly: "用银行 App 扫描二维码",
    counter: "通过中心的 PromptPay 转账（号码请见前台）",
    account: "，账户名 MeditSkill",
    check: (n: string) => `在银行 App 确认前，请核对金额为 ${n} 泰铢`,
    attach: "在下方上传凭证，工作人员将在 1 个工作日内审核",
    packages: "已报名的套餐",
    noEnroll: "尚未报名班级",
    enr: { active: "进行中", pending: "待付款", completed: "已结业", cancelled: "已取消" },
    history: "付款记录",
    none: "暂无记录",
    cols: ["日期", "项目", "金额（泰铢）", "状态"],
  },
});

// Payments and slip status must be fresh per user, so this page waits for them instead of streaming a placeholder.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function BillingPage() {
  const l = await getLocale();
  const t = T[l];
  const { supabase } = await requireUser();
  const [{ data: pays }, { data: enr }] = await Promise.all([
    supabase.from("payments").select("id, amount, description, status, due_date, paid_at, created_at").order("created_at", { ascending: false }),
    supabase.from("enrollments").select("id, status, child:children(nickname), class:classes(title, course:courses(name, sessions))").order("created_at", { ascending: false }),
  ]);
  const payments = (pays ?? []) as Payment[];
  const toPay = payments.filter((p) => p.status === "pending" || p.status === "rejected");
  const waiting = payments.filter((p) => p.status === "submitted");
  const enrollments = (enr ?? []) as unknown as {
    id: string; status: string; child: { nickname: string }; class: { title: string; course: { name: string; sessions: number } };
  }[];
  const promptpay = process.env.PROMPTPAY_ID;
  const qr = Boolean(process.env.PROMPTPAY_QR || promptpay);

  return (
    <>
      <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.sub} />
      <div className="reveal-group grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
        <section className="panel rounded-3xl" aria-labelledby="h-due">
          <h2 id="h-due" className="text-[clamp(22px,2.4vw,30px)] font-bold">{t.due}</h2>
          {toPay.length === 0 && <p className="text-soft">{waiting.length ? t.sentWait : t.nothing}</p>}
          {toPay.map((p) => (
            <div key={p.id} className="glow-card isolate grid gap-5 rounded-3xl border border-[#FDA85A]/30 bg-[#FDA85A]/[.06] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <b className="font-display">{p.description}</b>
                  <small className="block text-[0.8125rem] text-soft">{p.due_date ? t.dueOn(fmtLongDate(p.due_date, l)) : ""}</small>
                </div>
                <span className="text-gradient font-display text-[clamp(30px,4vw,44px)] leading-none font-bold tabular-nums">{t.baht(fmtBaht(p.amount))}</span>
              </div>
              {p.status === "rejected" && <p className="rounded-[10px] bg-coral-tint px-3 py-2 text-sm text-err">{t.rejected}</p>}
              <div className="grid items-center gap-4 sm:grid-cols-[220px_1fr]">
                {qr && <PromptPayQR amount={p.amount} />}
                <ol className={`grid list-decimal gap-1 pl-5 text-[0.9375rem] ${qr ? "" : "sm:col-span-2"}`}>
                  <li>
                    {promptpay ? <>{t.scan}<b className="tabular-nums">{promptpay}</b>{t.account}</> : qr ? t.scanOnly : <>{t.counter}{t.account}</>}
                  </li>
                  <li>{t.check(fmtBaht(p.amount))}</li>
                  <li>{t.attach}</li>
                </ol>
              </div>
              <SlipForm paymentId={p.id} />
            </div>
          ))}
        </section>

        <section className="panel rounded-3xl" aria-labelledby="h-pk">
          <h2 id="h-pk" className="text-[clamp(22px,2.4vw,30px)] font-bold">{t.packages}</h2>
          {enrollments.length === 0 && <p className="text-soft">{t.noEnroll}</p>}
          <div className="grid">
            {enrollments.map((e) => (
              <div key={e.id} className="flex items-center justify-between gap-3 border-t border-line py-2.5 text-[0.9375rem] first:border-t-0">
                <div className="min-w-0">
                  {e.child.nickname} · {e.class.course.name}
                  <small className="block text-[0.8125rem] text-soft">{e.class.title}</small>
                </div>
                <span className={e.status === "active" ? "pill-ok" : "pill-wait"}>{t.enr[e.status] ?? t.enr.cancelled}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="reveal panel rounded-3xl" aria-labelledby="h-hist">
        <h2 id="h-hist" className="text-[clamp(22px,2.4vw,30px)] font-bold">{t.history}</h2>
        {payments.length === 0 ? (
          <p className="text-soft">{t.none}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-[0.9375rem] tabular-nums">
              <thead>
                <tr className="border-b border-line text-left text-[0.8125rem] text-soft">
                  <th className="px-2.5 py-2 font-medium">{t.cols[0]}</th>
                  <th className="px-2.5 py-2 font-medium">{t.cols[1]}</th>
                  <th className="px-2.5 py-2 text-right font-medium">{t.cols[2]}</th>
                  <th className="px-2.5 py-2 font-medium">{t.cols[3]}</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-b border-line transition hover:bg-white/[.04]">
                    <td className="px-2.5 py-3">{fmtLongDate(p.paid_at ?? p.created_at, l)}</td>
                    <td className="px-2.5 py-3">{p.description}</td>
                    <td className="px-2.5 py-3 text-right">{fmtBaht(p.amount)}</td>
                    <td className="px-2.5 py-3"><span className={PILL[p.status]}>{t.status[p.status]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
