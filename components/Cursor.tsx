"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/hooks";

/**
 * Custom cursor: precise dot + lagging ring.
 * Ring expands over interactive elements ([data-cursor] or a/button).
 * The ring is an SVG circle with `vector-effect: non-scaling-stroke`, so it
 * stays a crisp 1px line at any scale (no blur when enlarged), with
 * device-pixel snapping on the position. Solid bone stroke reads on both
 * dark page and amber-accented controls (e.g. the resume button).
 * Desktop / fine-pointer only. Disabled with reduced motion.
 */
export default function Cursor() {
  const fine = useMediaQuery("(pointer: fine)");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fine) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("cursor-hidden");

    const dot = dotRef.current!;
    const ring = ringRef.current!;

    let mx = -100, my = -100; // mouse
    let rx = -100, ry = -100; // ring (lerped)
    let scale = 1, targetScale = 1;
    let raf = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        rx = mx; ry = my;
      }
      const t = e.target as HTMLElement | null;
      const interactive = t?.closest("a, button, [data-cursor]");
      targetScale = interactive ? 2.4 : 1;
      kick();
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const tick = () => {
      raf = 0;
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      scale += (targetScale - scale) * 0.18;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      // snap to half-pixels for a crisp line, keep smooth lerp + scale
      const sx = Math.round(rx * 2) / 2;
      const sy = Math.round(ry * 2) / 2;
      ring.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%) scale(${scale})`;

      // Stop the loop once everything has settled; pointermove restarts it.
      const settled =
        Math.abs(mx - rx) < 0.1 &&
        Math.abs(my - ry) < 0.1 &&
        Math.abs(targetScale - scale) < 0.002;
      if (!settled) raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    kick();

    return () => {
      document.documentElement.classList.remove("cursor-hidden");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={dotRef}
        className="absolute h-1.5 w-1.5 rounded-full bg-amber opacity-0 transition-opacity duration-300 will-change-transform"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-10 w-10 opacity-0 transition-opacity duration-300 will-change-transform"
        style={{ transformOrigin: "50% 50%" }}
      >
        <svg className="block h-full w-full overflow-visible" viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="19" fill="none" stroke="#eceae4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}
