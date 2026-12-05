"use client";

import { useEffect } from "react";

/** Adds `is-in` to every `.reveal` / `.reveal-group` once it scrolls into view, which plays the fade-up in globals.css. Renders nothing. */
export function RevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-group");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
