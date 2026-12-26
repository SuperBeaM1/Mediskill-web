"use client";

import { useEffect, useId, useRef, useState } from "react";

export type FxText = { great: string; allDone: string; bonus: string; streakTitle: string; keepGoing: string; newBadge: string; next: string };
type Scene = { kind: "streak"; from: number; to: number } | { kind: "done" } | { kind: "badge"; id: string; label: string };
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
    if (prev) for (const b of badges) if (!prev.badges.includes(b.id)) queue.push({ kind: "badge", id: b.id, label: b.label });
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

/** `at`: seconds to hold the confetti back, so it bursts when the scene reveals its prize */
function Confetti({ at = 0 }: { at?: number }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 48 }, (_, i) => (
        <span
          key={i}
          className="absolute -top-6 block h-3.5 w-2 animate-[confetti-fall_var(--d)_var(--w)_ease-in_forwards] rounded-[2px] opacity-0"
          style={{ left: `${(i * 37) % 100}%`, background: COLORS[i % COLORS.length], "--d": `${2.4 + (i % 5) * 0.35}s`, "--w": `${at + (i < 24 ? 0 : 0.6) + (i % 6) * 0.09}s`, "--x": `${((i * 29) % 120) - 60}px`, "--r": `${360 + ((i * 53) % 540)}deg` } as React.CSSProperties}
        />
      ))}
    </span>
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

const HEX = "M50 6 90 29v48L50 100 10 77V29Z";
const HEX_FACE = "M50 16 81 34v38L50 90 19 72V34Z";
const STAR = "M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z";
const GREY = { rim: "#5A617C", dark: "#363B52", face: "#6E7592", light: "#9097B4" };
/** Each achievement's colours, icon and goal number. Streaks climb orange → red → purple, stars blue → gold. */
const BADGE_LOOK: Record<string, { rim: string; dark: string; face: string; light: string; icon: "check" | "flame" | "star" | "mystery"; num?: string }> = {
  // The face shown while a new badge is still in the air, so you cannot tell which one it is yet
  mystery: { rim: "#3D4FD6", dark: "#26339A", face: "#5B6CFF", light: "#A5B4FF", icon: "mystery" },
  first: { rim: "#2FB36B", dark: "#1E7A48", face: "#5BD68F", light: "#A6F0C4", icon: "check" },
  streak3: { rim: "#FF8A1F", dark: "#B5530A", face: "#FFAA4D", light: "#FFD7A1", icon: "flame", num: "3" },
  streak7: { rim: "#F2542D", dark: "#A3301A", face: "#FF7A52", light: "#FFC0A8", icon: "flame", num: "7" },
  streak30: { rim: "#8E4BE8", dark: "#5A27A3", face: "#AE78FF", light: "#DCC6FF", icon: "flame", num: "30" },
  stars50: { rim: "#3D7BF0", dark: "#2049A8", face: "#67A0FF", light: "#B9D3FF", icon: "star", num: "50" },
  stars200: { rim: "#E3A400", dark: "#9C6B00", face: "#FFC933", light: "#FFE9A3", icon: "star", num: "200" },
};

/** Duolingo-style achievement badge: a chunky hexagon in the badge's own colour with its icon and goal number.
    Shared by the badge list and the new-badge scene. `locked` draws it grey; a light sweeps across earned ones. */
