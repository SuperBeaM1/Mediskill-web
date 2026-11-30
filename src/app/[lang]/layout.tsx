import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Kanit } from "next/font/google";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { LocaleProvider } from "@/components/LocaleProvider";
import { dict, HTML_LANG, isLocale, LOCALES } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import "../globals.css";

const heading = Kanit({
  variable: "--font-heading",
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
});

const body = IBM_Plex_Sans_Thai({
  variable: "--font-body",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
});

export function generateStaticParams() {
  return LOCALES.map((l) => ({ lang: l }));
}

const DESC = dict({
  th: "สมาธิ คือ นวัตกรรมของชีวิต · ศูนย์พัฒนาทักษะสมาธิสำหรับทุกวัย ด้วยหลักสูตร PAC'C จากผลการวิจัยระดับโลกจากญี่ปุ่น พร้อมรายงานพัฒนาการ 6-I ทุกเดือน",
  en: "Focus is life's innovation · A focus-skills center for every age, with the PAC'C program built on world-class research from Japan and a monthly 6-I progress report",
  zh: "专注力，是生命的创新 · 面向各年龄段的专注力训练中心，PAC'C 课程源自日本世界级研究成果，每月提供 6-I 成长报告",
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { default: "MeditSkill", template: "%s · MeditSkill" },
    description: DESC[await getLocale()],
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const l = await lang();
  if (!isLocale(l)) notFound();
  return (
    <html lang={HTML_LANG[l]} className={`${heading.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <LocaleProvider locale={l}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
