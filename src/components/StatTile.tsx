"use client";

import { useEffect, useRef, useState } from "react";

const SPARKS = [0, 45, 90, 135, 180, 225, 270, 315];

type Props = {
  value: number;
  label: string;
  /** Server-rendered icon (flame or star) */
  icon: React.ReactNode;
  /** The streak tile: flickers when lit, grey when today's mission isn't done yet */
  flame?: boolean;
  lit?: boolean;
  /** Small line under the label, e.g. "do a mission to keep the streak" */
  note?: string;
  /** partyId (the learner) + day: once per learner per day, the first time the lit streak is seen, play a flame burst, sparks and "+1" */
  /** data-fx hook so <MissionFx> can find this tile (the flying star lands on "stars-today") */
  fx?: string;
  partyId?: string;
  day?: string;
};

/** Mission stat tile, Duolingo style: the number counts up when it scrolls into view, then bumps; the icon reacts. */
export function StatTile({ value, label, icon, flame, lit = value > 0, note, fx, partyId, day }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLElement>(null);
  const ico = useRef<HTMLSpanElement>(null);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    const el = box.current;
    const out = num.current;
    if (!el || !out || value === 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Text set directly (not state): the server HTML already shows the real value for no-JS readers.
    out.textContent = "0";
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now() + 450;
      const dur = Math.min(1600, 500 + value * 60);
      const step = (t: number) => {
        const p = Math.min(Math.max((t - t0) / dur, 0), 1);
        out.textContent = String(Math.round(value * (1 - (1 - p) ** 3)));
        if (p < 1) return void (raf = requestAnimationFrame(step));
        out.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1.4)" });
        if (!flame) ico.current?.animate([{ transform: "rotate(0) scale(1)" }, { transform: "rotate(144deg) scale(1.35)" }, { transform: "rotate(216deg) scale(1)" }], { duration: 800, easing: "ease-out" });
        if (partyId && day && lit) {
          const key = `meditskill:streak-party:${partyId}`;
          try {
            if (localStorage.getItem(key) === day) return;
            localStorage.setItem(key, day);
          } catch {
            return;
          }
          setBurst(true);
        }
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, flame, lit, partyId, day]);

  const hot = flame && lit;
  return (
    <div
      ref={box}
      data-fx={fx}
      className={`group relative grid justify-items-center gap-2 rounded-3xl border px-3 py-6 text-center transition duration-300 hover:-translate-y-1 sm:py-8 ${hot ? "border-[#FDA85A]/60 bg-[linear-gradient(180deg,rgb(255_131_25/.18),rgb(255_255_255/.03))] shadow-[0_24px_60px_-26px_rgba(255,131,25,.95)]" : "border-line bg-surface shadow-[0_24px_60px_-34px_rgba(255,131,25,.7)] hover:border-[#FDA85A]/50"}`}
    >
      <span className={`relative isolate grid size-14 place-items-center rounded-2xl transition group-hover:scale-110 ${flame ? "bg-[#FDA85A]/10" : "bg-[#FFC94D]/10"}`}>
        {hot && <span aria-hidden="true" className="absolute -inset-3 -z-10 animate-[orb-breathe_2.4s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(255_131_25/.55),transparent)] blur-md" />}
        <span className={burst ? "animate-[flame-burst_0.9s_cubic-bezier(.2,.7,.2,1.3)]" : ""}>
          <span ref={ico} className={`block ${flame ? (lit ? "origin-bottom animate-[flame-flicker_1.4s_ease-in-out_infinite]" : "opacity-40 grayscale") : value ? "" : "opacity-40 grayscale"}`}>
            {icon}
          </span>
        </span>
        {burst && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0">
            <span className="absolute inset-0 animate-[ring-out_1s_ease-out_forwards] rounded-full border-2 border-[#FFC94D]" />
            <span className="absolute inset-0 animate-[ring-out_1s_0.2s_ease-out_forwards] rounded-full border-2 border-[#FF8319] opacity-0" />
            {SPARKS.map((deg) => (
              <span
                key={deg}
                className="absolute top-1/2 left-1/2 -mt-1 -ml-1 size-2 animate-[spark-fly_0.8s_0.1s_ease-out_forwards] rounded-full bg-[#FFC94D] opacity-0 shadow-[0_0_8px_#FF8319]"
                style={{ "--dx": `${Math.round(Math.cos((deg * Math.PI) / 180) * 46)}px`, "--dy": `${Math.round(Math.sin((deg * Math.PI) / 180) * 46)}px` } as React.CSSProperties}
              />
            ))}
            <span className="absolute -top-2 left-full animate-[float-up_1.8s_0.3s_ease-out_forwards] font-display text-xl font-bold text-[#FFC94D] opacity-0 drop-shadow-[0_0_10px_#FF8319]">+1</span>
          </span>
        )}
      </span>
      <b ref={num} className="text-gradient inline-block font-display text-[clamp(34px,6vw,64px)] leading-none font-bold tabular-nums">
        {value}
      </b>
      <span className="hint">{label}</span>
      {note && <span className="text-xs font-medium text-[#FDA85A]">{note}</span>}
    </div>
  );
}