export function Badge({ id, locked = false, className = "w-14" }: { id: string; locked?: boolean; className?: string }) {
  const look = BADGE_LOOK[id] ?? BADGE_LOOK.first;
  const c = locked ? GREY : look;
  const u = useId().replace(/[^\w-]/g, "");
  return (
    <svg viewBox="0 0 100 112" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${u}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.light} />
          <stop offset=".55" stopColor={c.face} />
        </linearGradient>
        <clipPath id={`${u}c`}>
          <path d={HEX_FACE} />
        </clipPath>
      </defs>
      <path d={HEX} transform="translate(0 6)" fill={c.dark} stroke={c.dark} strokeWidth="8" strokeLinejoin="round" />
      <path d={HEX} fill={c.rim} stroke={c.rim} strokeWidth="8" strokeLinejoin="round" />
      <path d={HEX_FACE} fill={`url(#${u}f)`} />
      <path d="M50 16 81 34v12Q50 38 19 46V34Z" fill="#fff" opacity=".22" />
      <g transform="translate(27.5 26) scale(1.875)" opacity={locked ? 0.55 : 1}>
        {look.icon === "check" && <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />}
        {look.icon === "flame" && <path d={FLAME} fill="#fff" />}
        {look.icon === "star" && <path d={STAR} fill="#fff" strokeLinejoin="round" />}
        {look.icon === "mystery" && (
          <text x="12" y="19.5" textAnchor="middle" fontSize="21" fontWeight="900" fill="#fff" className="font-display">
            ?
          </text>
        )}
      </g>
      {!locked && (
        <g clipPath={`url(#${u}c)`}>
          <rect x="0" y="0" width="16" height="120" fill="#fff" opacity=".35" className="bd-shine" />
        </g>
      )}
      {look.num && (
        <g>
          <rect x={look.num.length > 2 ? 23 : 29} y="82" width={look.num.length > 2 ? 54 : 42} height="26" rx="13" fill="#fff" stroke={c.dark} strokeWidth="3" />
          <text x="50" y="100.5" textAnchor="middle" fontSize="17" fontWeight="800" fill={c.dark} className="font-display">
            {look.num}
          </text>
        </g>
      )}
    </svg>
  );
}

