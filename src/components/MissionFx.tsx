"use client";

import { useEffect, useRef, useState } from "react";

export type FxText = { great: string; allDone: string; bonus: string; streak: string; streakTitle: string; keepGoing: string; newBadge: string; next: string };
type Scene = { kind: "streak"; from: number; to: number } | { kind: "done" } | { kind: "badge"; label: string };
type Week = { label: string; on: boolean }[];
type Props = { childId: string; day: string; done: string[]; badges: { id: string; label: string }[]; streak: number; week: Week; t: FxText };

/** Missions page celebrations, Duolingo style. Compares what this device last saw (localStorage) with now:
    a newly ticked mission pops and throws a star at the "stars today" tile; a longer streak plays the big rolling number;
    all 3 done plays the mascot scene;
    a new badge gets its own reveal. The first visit on a device only records, so nothing old is celebrated. */
export function MissionFx({ childId, day, done, badges, streak, week, t }: Props) {
  const [scenes, setScenes] = useState<Scene[]>([]);

  useEffect(() => {
    const key = `meditskill:missions-seen:${childId}`;
    let prev: { day: string; done: string[]; badges: string[]; streak?: number } | null = null;
    try {
      prev = JSON.parse(localStorage.getItem(key) ?? "null");
    } catch {
      return;
    }
    const before = prev?.day === day ? prev.done : [];
    const fresh = prev ? done.filter((c) => !before.includes(c)) : [];
    const queue: Scene[] = [];
    // Older snapshots have no streak: skip rather than celebrate a streak that may be old.
    if (typeof prev?.streak === "number" && streak > prev.streak) queue.push({ kind: "streak", from: prev.streak, to: streak });
    if (prev && fresh.length && done.length === 3) queue.push({ kind: "done" });
    if (prev) for (const b of badges) if (!prev.badges.includes(b.id)) queue.push({ kind: "badge", label: b.label });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Saved inside the timers, not right away: React's dev double-run of effects would otherwise see "nothing new".
    const save = () => {
      try {
        localStorage.setItem(key, JSON.stringify({ day, done, badges: badges.map((b) => b.id), streak }));
      } catch {}
    };
    const a = setTimeout(() => {
      save();
      if (!calm) fresh.forEach((code, i) => setTimeout(() => popCard(code), i * 250));
    }, 700);
    const b = queue.length ? setTimeout(() => setScenes(queue), calm || !fresh.length ? 800 : 1900) : 0;
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [childId, day, done, badges, streak]);

  const scene = scenes[0];
  if (!scene) return null;
  return <Celebration key={scenes.length} scene={scene} week={week} t={t} onClose={() => setScenes((s) => s.slice(1))} />;
}

/** The ticked card bounces and glows, then a star flies from it into the "stars today" tile. */
function popCard(code: string) {
  const card = document.querySelector<HTMLElement>(`[data-mission="${code}"]`);
  if (!card) return;
  card.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.06)", boxShadow: "0 0 60px -6px #FF8319" }, { transform: "scale(.98)" }, { transform: "scale(1)" }],
    { duration: 650, easing: "cubic-bezier(.2,.7,.2,1.3)" },
  );
  const from = card.querySelector("[data-star]")?.getBoundingClientRect();
  const tile = document.querySelector<HTMLElement>('[data-fx="stars-today"]');
  const to = tile?.getBoundingClientRect();
  if (!from || !tile || !to) return;
  const star = document.createElement("span");
  star.textContent = "★";
  star.setAttribute("aria-hidden", "true");
  star.style.cssText = `position:fixed;left:${from.left}px;top:${from.top}px;z-index:60;font-size:32px;line-height:1;color:#FFC94D;text-shadow:0 0 16px #FF8319;pointer-events:none`;
  document.body.append(star);
  const dx = to.left + to.width / 2 - from.left - 16;
  const dy = to.top + 40 - from.top;
  star
    .animate(
      [
        { transform: "translate(0,0) scale(1) rotate(0)" },
        { transform: `translate(${dx * 0.4}px,${dy * 0.4 - 90}px) scale(1.8) rotate(200deg)`, offset: 0.45 },
        { transform: `translate(${dx}px,${dy}px) scale(.6) rotate(400deg)`, opacity: 0.9 },
      ],
      { duration: 900, easing: "cubic-bezier(.5,0,.3,1)" },
    )
    .finished.then(() => {
      star.remove();
      tile.animate([{ transform: "scale(1)" }, { transform: "scale(1.08)", borderColor: "#FDA85A" }, { transform: "scale(1)" }], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1.4)" });
    });
}

