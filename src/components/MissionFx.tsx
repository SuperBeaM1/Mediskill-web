"use client";

import { useEffect, useRef, useState } from "react";

export type FxText = { great: string; allDone: string; bonus: string; streak: string; newBadge: string; next: string };
type Scene = { kind: "done" } | { kind: "badge"; label: string };
type Props = { childId: string; day: string; done: string[]; badges: { id: string; label: string }[]; t: FxText };

/** Missions page celebrations, Duolingo style. Compares what this device last saw (localStorage) with now:
    a newly ticked mission pops and throws a star at the "stars today" tile; all 3 done plays the mascot scene;
    a new badge gets its own reveal. The first visit on a device only records, so nothing old is celebrated. */
export function MissionFx({ childId, day, done, badges, t }: Props) {
  const [scenes, setScenes] = useState<Scene[]>([]);

  useEffect(() => {
    const key = `meditskill:missions-seen:${childId}`;
    let prev: { day: string; done: string[]; badges: string[] } | null = null;
    try {
      prev = JSON.parse(localStorage.getItem(key) ?? "null");
    } catch {
      return;
    }
    const before = prev?.day === day ? prev.done : [];
    const fresh = prev ? done.filter((c) => !before.includes(c)) : [];
    const queue: Scene[] = [];
    if (prev && fresh.length && done.length === 3) queue.push({ kind: "done" });
    if (prev) for (const b of badges) if (!prev.badges.includes(b.id)) queue.push({ kind: "badge", label: b.label });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Saved inside the timers, not right away: React's dev double-run of effects would otherwise see "nothing new".
    const save = () => {
      try {
        localStorage.setItem(key, JSON.stringify({ day, done, badges: badges.map((b) => b.id) }));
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
  }, [childId, day, done, badges]);

  const scene = scenes[0];
  if (!scene) return null;
  return <Celebration key={scenes.length} scene={scene} t={t} onClose={() => setScenes((s) => s.slice(1))} />;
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

function Celebration({ scene, t, onClose }: { scene: Scene; t: FxText; onClose: () => void }) {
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
      <Confetti />
      <div className="relative grid min-h-full place-items-center content-center gap-4 p-6 text-center">
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-[520px] -translate-1/2 animate-[orbit_18s_linear_infinite] rounded-full bg-[repeating-conic-gradient(rgb(255_201_77/.10)_0_10deg,transparent_10deg_30deg)]" />
        {scene.kind === "done" ? (
          <>
            <Mascot />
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
            <span className="relative mb-6 grid size-44 place-items-center">
              <span aria-hidden="true" className="absolute inset-0 animate-[ring-pulse_1.6s_ease-out_infinite] rounded-full border-2 border-[#FFC94D]" />
              <span className="grid size-40 animate-[badge-spin_1.4s_cubic-bezier(.2,.7,.2,1)_backwards] place-items-center rounded-full bg-[radial-gradient(circle,#FFE9D2_0%,#FDA85A_55%,#F27A12_100%)] text-7xl text-[#2a1600] shadow-[0_0_70px_-6px_#FF8319]" aria-hidden="true">★</span>
            </span>
            <h2 id="fx-title" className="fx-step text-[clamp(32px,6vw,56px)] font-bold [--at:1s]">{t.newBadge}</h2>
            <p className="fx-step text-2xl font-semibold [--at:1.3s]">{scene.label}</p>
          </>
        )}
        <form method="dialog" className="fx-step mt-4 [--at:3s]">
          <button autoFocus className="btn-primary min-w-52 text-lg">{t.next}</button>
        </form>
      </div>
    </dialog>
  );
}
