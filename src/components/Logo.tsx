import Link from "next/link";
import { getLocale } from "@/lib/locale";

/** Orange sphere from the MeditSkill logo. Colors sampled from the logo file. */
export function Sphere({ className = "size-8", id = "sphere" }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4E1" />
          <stop offset="45%" stopColor="#FFBA77" />
          <stop offset="100%" stopColor="#FF8319" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="49" fill={`url(#${id})`} />
    </svg>
  );
}

const HOME = { th: "MeditSkill หน้าแรก", en: "MeditSkill home", zh: "MeditSkill 首页" };

/** Wordmark in the logo's exact colors; needs a light background (the header and app nav always are). */
export async function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} aria-label={HOME[await getLocale()]} className="flex items-center gap-2.5 no-underline">
      <Sphere className="size-9" id="logo-sphere" />
      <span className="font-display text-[22px] font-semibold leading-none tracking-tight">
        <span className="text-[#031E73]">Medit</span>
        <span className="text-[#FBAB06]">Skill</span>
      </span>
    </Link>
  );
}
