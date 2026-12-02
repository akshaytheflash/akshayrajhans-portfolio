"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./hooks";

declare global {
  interface Window {
    __revealInit?: boolean;
  }
}

const DESKTOP = "(min-width: 768px)";

/**
 * GSAP is only used for the two scroll-scrubbed 3D moments. It is loaded after
 * first paint so it never sits on the critical path.
 */
async function loadGsap() {
  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
}

/**
 * 3D flythrough: section tilts back and settles as it enters the viewport.
 * Desktop only, transform-only, scrubbed — no layout thrashing.
 */
export function useFlythrough<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia(DESKTOP).matches) return;

    let disposed = false;
    let revert: (() => void) | undefined;

    const id = window.setTimeout(async () => {
      const { gsap } = await loadGsap();
      if (disposed) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { rotationX: 5, y: 90, scale: 0.97, transformPerspective: 1400, transformOrigin: "center bottom" },
          {
            rotationX: 0,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: 0.5 },
          },
        );
      }, el);
      revert = () => ctx.revert();
    }, 200);

    return () => {
      disposed = true;
      window.clearTimeout(id);
      revert?.();
    };
  }, []);

  return ref;
}

/**
 * Genie scroll: content pinches/compresses while leaving the viewport.
 * Used sparingly on transition moments.
 */
export function useGenie<T extends HTMLElement>(exit = true) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia(DESKTOP).matches) return;

    let disposed = false;
    let revert: (() => void) | undefined;

    const id = window.setTimeout(async () => {
      const { gsap } = await loadGsap();
      if (disposed) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { scaleY: 0.94, scaleX: 0.985, transformOrigin: "center top" },
          {
            scaleY: 1,
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: 0.5 },
          },
        );
        if (exit) {
          gsap.fromTo(
            el,
            { scaleY: 1, scaleX: 1 },
            {
              scaleY: 0.9,
              scaleX: 0.97,
              transformOrigin: "center bottom",
              ease: "none",
              scrollTrigger: { trigger: el, start: "center center", end: "bottom top", scrub: 0.5 },
            },
          );
        }
      }, el);
      revert = () => ctx.revert();
    }, 200);

    return () => {
      disposed = true;
      window.clearTimeout(id);
      revert?.();
    };
  }, [exit]);

  return ref;
}

/**
 * Scroll reveals via IntersectionObserver + CSS transitions.
 * Opacity (not visibility) keeps every section in the accessibility tree, so
 * screen readers and keyboard users can reach content that has not scrolled in
 * yet. The initial hidden state comes from the `.js` class that the inline
 * bootstrap script adds before paint, which avoids a flash of visible content.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    window.__revealInit = true;

    const targets = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const showAll = () => targets.forEach((t) => t.classList.add("is-in"));

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      showAll();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return ref;
}
