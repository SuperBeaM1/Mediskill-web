"use client";

import { useRef, useState } from "react";

/** Featured clip: shows a still frame with a glowing play button; click plays it with sound and controls. */
export function PromoVideo({ src, title, tag, play }: { src: string; title: string; tag: string; play: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const start = () => {
    setPlaying(true);
    video.current!.currentTime = 0;
    video.current!.play().catch(() => setPlaying(false));
  };
  return (
    <div className="glow-card isolate rounded-[28px] bg-white/[0.04] p-1.5 shadow-[0_40px_120px_-40px_rgba(242,122,18,.55)]">
      <div className="group relative aspect-video overflow-hidden rounded-[22px] bg-black">
        {/* #t=: shows that frame as the still before playback starts. scale-[1.19] crops the sample clip's baked-in letterbox; dropped while playing so the controls stay in view */}
        <video ref={video} src={`${src}#t=8`} controls={playing} playsInline preload="metadata" onEnded={() => setPlaying(false)} className={`absolute inset-0 size-full object-cover transition-transform duration-500 ${playing ? "" : "scale-[1.19]"}`} />
        {!playing && (
          <button type="button" onClick={start} aria-label={`${play}: ${title}`} className="absolute inset-0 flex cursor-pointer flex-col justify-end bg-[linear-gradient(0deg,rgb(7_11_36/.85),rgb(7_11_36/.1)_55%,transparent)] p-4 text-left md:p-8">
            <span aria-hidden="true" className="absolute top-[40%] left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center sm:top-1/2 md:size-24">
              {[0, 1.2].map((d) => (
                <span key={d} className="absolute inset-0 animate-[ring-pulse_2.4s_ease-out_infinite] rounded-full border-2 border-[#FFBA77]" style={{ animationDelay: `${d}s` }} />
              ))}
              <span className="grid size-full place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFE9D2,#FDA85A_45%,#F27A12)] shadow-[0_0_50px_rgba(253,168,90,.7)] transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_80px_rgba(253,168,90,.95)]">
                <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-white md:size-10"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
              </span>
            </span>
            <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur md:text-[13px]">{tag}</span>
            <span className="mt-2 font-display text-base font-semibold text-white md:mt-3 md:text-3xl">{title}</span>
          </button>
        )}
      </div>
    </div>
  );
}