const COLORS = ["#FFC94D", "#FF8319", "#FDA85A", "#A5B4FF", "#FFFFFF", "#7BE0B0"];

function Confetti() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 48 }, (_, i) => (
        <span
          key={i}
          className="absolute -top-6 block h-3.5 w-2 animate-[confetti-fall_var(--d)_var(--w)_ease-in_forwards] rounded-[2px] opacity-0"
          style={{ left: `${(i * 37) % 100}%`, background: COLORS[i % COLORS.length], "--d": `${2.4 + (i % 5) * 0.35}s`, "--w": `${(i < 24 ? 0.9 : 1.7) + (i % 6) * 0.09}s`, "--x": `${((i * 29) % 120) - 60}px`, "--r": `${360 + ((i * 53) % 540)}deg` } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

/** MeditSkill's own mascot: the orange orb from the logo, with a face and arms. The scene: falls in and squashes,
    blinks, turns happy and jumps three times with arms up, then keeps breathing and waving until closed. */
function Mascot() {
  return (
    <svg viewBox="0 0 200 200" className="m-body size-44 overflow-visible sm:size-56" aria-hidden="true">
      <defs>
        <radialGradient id="m-orb" cx="38%" cy="32%" r="70%">
          <stop offset="0" stopColor="#FFF3E4" />
          <stop offset=".45" stopColor="#FDA85A" />
          <stop offset="1" stopColor="#E86A05" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="52" ry="8" fill="#000" opacity=".25" className="m-shadow" />
      <g className="m-arm-l">
        <path d="M42 112 Q18 104 14 82" stroke="#F27A12" strokeWidth="11" strokeLinecap="round" fill="none" />
      </g>
      <g className="m-arm-r">
        <path d="M158 112 Q182 104 186 82" stroke="#F27A12" strokeWidth="11" strokeLinecap="round" fill="none" />
      </g>
      <circle cx="100" cy="108" r="66" fill="url(#m-orb)" />
      <ellipse cx="76" cy="74" rx="18" ry="11" fill="#fff" opacity=".45" transform="rotate(-25 76 74)" />
      <g className="m-eyes-open">
        <ellipse cx="78" cy="104" rx="8" ry="11" fill="#2a1600" />
        <ellipse cx="122" cy="104" rx="8" ry="11" fill="#2a1600" />
        <circle cx="81" cy="99" r="3" fill="#fff" />
        <circle cx="125" cy="99" r="3" fill="#fff" />
      </g>
      <g className="m-eyes-happy" stroke="#2a1600" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M68 106 Q78 92 88 106" />
        <path d="M112 106 Q122 92 132 106" />
      </g>
      <ellipse cx="62" cy="124" rx="9" ry="5" fill="#FF6B6B" opacity=".45" />
      <ellipse cx="138" cy="124" rx="9" ry="5" fill="#FF6B6B" opacity=".45" />
      <path d="M86 126 Q100 146 114 126 Z" fill="#2a1600" />
      <path d="M93 134 Q100 140 107 134" stroke="#FF6B6B" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Gold light rays turning slowly behind the hero, fading out at the ends */
function Rays() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-1/2 left-1/2 -z-10 size-[min(480px,110vw)] -translate-1/2 animate-[orbit_24s_linear_infinite] rounded-full bg-[repeating-conic-gradient(rgb(255_201_77/.28)_0_8deg,transparent_8deg_24deg)] [mask-image:radial-gradient(closest-side,#000_25%,transparent)]"
    />
  );
}

/** Gold medal on blue ribbons. Spins in (badge-spin), then a light sweeps across its face now and then. */
function Medal() {
  return (
    <svg viewBox="0 0 200 250" className="w-40 animate-[badge-spin_1.4s_cubic-bezier(.2,.7,.2,1)_backwards] overflow-visible drop-shadow-[0_0_40px_rgb(255_131_25/.55)] sm:w-48" aria-hidden="true">
      <defs>
        <linearGradient id="md-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1B8" />
          <stop offset=".45" stopColor="#FFC94D" />
          <stop offset="1" stopColor="#C46A00" />
        </linearGradient>
        <radialGradient id="md-face" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#FFD58A" />
          <stop offset=".6" stopColor="#FF9A2E" />
          <stop offset="1" stopColor="#E06400" />
        </radialGradient>
        <clipPath id="md-clip">
          <circle cx="100" cy="160" r="58" />
        </clipPath>
      </defs>
      {/* ribbons */}
      <path d="M58 0h36l22 104-30 10z" fill="#3D4FD6" />
      <path d="M68 0h12l20 98-10 3z" fill="#A5B4FF" opacity=".55" />
      <path d="M142 0h-36L84 104l30 10z" fill="#2B3AB0" />
      <path d="M132 0h-12l-20 98 10 3z" fill="#A5B4FF" opacity=".4" />
      {/* medal */}
      <circle cx="100" cy="160" r="72" fill="url(#md-rim)" />
      <circle cx="100" cy="160" r="62" fill="none" stroke="#8A4A00" strokeOpacity=".35" strokeWidth="3" strokeDasharray="2 6" />
      <circle cx="100" cy="160" r="58" fill="url(#md-face)" />
      <path d="M100 118l12.4 25.2 27.8 4-20.1 19.6 4.7 27.7L100 181.4l-24.8 13.1 4.7-27.7-20.1-19.6 27.8-4z" fill="#FFF6E0" stroke="#C46A00" strokeWidth="2" strokeLinejoin="round" />
      <g clipPath="url(#md-clip)">
        <rect x="-40" y="90" width="26" height="150" fill="#fff" opacity=".45" transform="rotate(25 100 160)" className="md-shine" />
      </g>
    </svg>
  );
}

const SPARKS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const FLAME_OUT ="M12 1.5c1.2 3.8 6 6 6 11.5a6 6 0 0 1-12 0c0-2.4 1.2-4 2.4-5.3.3 1.9 1.4 3.1 2.6 3.6C10.3 8 10.8 4.6 12 1.5z";
const FLAME_MID = "M12 6c.9 2.6 4 4.3 4 8a4 4 0 0 1-8 0c0-1.7.9-2.9 1.7-3.8.3 1.3 1 2.1 1.8 2.5-.3-2.5.1-4.7.5-6.7z";
const FLAME_IN = "M12 21.5a2.8 2.8 0 0 1-2.8-2.8c0-1.5 1-2.4 1.8-3.4.4.9 1 1.4 1.7 1.7.7.3 1.1.9 1.1 1.7a2.8 2.8 0 0 1-1.8 2.8z";

/** Embers drifting up the whole screen behind the streak scene (positions from the index, so no randomness in render) */
function Embers() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 34 }, (_, i) => (
        <span
          key={i}
          className="absolute -bottom-4 block animate-[speck-up_var(--d)_var(--w)_linear_infinite] rounded-full opacity-0"
          style={{ left: `${(i * 41) % 100}%`, width: 3 + (i % 4) * 2, height: 3 + (i % 4) * 2, background: i % 3 ? "#FFB566" : "#FFE08A", boxShadow: `0 0 ${8 + (i % 4) * 4}px ${i % 2 ? "#FF8319" : "#FFC94D"}`, "--d": `${5 + (i % 7)}s`, "--w": `${0.4 + (i % 9) * 0.45}s` } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

/** A friendly cartoon hand (MeditSkill blue sleeve) that rises, cups the orb and tosses it. */
function Hand() {
  return (
    <svg viewBox="0 0 200 220" className="th-hand pointer-events-none absolute top-[calc(100%+120px)] left-1/2 w-56 -translate-x-1/2" aria-hidden="true">
      <path d="M64 150h72v80H64z" fill="#3D4FD6" />
      <path d="M64 150h18v80H64z" fill="#2B3AB0" />
      <rect x="56" y="138" width="88" height="22" rx="11" fill="#A5B4FF" />
      {/* thumb and fingers curling up round the cup */}
      <rect x="30" y="58" width="26" height="58" rx="13" fill="#FFC9A0" transform="rotate(-24 43 116)" />
      <rect x="146" y="50" width="24" height="56" rx="12" fill="#F6B88A" transform="rotate(22 158 106)" />
      <rect x="132" y="62" width="24" height="52" rx="12" fill="#FFC9A0" transform="rotate(14 144 114)" />
      {/* cupped palm */}
      <path d="M44 92Q44 146 100 146Q156 146 156 92Z" fill="#FFC9A0" />
      <ellipse cx="100" cy="92" rx="56" ry="12" fill="#F2A877" />
      <path d="M70 120q30 12 60 0" stroke="#E9976A" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
    </svg>
  );
}

/** The streak scene (~5 s), Duolingo style: a hand rises holding a grey orb, winds up and tosses it; the orb spins up
    to the centre and lights up into the MeditSkill orb with a flash, shockwave and rays, then grows its flame.
    The 3D number rolls from the old streak to the new one and lands with a punch and sparks; the week row pops in
    day by day and today's circle becomes a little orb. Embers drift up once the orb is lit. */
function StreakScene({ from, to, week, t }: { from: number; to: number; week: Week; t: FxText }) {
  return (
    <>
      <span aria-hidden="true" className="absolute inset-0 animate-[fx-fade_1s_2.1s_backwards]">
        <Embers />
      </span>
      <span aria-hidden="true" className="pointer-events-none fixed inset-0 animate-[fx-flash_0.9s_1.95s_ease-out_both] bg-[radial-gradient(circle_at_50%_32%,#FFF4E6,rgb(255_138_31/.45)_30%,transparent_65%)]" />
      <span aria-hidden="true" className="pointer-events-none absolute top-[30%] left-1/2 -z-10 size-[min(900px,180vw)] -translate-1/2 animate-[fx-fade_1.2s_1.95s_backwards] rounded-full bg-[radial-gradient(closest-side,rgb(255_131_25/.35),rgb(255_131_25/.08)_55%,transparent)]" />

      <span className="relative isolate grid place-items-center">
        <span aria-hidden="true" className="absolute inset-0 -z-10 animate-[th-rays_1s_2s_cubic-bezier(.2,.7,.2,1.2)_backwards]">
          <Rays />
        </span>
        <span aria-hidden="true" className="relative grid size-40 place-items-center sm:size-48">
          {/* shockwave when it lights, then slow pulses */}
          <span className="absolute inset-0 animate-[ring-out_1s_2s_ease-out] rounded-full border-4 border-white/80 opacity-0" />
          <span className="absolute inset-0 animate-[ring-out_1.2s_2.15s_ease-out] rounded-full border-2 border-[#FFC94D] opacity-0" />
          <span className="absolute inset-0 animate-[ring-out_2.4s_3.6s_ease-out_infinite] rounded-full border-2 border-[#FF8319] opacity-0" />
          {/* gold halo turning round the orb */}
          <span className="absolute -inset-3 animate-[fx-fade_0.8s_2.3s_backwards,orbit_5s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0_55%,#FFC94D_75%,#FFF4E6_80%,transparent_95%)] [mask-image:radial-gradient(closest-side,transparent_88%,#000_90%,#000_100%)]" />
          <Hand />
          {/* the orb: tossed up grey, then lit from the centre like the logo */}
          <span className="th-orb absolute inset-0">
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_40%_35%,#F4F5F7_0%,#C9CDD5_40%,#8E949F_78%,#5F6570_100%)] shadow-[inset_0_-12px_24px_rgb(0_0_0/.25)]" />
            <span className="th-lit absolute inset-0 rounded-full bg-[radial-gradient(circle,#FFF4E6_0%,#FFB566_38%,#FF8A1F_74%,#F57C00_100%)] shadow-[0_0_120px_-10px_#FF8319,inset_0_-14px_30px_rgb(180_70_0/.45)]">
              <span className="absolute inset-0 animate-[orb-breathe_3s_2.6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/.6),transparent_55%)]" />
            </span>
            <span className="absolute inset-0 grid place-items-center">
              {/* three flame layers, each flickering at its own pace */}
              <svg viewBox="0 0 24 24" className="size-24 animate-[flame-burst_1s_2.3s_cubic-bezier(.2,.7,.2,1.3)_backwards] overflow-visible drop-shadow-[0_0_18px_rgb(255_244_230/.8)] sm:size-28">
                <path d={FLAME_OUT} fill="#E25A00" className="origin-bottom animate-[flame-flicker_1.6s_3.3s_ease-in-out_infinite] [transform-box:fill-box]" />
                <path d={FLAME_MID} fill="#FF9A2E" className="origin-bottom animate-[flame-flicker_1.1s_3.4s_ease-in-out_infinite_reverse] [transform-box:fill-box]" />
                <path d={FLAME_IN} fill="#FFF4E6" className="origin-bottom animate-[flame-flicker_0.8s_3.5s_ease-in-out_infinite] [transform-box:fill-box]" />
              </svg>
            </span>
          </span>
          {/* lens flare as it lights */}
          <span className="absolute top-1/2 left-1/2 h-[3px] w-[260%] animate-[fx-flare_1.4s_2.05s_cubic-bezier(.2,.7,.2,1)_both] rounded-full bg-[linear-gradient(90deg,transparent,rgb(255_244_230/.9),transparent)] blur-[1px]" />
        </span>
      </span>

      {/* A p, not an h2: dark pages paint every h2 with the gradient text, which would hide the outlined number */}
      <p id="fx-title" className="-mt-2 grid justify-items-center text-[#FF9A2E]">
        <span className="sr-only">{to} </span>
        <span aria-hidden="true" className="relative animate-[fx-fade_0.5s_2.5s_backwards,num-punch_0.5s_3.45s_cubic-bezier(.2,.7,.2,1.6)]">
          {/* Old number above the new one; the column slides up one line, then lands with a punch and sparks */}
          <span className="block h-[1.1em] overflow-hidden font-display text-[clamp(120px,24vw,190px)] leading-[1.1] font-black tabular-nums [paint-order:stroke_fill] [-webkit-text-stroke:14px_#FFC94D] [filter:drop-shadow(0_7px_0_#B04A00)_drop-shadow(0_22px_36px_rgb(255_131_25/.5))]">
            <span className="flex animate-[num-roll_0.8s_2.7s_cubic-bezier(.3,1.5,.5,1)_both] flex-col">
              <span>{from}</span>
              <span>{to}</span>
            </span>
          </span>
          {SPARKS.map((deg) => (
            <span
              key={deg}
              className="absolute top-1/2 left-1/2 -mt-1.5 -ml-1.5 size-3 animate-[spark-fly_0.9s_3.45s_ease-out_forwards] rounded-full bg-[#FFE08A] opacity-0 shadow-[0_0_12px_#FF8319]"
              style={{ "--dx": `${Math.round(Math.cos((deg * Math.PI) / 180) * 130)}px`, "--dy": `${Math.round(Math.sin((deg * Math.PI) / 180) * 90)}px` } as React.CSSProperties}
            />
          ))}
        </span>
        <span className="mt-1 animate-[word-in_0.9s_3.25s_cubic-bezier(.2,.7,.2,1)_backwards] text-[clamp(30px,5.5vw,46px)] leading-tight font-bold tracking-wide text-[#FFC94D] drop-shadow-[0_0_18px_rgb(255_131_25/.6)]">{t.streakTitle}</span>
      </p>

      <ol className="fx-step mt-3 flex gap-2 rounded-3xl border border-white/10 bg-white/[.05] p-3.5 shadow-[0_20px_60px_-30px_#FF8319] backdrop-blur-sm sm:gap-3.5 sm:p-5 [--at:3.6s]">
        {week.map((d, i) => {
          const today = i === week.length - 1;
          return (
            <li key={i} className="grid justify-items-center gap-1.5">
              <span className={`text-xs ${today ? "font-bold text-[#FFC94D]" : "text-soft"}`}>{d.label}</span>
              <span className="fx-pop relative grid size-9 place-items-center sm:size-11" style={{ "--at": `${today ? 4.45 : 3.75 + i * 0.08}s` } as React.CSSProperties}>
                {today && d.on && <span aria-hidden="true" className="absolute inset-0 animate-[ring-out_1.6s_4.6s_ease-out_infinite] rounded-full border-2 border-[#FFC94D] opacity-0" />}
                <span
                  className={`grid size-full place-items-center rounded-full text-sm font-black ${
                    today && d.on
                      ? "bg-[radial-gradient(circle,#FFF4E6_0%,#FFB566_38%,#FF8A1F_74%,#F57C00_100%)] text-[#7a2e00] shadow-[0_0_26px_-2px_#FF8319]"
                      : d.on
                        ? "bg-[linear-gradient(160deg,#FFBA77,#FF8319)] text-[#2a1600]"
                        : "bg-white/10"
                  }`}
                >
                  {d.on ? "✓" : ""}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <p className="fx-step text-lg text-soft [--at:4.8s]">{t.keepGoing}</p>
    </>
  );
}

function Celebration({ scene, week, t, onClose }: { scene: Scene; week: Week; t: FxText; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="fx-title"
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-[#070b24]/90 backdrop:backdrop-blur-md"
    >
      {scene.kind !== "streak" && <Confetti />}
      <div className="relative grid min-h-full place-items-center content-center gap-4 p-6 text-center">
        {scene.kind === "streak" ? (
          <StreakScene from={scene.from} to={scene.to} week={week} t={t} />
        ) : scene.kind === "done" ? (
          <>
            <span className="relative isolate grid place-items-center">
              <Rays />
              <Mascot />
            </span>
            <h2 id="fx-title" className="fx-step text-[clamp(40px,8vw,72px)] leading-tight font-bold [--at:1.2s]">{t.great}</h2>
            <p className="fx-step text-xl font-semibold [--at:1.5s]">{t.allDone}</p>
            <p className="flex items-center gap-2 font-display text-3xl font-bold text-[#FFC94D]" aria-label={t.bonus}>
              {[1.9, 2.1, 2.3].map((at) => (
                <span key={at} aria-hidden="true" className="fx-pop text-4xl drop-shadow-[0_0_14px_#FF8319]" style={{ "--at": `${at}s` } as React.CSSProperties}>★</span>
              ))}
              <span aria-hidden="true" className="fx-step [--at:2.5s]">{t.bonus}</span>
            </p>
            <p className="fx-step rounded-full border border-[#FDA85A]/50 bg-[#FDA85A]/10 px-5 py-2 font-semibold text-[#FDA85A] [--at:2.8s]">🔥 {t.streak}</p>
          </>
        ) : (
          <>
            <span className="relative isolate mb-2 grid place-items-center">
              <Rays />
              <Medal />
            </span>
            <h2 id="fx-title" className="fx-step text-[clamp(32px,6vw,56px)] font-bold [--at:1s]">{t.newBadge}</h2>
            <p className="fx-step text-2xl font-semibold [--at:1.3s]">{scene.label}</p>
          </>
        )}
        <form method="dialog" className={`fx-step mt-4 ${scene.kind === "streak" ? "[--at:5s]" : "[--at:3.3s]"}`}>
          <button autoFocus className="btn-primary min-h-13 min-w-60 rounded-2xl text-lg shadow-[0_14px_40px_-12px_#FF8319]">{t.next}</button>
        </form>
      </div>
    </dialog>
  );
}
