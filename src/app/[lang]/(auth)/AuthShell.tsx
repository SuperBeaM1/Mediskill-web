import Link from "next/link";
import { Sphere } from "@/components/Logo";
import { SiteHeader } from "@/components/SiteHeader";
import { getLocale } from "@/lib/locale";
import { TiltCard } from "./TiltCard";

// Glowing specks drifting up the page; spread by fixed steps so server and client render the same
const SPECKS = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 2 + (i % 3),
  duration: `${12 + ((i * 7) % 11)}s`,
  delay: `${-i * 1.3}s`,
}));

const TABS = {
  th: { nav: "สลับหน้า", login: "เข้าสู่ระบบ", register: "สมัครสมาชิก" },
  en: { nav: "Switch page", login: "Log in", register: "Sign up" },
  zh: { nav: "切换页面", login: "登录", register: "注册" },
};

export async function AuthShell({
  active,
  title,
  text,
  steps,
  note,
  children,
}: {
  active?: "login" | "register";
  title: string;
  text: string;
  steps: string[];
  note: string;
  children: React.ReactNode;
}) {
  const t = TABS[await getLocale()];
  return (
    <div className="theme-dark page-glow relative isolate flex flex-1 flex-col overflow-hidden bg-bg text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {SPECKS.map((p) => (
          <span
            key={p.left + p.delay}
            className="absolute -bottom-4 animate-[speck-up_linear_infinite] rounded-full bg-[#FFBA77] shadow-[0_0_8px_#FF8319]"
            style={{ left: p.left, width: p.size, height: p.size, animationDuration: p.duration, animationDelay: p.delay }}
          />
        ))}
      </div>
      <SiteHeader />
      <main className="wrap-wide grid flex-1 items-center gap-10 py-10 md:grid-cols-2 md:gap-16 md:py-16 xl:gap-24">
        <aside className="order-2 md:order-1">
          <div className="stagger-in grid gap-5">
            <span className="kicker">MeditSkill</span>
            <h2 className="text-[clamp(30px,3.6vw,48px)] leading-[1.35] font-bold">{title}</h2>
            <p className="max-w-[520px] text-lg text-soft">{text}</p>
            <ol className="mt-2 grid max-w-[520px] gap-3">
              {steps.map((s, i) => (
                <li key={s} style={{ animationDelay: `${0.85 + i * 0.12}s` }} className="flex animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards] items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3.5 transition duration-300 hover:border-[#FDA85A]/40 hover:bg-warm">
                  <b className="grid size-9 flex-none place-items-center rounded-xl bg-gradient-to-br from-[#FFBA77] to-[#FF8319] font-display text-white shadow-md shadow-orange/30">{i + 1}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <p className="max-w-[520px] border-t border-line pt-5 text-[15px] text-soft">{note}</p>
          </div>
        </aside>

        <TiltCard className="relative order-1 mx-auto w-full max-w-[520px] min-w-0 pt-12 md:order-2">
          {/* Entrance: the logo sphere lights up, sends out two rings, then keeps breathing above the card */}
          <div aria-hidden="true" className="pointer-events-none absolute top-12 left-1/2 z-10 size-20 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute -inset-16 animate-[fade-in_1.4s_ease-out_both]">
              <div className="size-full animate-[orb-breathe_4s_1.4s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(255_131_25/0.5),transparent)]" />
            </div>
            {[0.35, 0.7].map((d) => (
              <span key={d} className="absolute inset-0 animate-[ring-out_1.8s_ease-out_both] rounded-full border-2 border-[#FFBA77]" style={{ animationDelay: `${d}s` }} />
            ))}
            <Sphere className="relative size-full animate-[orb-ignite_1.1s_cubic-bezier(0.2,0.7,0.2,1)_both]" id="auth-sphere" />
          </div>
          <div className="glow-card animate-[card-in_0.9s_0.25s_cubic-bezier(0.2,0.7,0.2,1)_both] rounded-3xl border border-line bg-white/[0.05] p-6 pt-14 shadow-2xl shadow-black/40 backdrop-blur-xl md:p-9 md:pt-16">
            <div className="stagger-in">
              <nav aria-label={t.nav} className="mb-7 flex rounded-xl bg-mute p-1">
                {(["login", "register"] as const).map((k) => (
                  <Link
                    key={k}
                    href={`/${k}`}
                    aria-current={active === k ? "page" : undefined}
                    className={`flex min-h-11 flex-1 items-center justify-center rounded-lg font-display font-medium no-underline transition ${active === k ? "bg-orange text-white shadow-md shadow-orange/30" : "text-soft hover:text-ink"}`}
                  >
                    {t[k]}
                  </Link>
                ))}
              </nav>
              {children}
            </div>
          </div>
        </TiltCard>
      </main>
    </div>
  );
}
