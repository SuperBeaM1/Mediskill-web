import Link from "next/link";
import type { Child } from "@/lib/data";
import { AGE_GROUP_LABEL, ageOf } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { RevealOnScroll } from "./RevealOnScroll";

const PICK = { th: "เลือกผู้เรียน", en: "Choose learner", zh: "选择学员" };
export const YEARS = { th: (n: number) => `${n} ปี`, en: (n: number) => `${n} yrs`, zh: (n: number) => `${n} 岁` };

export async function ChildSwitcher({ kids, current, base }: { kids: Child[]; current: Child; base: string }) {
  const l = await getLocale();
  if (kids.length < 2) return <ChildChip k={current} active l={l} />;
  return (
    <div role="group" aria-label={PICK[l]} className="flex flex-wrap gap-2">
      {kids.map((k) => (
        <Link key={k.id} href={`${base}?child=${k.id}`} aria-current={k.id === current.id ? "true" : undefined} className="no-underline">
          <ChildChip k={k} active={k.id === current.id} l={l} />
        </Link>
      ))}
    </div>
  );
}

function ChildChip({ k, active, l }: { k: Child; active: boolean; l: Locale }) {
  return (
    <span className={`flex min-h-14 items-center gap-3 rounded-2xl border py-2 pr-5 pl-2 leading-tight text-ink transition ${active ? "border-[#FDA85A]/60 bg-[linear-gradient(135deg,rgb(253_168_90/.2),rgb(255_255_255/.04))] shadow-[0_12px_40px_-14px_#FF8319]" : "border-line bg-surface hover:border-[#FDA85A]/40"}`}>
      <span className={`grid size-11 flex-none place-items-center rounded-xl font-display text-lg font-bold ${active ? "bg-[linear-gradient(160deg,#FFBA77,#FF8319)] text-[#2a1600] shadow-[0_6px_18px_-6px_#FF8319]" : "bg-brand-tint text-brand"}`}>{k.nickname.slice(0, 1)}</span>
      <span>
        <span className="text-[1.0625rem] font-semibold">{k.nickname}</span>
        <small className="mt-0.5 block text-xs text-soft">
          {YEARS[l](ageOf(k.birth_year))} · {AGE_GROUP_LABEL[l][k.age_group]}
        </small>
      </span>
    </span>
  );
}

/** Eyebrow above every parent-app page title */
export const APP_KICKER = { th: "แอปผู้ปกครอง · MeditSkill", en: "Parent app · MeditSkill", zh: "家长应用 · MeditSkill" };

/** Page title. With a kicker it's the parent app's big dark hero (gradient title, glow); without, the plain staff-page header. */
export function PageHead({ title, sub, kicker, children }: { title: string; sub: string; kicker?: string; children?: React.ReactNode }) {
  if (kicker)
    return (
      <div className="relative isolate flex flex-wrap items-end justify-between gap-6">
        <span aria-hidden="true" className="pointer-events-none absolute -top-40 -left-32 -z-10 size-[460px] animate-[orb-breathe_7s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.32),transparent)] blur-2xl" />
        <div className="min-w-0">
          <span className="kicker animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards]">{kicker}</span>
          <h1 className="text-gradient mt-4 animate-[word-in_1s_0.15s_cubic-bezier(0.2,0.7,0.2,1)_backwards] pb-1 text-[clamp(34px,4.6vw,60px)] leading-[1.15] font-bold">{title}</h1>
          <p className="mt-3 max-w-[46em] animate-[rise_0.9s_0.4s_cubic-bezier(0.2,0.7,0.2,1)_backwards] text-lg text-soft">{sub}</p>
        </div>
        <div className="animate-[rise_0.9s_0.5s_cubic-bezier(0.2,0.7,0.2,1)_backwards]">{children}</div>
        {/* Here, not in the layout: its effect then runs after this page has hydrated, so `is-in` never lands on unhydrated HTML. */}
        <RevealOnScroll />
      </div>
    );
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[clamp(24px,3vw,30px)] font-semibold">{title}</h1>
        <p className="mt-1 text-soft">{sub}</p>
      </div>
      {children}
    </div>
  );
}