/** Tick drawn as a path: the "✓" glyph sits high and off-centre in a circle */
export function Check({ className = "size-[55%]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

const FLAME = "M12 1.5c1.2 3.8 6 6 6 11.5a6 6 0 0 1-12 0c0-2.4 1.2-4 2.4-5.3.3 1.9 1.4 3.1 2.6 3.6C10.3 8 10.8 4.6 12 1.5z";
const FLAME_CORE = "M12 21.5a2.8 2.8 0 0 1-2.8-2.8c0-1.5 1-2.4 1.8-3.4.4.9 1 1.4 1.7 1.7.7.3 1.1.9 1.1 1.7a2.8 2.8 0 0 1-1.8 2.8z";
// Open hand, palm up, reaching in from the bottom right like the homepage hero video. Fingers are thick round
// strokes (back ones darker for depth) whose tips curl up; the arm fades out to the right.
const FINGERS = [
  { d: "M134 110Q104 104 80 99Q70 97 68 90", c: "#DDA07C" },
  { d: "M134 117Q98 112 68 108Q57 106 55 98", c: "#E7AD88" },
  { d: "M136 124Q98 121 60 118Q47 116 45 107", c: "#F0BA95" },
  { d: "M140 131Q104 132 68 129Q55 128 51 120", c: "#F7C9A6" },
];
const PALM = "M128 104Q160 96 204 104Q238 111 262 124L272 160Q226 166 184 158Q148 152 132 138Z";
const ARM = "M236 108L330 140L330 210L246 210Q238 170 230 140Z";

/** The hand from the homepage video, drawn soft like a cartoon: warm skin, a raised thumb, four fingers that flick
    when it tosses (th-fingers), and an orange rim of light once the orb lights (th-rim). */
function Hand() {
  return (
    <svg viewBox="0 0 320 200" className="th-hand pointer-events-none absolute top-[calc(100%+90px)] left-[calc(50%-150px)] w-80 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="th-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FAD9C1" />
          <stop offset="1" stopColor="#DA9670" />
        </linearGradient>
        <linearGradient id="th-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB566" stopOpacity=".95" />
          <stop offset=".3" stopColor="#FF8A1F" stopOpacity=".3" />
          <stop offset=".55" stopColor="#FF8A1F" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="th-arm-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset=".66" stopColor="#fff" />
          <stop offset=".98" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="th-arm-mask">
          <rect width="330" height="210" fill="url(#th-arm-fade)" />
        </mask>
      </defs>
      <g mask="url(#th-arm-mask)">
        <path d={ARM} fill="url(#th-skin)" />
        {/* thumb */}
        <path d="M196 110Q184 90 170 82Q162 78 160 85" stroke="#F0BC97" strokeWidth="19" strokeLinecap="round" fill="none" />
        <path d={PALM} fill="url(#th-skin)" />
        <g className="th-fingers">
          {FINGERS.map((f) => (
            <path key={f.d} d={f.d} stroke={f.c} strokeWidth="16" strokeLinecap="round" fill="none" />
          ))}
        </g>
        <path d="M150 112Q176 118 204 116" stroke="#C47A55" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".35" />
        {/* rim light from the lit orb, along the top edges */}
        <g className="th-rim" fill="none" stroke="#FFB566" strokeLinecap="round" opacity=".85">
          <path d="M136 106Q104 100 80 95" strokeWidth="3" />
          <path d="M140 104Q170 98 204 104Q236 111 258 122" strokeWidth="3" />
          <path d="M190 104Q180 88 168 80" strokeWidth="3" />
        </g>
        <path d={PALM} fill="url(#th-rim)" className="th-rim" />
      </g>
    </svg>
  );
}

/** The streak scene (~5 s), Disney-style motion kept plain like Duolingo's: the hand glides in with a small grey orb,
    winds up and tosses it; the orb spins up, flickers on like a bulb and swells into the MeditSkill orb as a big
    soft light blooms behind it (like the homepage video); the hand catches the light and lowers away. Then a white
    flame appears, the number rolls from the old streak to the new one, and the week row ticks today. */
function StreakScene({ from, to, week, t }: { from: number; to: number; week: Week; t: FxText }) {
  return (
    <>
      <span className="relative grid place-items-center">
        <span aria-hidden="true" className="relative grid size-40 place-items-center">
          {/* the big soft bloom, as in the homepage video */}
          <span className="absolute -inset-24 animate-[th-glow_1.3s_2.05s_cubic-bezier(.2,.7,.2,1)_backwards,orb-breathe_5s_3.4s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(255_196_140/.55),rgb(255_138_31/.32)_55%,rgb(245_124_0/.12)_80%,transparent)]" />
          <span className="absolute inset-0 animate-[ring-out_1.2s_2.15s_ease-out] rounded-full border-2 border-[#FFB566] opacity-0" />
          <Hand />
          {/* the orb: small and grey in the hand, tossed up, then lit from the centre like the logo */}
          <span className="th-orb absolute inset-0">
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_40%_35%,#F4F5F7_0%,#C9CDD5_40%,#8E949F_78%,#5F6570_100%)]" />
            <span className="th-lit absolute inset-0 rounded-full bg-[radial-gradient(circle,#FFF4E6_0%,#FFB566_38%,#FF8A1F_74%,#F57C00_100%)] shadow-[0_0_80px_-10px_#FF8319]" />
            <span className="absolute top-[14%] left-[22%] h-[16%] w-[26%] -rotate-[25deg] rounded-full bg-white/45 blur-[1px]" />
            <span className="absolute inset-0 grid place-items-center">
              <svg viewBox="0 0 24 24" className="size-[52%] animate-[flame-burst_0.8s_2.75s_cubic-bezier(.2,.7,.2,1.3)_backwards] overflow-visible">
                <g className="origin-bottom animate-[flame-flicker_1.6s_3.6s_ease-in-out_infinite] [transform-box:fill-box]">
                  <path d={FLAME} fill="#FFFAF2" />
                  <path d={FLAME_CORE} fill="#FFB566" />
                </g>
              </svg>
            </span>
          </span>
        </span>
      </span>

      {/* A p, not an h2: dark pages paint every h2 with the gradient text */}
      <p id="fx-title" className="grid justify-items-center text-[#FF9A2E]">
        <span className="sr-only">{to} </span>
        {/* Old number above the new one; the column slides up one line, then the number gives a small bump */}
        <span aria-hidden="true" className="block h-[1.1em] animate-[fx-fade_0.4s_2.95s_backwards,num-punch_0.4s_3.9s_ease-out] overflow-hidden font-display text-[clamp(96px,20vw,150px)] leading-[1.1] font-black tabular-nums">
          <span className="flex animate-[num-roll_0.7s_3.2s_cubic-bezier(.3,1.4,.5,1)_both] flex-col">
            <span>{from}</span>
            <span>{to}</span>
          </span>
        </span>
        <span className="fx-step -mt-1 text-[clamp(26px,4.5vw,36px)] leading-tight font-bold [--at:3.6s]">{t.streakTitle}</span>
      </p>

      <ol className="fx-step mt-4 flex gap-2 rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3.5 sm:gap-3 [--at:3.9s]">
        {week.map((d, i) => {
          const today = i === week.length - 1;
          return (
            <li key={i} className="grid justify-items-center gap-1.5">
              <span className={`text-xs ${today ? "font-bold text-[#FF9A2E]" : "text-soft"}`}>{d.label}</span>
              <span
                className={`grid size-8 place-items-center rounded-full text-sm font-black sm:size-9 ${d.on ? "bg-[#FF9A2E] text-white" : "bg-white/10"} ${today && d.on ? "fx-pop [--at:4.4s]" : ""}`}
              >
                {d.on && <Check />}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="fx-step text-base text-soft [--at:4.6s]">{t.keepGoing}</p>
    </>
  );
}

const ORB_GREY = "bg-[radial-gradient(circle_at_40%_35%,#F4F5F7_0%,#C9CDD5_40%,#8E949F_78%,#5F6570_100%)]";
const ORB_LIT = "bg-[radial-gradient(circle,#FFF4E6_0%,#FFB566_38%,#FF8A1F_74%,#F57C00_100%)]";

/** All three missions done (~3.3 s), plain like the streak scene: three grey orbs (one per mission) pop up in a row,
    light up orange one by one with a tick, then rush together into one big lit orb with a soft bloom; the
    message, the two bonus stars and the button follow. */
function DoneScene({ t }: { t: FxText }) {
  return (
    <>
      <span aria-hidden="true" className="relative grid h-40 w-72 place-items-center sm:h-48">
        <span className="absolute top-1/2 left-1/2 size-[26rem] -translate-1/2 animate-[th-glow_1.3s_1.9s_cubic-bezier(.2,.7,.2,1)_backwards] rounded-full bg-[radial-gradient(closest-side,rgb(255_196_140/.45),rgb(255_138_31/.28)_55%,transparent)]" />
        {[-1, 0, 1].map((k, i) => (
          <span key={k} className="dn-orb absolute grid size-16 place-items-center sm:size-20" style={{ "--x": `${k * 92}px`, "--i": i } as React.CSSProperties}>
            <span className={`absolute inset-0 rounded-full ${ORB_GREY}`} />
            <span className={`dn-lit absolute inset-0 rounded-full ${ORB_LIT} shadow-[0_0_30px_-6px_#FF8319]`} />
            <span className="dn-check relative grid size-full place-items-center text-white">
              <Check className="size-[50%]" />
            </span>
          </span>
        ))}
        <span className="absolute size-36 animate-[ring-out_1.2s_1.95s_ease-out] rounded-full border-2 border-[#FFB566] opacity-0 sm:size-44" />
        <span className={`dn-big absolute grid size-36 place-items-center rounded-full sm:size-44 ${ORB_LIT} shadow-[0_0_80px_-10px_#FF8319]`}>
          <span className="absolute top-[14%] left-[22%] h-[16%] w-[26%] -rotate-[25deg] rounded-full bg-white/45 blur-[1px]" />
          <span className="fx-pop grid size-full place-items-center text-white [--at:2.15s]">
            <Check className="size-[46%] drop-shadow-[0_2px_0_rgb(180_70_0/.45)]" />
          </span>
        </span>
      </span>
      <h2 id="fx-title" className="fx-step text-[clamp(36px,7vw,60px)] leading-tight font-bold [--at:2.25s]">{t.great}</h2>
      <p className="fx-step text-xl font-semibold [--at:2.45s]">{t.allDone}</p>
      <p className="flex items-center gap-2 font-display text-2xl font-bold text-[#FFC94D]" aria-label={t.bonus}>
        {[2.7, 2.85].map((at) => (
          <span key={at} aria-hidden="true" className="fx-pop text-3xl drop-shadow-[0_0_12px_#FF8319]" style={{ "--at": `${at}s` } as React.CSSProperties}>
            ★
          </span>
        ))}
        <span aria-hidden="true" className="fx-step [--at:3s]">{t.bonus}</span>
      </p>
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
      className={`fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-ink ${scene.kind === "streak" ? "backdrop:bg-[#0a0f2e]" : "backdrop:bg-[#070b24]/90 backdrop:backdrop-blur-md"}`}
    >
      {scene.kind !== "streak" && <Confetti at={scene.kind === "done" ? 1.9 : 2.1} />}
      <div className="relative grid min-h-full place-items-center content-center gap-4 p-6 text-center">
        {scene.kind === "streak" ? (
          <StreakScene from={scene.from} to={scene.to} week={week} t={t} />
        ) : scene.kind === "done" ? (
          <DoneScene t={t} />
        ) : (
          <>
            {/* The mystery badge pops up, flicks itself into the air like a coin and flips over and over; it lands
                face-on with a flash that reveals the badge earned, then the light opens. */}
            <span className="relative isolate mb-5 grid place-items-center [perspective:900px]">
              <span aria-hidden="true" className="absolute inset-0 -z-10 animate-[fx-fade_0.8s_2.15s_backwards]">
                <Rays />
              </span>
              <span aria-hidden="true" className="absolute inset-[15%] -z-10 animate-[ring-out_1.1s_2.1s_ease-out] rounded-full border-2 border-[#FFC94D] opacity-0" />
              <span aria-hidden="true" className="absolute -bottom-3 left-1/2 -z-10 h-4 w-28 -translate-x-1/2 animate-[coin-shadow_2.6s_backwards] rounded-[50%] bg-black/45 blur-[3px]" />
              <span className="relative animate-[coin-toss_2.6s_backwards]">
                <Badge id={scene.id} className="w-40 drop-shadow-[0_0_40px_rgb(255_131_25/.45)] sm:w-48" />
                <span aria-hidden="true" className="absolute inset-0 animate-[fx-hide_0.12s_2.05s_forwards]">
                  <Badge id="mystery" className="w-full" />
                </span>
                <span aria-hidden="true" className="absolute inset-[-10%] animate-[coin-flash_0.7s_2.05s_ease-out_backwards] rounded-full bg-[radial-gradient(closest-side,#fff,rgb(255_244_230/.6)_40%,transparent)] opacity-0" />
              </span>
            </span>
            <h2 id="fx-title" className="fx-step text-[clamp(32px,6vw,56px)] font-bold [--at:2.4s]">{t.newBadge}</h2>
            <p className="fx-step text-2xl font-semibold [--at:2.65s]">{scene.label}</p>
          </>
        )}
        <form method="dialog" className={`fx-step mt-4 ${scene.kind === "streak" ? "[--at:4.9s]" : scene.kind === "badge" ? "[--at:3s]" : "[--at:3.3s]"}`}>
          <button autoFocus className="btn-primary min-h-13 min-w-60 rounded-2xl text-lg shadow-[0_14px_40px_-12px_#FF8319]">{t.next}</button>
        </form>
      </div>
    </dialog>
  );
}
