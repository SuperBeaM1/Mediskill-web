"use client";

import { useEffect, useRef } from "react";

// /hero.mp4 is cut for this loop (built with ffmpeg from the source clip): 0–5.5s is the intro, then the 5.5–10s stretch
// plays forward and back again in reverse. The last frame sits one frame after LOOP_FROM, so jumping back there
// continues the picture with no visible seam. Keyframes every 6 frames (-g 6) keep that jump instant.
const LOOP_FROM = 5.5;

/** Hero background video: plays the intro once, then loops the forward-and-back stretch seamlessly. */
export function HeroVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    // Polled every frame and jumped just before the end: waiting for "ended" holds the last frame and pauses the video.
    let raf = 0;
    const tick = () => {
      if (v.duration && (v.ended || v.currentTime >= v.duration - 0.02)) {
        v.currentTime = LOOP_FROM;
        v.play().catch(() => {});
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video ref={ref} src="/hero.mp4" autoPlay muted playsInline preload="auto" className="absolute inset-0 size-full object-cover" />
    </div>
  );
}
