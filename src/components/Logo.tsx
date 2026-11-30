import Link from "next/link";
import { getLocale } from "@/lib/locale";

/** Orange sphere from the MeditSkill logo. */
export function Sphere({ className = "size-8", id = "sphere" }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9D2" />
          <stop offset="45%" stopColor="#FDA85A" />
          <stop offset="100%" stopColor="#F27A12" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="49" fill={`url(#${id})`} />
    </svg>
  );
}

const HOME = { th: "MeditSkill หน้าแรก", en: "MeditSkill home", zh: "MeditSkill 首页" };

export async function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} aria-label={HOME[await getLocale()]} className="flex items-center gap-2.5 no-underline">
      <Sphere className="size-9" id="logo-sphere" />
      <span className="font-display text-[1.375rem] font-semibold leading-none tracking-tight">
        <span className="text-brand">Medit</span>
        <span className="text-[#F5A800]">Skill</span>
      </span>
    </Link>
  );
}
