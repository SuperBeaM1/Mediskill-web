"use client";

/** Tilts toward the pointer and moves a soft light (--mx/--my, read by .glow-card) under it. Mouse/pen only, not touch. */
export function TiltCard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  // currentTarget, not a ref: pointerleave also fires while the card unmounts (switching to the sign-up tab), when a ref is already null
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
  };
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  };
  return (
    <div onPointerMove={move} onPointerLeave={leave} className={`transition-transform duration-300 ease-out ${className}`}>
      {children}
    </div>
  );
}
