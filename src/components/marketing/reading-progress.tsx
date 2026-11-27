"use client";

import { useEffect, useRef } from "react";

/**
 * Thin scroll-linked progress bar pinned above the sticky header on article pages.
 *
 * The bar grows in CSS on a scroll timeline (`.reading-progress` in globals.css),
 * so scrolling costs no script and no React render. The effect below is the
 * fallback for browsers without `animation-timeline: scroll()`: it writes the
 * transform straight onto the element, never through state. With reduced motion
 * neither runs, and the bar stays at its empty resting state.
 */
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline", "scroll()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div ref={barRef} className="reading-progress bg-brand h-full w-full origin-left" />
    </div>
  );
}
