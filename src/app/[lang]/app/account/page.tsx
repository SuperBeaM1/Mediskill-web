import type { Metadata } from "next";
import { PageHead } from "@/components/ChildSwitcher";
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
  const t = T[await getLocale()];
  return (
    <>
      <PageHead title={t.title} sub={t.sub} />
      <section className="panel" aria-labelledby="h-export">
        <h2 id="h-export" className="text-lg font-semibold">{t.exportH}</h2>
        <p className="text-soft">{t.exportP}</p>
        <a href="/app/account/export" className="btn-ghost justify-self-start" download>{t.exportBtn}</a>
      </section>
      <section className="panel" aria-labelledby="h-delete">
        <h2 id="h-delete" className="text-lg font-semibold">{t.deleteH}</h2>
        <p className="text-soft">{t.deleteP}</p>
        <DeleteAccount />
      </section>
    </>
  );
}
