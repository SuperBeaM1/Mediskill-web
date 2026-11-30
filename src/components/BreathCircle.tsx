"use client";

import { useEffect, useState } from "react";
import { dict } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";

const T = dict({
  th: { label: "วงกลมฝึกหายใจ 4-4", in: "หายใจเข้า", out: "หายใจออก", hint: "หายใจลูกโป่ง 4-4 ลองทำตามได้เลย" },
  en: { label: "4-4 breathing circle", in: "Breathe in", out: "Breathe out", hint: "Balloon breathing 4-4: try it now" },
  zh: { label: "4-4 呼吸练习圆圈", in: "吸气", out: "呼气", hint: "气球呼吸 4-4，跟着做吧" },
});

/** Balloon breathing 4-4: 4s in, 4s out, synced with the CSS scale animation. */
export function BreathCircle() {
  const t = T[useLocale()];
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 8), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto grid aspect-square w-full max-w-[320px] place-items-center md:max-w-[420px]" aria-label={t.label}>
      <div className="absolute inset-0 rounded-full border border-line bg-surface" />
      <div className="absolute inset-[12%] animate-[breathe_8s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FFE9D2_0%,#FDA85A_45%,#F27A12_100%)] shadow-[0_20px_50px_-20px_rgba(242,122,18,.55)]" />
      <div className="relative px-[18%] text-center text-[#2a1600]">
        <div className="font-display text-[1.75rem] font-semibold">{tick < 4 ? t.in : t.out}</div>
        <div className="font-display text-[3.5rem] leading-none font-bold tabular-nums">{(tick % 4) + 1}</div>
        <small className="mt-1.5 block text-[0.8125rem] font-medium">{t.hint}</small>
      </div>
      <style>{`@keyframes breathe{0%,100%{transform:scale(.82)}50%{transform:scale(1)}}`}</style>
    </div>
  );
}
