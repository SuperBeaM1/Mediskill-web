import type { Metadata } from "next";
import { APP_KICKER, PageHead } from "@/components/ChildSwitcher";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { DeleteAccount } from "./DeleteAccount";

const T = dict({
  th: {
    title: "บัญชีของฉัน", sub: "สิทธิ์ของคุณตาม PDPA",
    exportH: "ดาวน์โหลดข้อมูลของฉัน", exportP: "ได้ไฟล์ .json ไฟล์เดียวที่รวมข้อมูลทั้งหมดของบัญชีนี้และผู้เรียนในบัญชี", exportBtn: "ดาวน์โหลดข้อมูลของฉัน",
    deleteH: "ลบบัญชี", deleteP: "ลบบัญชีและข้อมูลผู้เรียนทั้งหมด ลบแล้วกู้คืนไม่ได้",
  },
  en: {
    title: "My account", sub: "Your rights under the PDPA",
    exportH: "Download my data", exportP: "One .json file with everything stored about this account and its learners", exportBtn: "Download my data",
    deleteH: "Delete account", deleteP: "Deletes the account and all learner data. This can't be undone.",
  },
  zh: {
    title: "我的账户", sub: "您在 PDPA 下的权利",
    exportH: "下载我的数据", exportP: "一个 .json 文件，包含本账户及其学员的全部数据", exportBtn: "下载我的数据",
    deleteH: "删除账户", deleteP: "删除账户及所有学员数据，无法恢复。",
  },
});

export async function generateMetadata(): Promise<Metadata> {
  return { title: T[await getLocale()].title };
}

export default async function AccountPage() {
  const l = await getLocale();
  const t = T[l];
  return (
    <>
      <PageHead kicker={APP_KICKER[l]} title={t.title} sub={t.sub} />
      <div className="reveal-group grid gap-5 md:grid-cols-2">
      <section className="panel rounded-3xl border-[#FDA85A]/30 p-7 sm:p-8" aria-labelledby="h-export">
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-[linear-gradient(160deg,#FFBA77,#FF8319)] text-[#2a1600] shadow-[0_0_30px_-6px_#FF8319]">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></svg>
        </span>
        <h2 id="h-export" className="text-[clamp(22px,2.4vw,30px)] font-bold">{t.exportH}</h2>
        <p className="text-soft">{t.exportP}</p>
        <a href="/app/account/export" className="btn-primary justify-self-start rounded-full px-6" download>{t.exportBtn}</a>
      </section>
      <section className="panel rounded-3xl border-coral/40 bg-coral-tint p-7 sm:p-8" aria-labelledby="h-delete">
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-coral/20 text-coral">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>
        </span>
        <h2 id="h-delete" className="bg-none text-[clamp(22px,2.4vw,30px)] font-bold text-coral">{t.deleteH}</h2>
        <p className="text-soft">{t.deleteP}</p>
        <DeleteAccount />
      </section>
      </div>
    </>
  );
}
