import QRCode from "qrcode";
import { fmtBaht } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { promptPayPayload } from "@/lib/promptpay";

const T = dict({
  th: { label: (a: string) => `QR PromptPay ยอด ${a} บาท`, scan: "สแกนด้วยแอปธนาคาร · ยอด", baht: "บาท", save: "บันทึกภาพหน้าจอแล้วเปิดในแอปธนาคารได้" },
  en: { label: (a: string) => `PromptPay QR for ${a} baht`, scan: "Scan with your banking app · Amount", baht: "baht", save: "You can screenshot it and open it in your banking app" },
  zh: { label: (a: string) => `PromptPay 二维码，金额 ${a} 泰铢`, scan: "用银行 App 扫码 · 金额", baht: "泰铢", save: "可截图后在银行 App 中打开" },
});

/** PromptPay QR with the amount filled in. Rendered on the server; the ID comes from PROMPTPAY_ID. */
export async function PromptPayQR({ amount }: { amount: number }) {
  const t = T[await getLocale()];
  const id = process.env.PROMPTPAY_ID ?? "";
  const payload = promptPayPayload(id, amount);
  if (!payload) return null;
  const svg = await QRCode.toString(payload, { type: "svg", errorCorrectionLevel: "M", margin: 1, color: { dark: "#141d4a", light: "#ffffff" } });

  return (
    <figure className="grid justify-items-center gap-2 rounded-xl border border-line bg-white p-4 text-center text-[#141d4a]">
      <span className="rounded-md bg-[#1b3d7a] px-3 py-1 text-xs font-bold tracking-wide text-white">PromptPay</span>
      <div className="w-full max-w-[220px] [&>svg]:h-auto [&>svg]:w-full" role="img" aria-label={t.label(fmtBaht(amount))} dangerouslySetInnerHTML={{ __html: svg }} />
      <figcaption className="text-sm">
        {t.scan} <b className="tabular-nums">{fmtBaht(amount)}</b> {t.baht}
        <br />
        <span className="text-xs text-[#4e5878]">{t.save}</span>
      </figcaption>
    </figure>
  );
}
