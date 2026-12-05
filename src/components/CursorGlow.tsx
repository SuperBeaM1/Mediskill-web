"use client";

import { useEffect, useRef } from "react";

/** A soft orange light that follows the mouse across the page. Mouse/pen only, and off when motion is reduced. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = ref.current!;
    const move = (e: PointerEvent) => {
      el.style.opacity = "1";
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 -mt-[300px] -ml-[300px] size-[600px] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.16),transparent)] opacity-0 transition-[opacity,transform] duration-300 ease-out"
    />
  );
}
