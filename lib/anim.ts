"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./hooks";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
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
    if (!window.matchMedia("(min-width: 768px)").matches) return;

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
    });
    return () => ctx.revert();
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
    if (!window.matchMedia("(min-width: 768px)").matches) return;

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
    });
    return () => ctx.revert();
  }, [exit]);

  return ref;
}

/**
 * Scroll reveals: animates direct children marked [data-reveal].
 * Content is visible by default; GSAP sets initial state on mount only.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll("[data-reveal]");
      targets.forEach((t) => {
        gsap.fromTo(
          t,
          { y: 36, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: t, start: "top 88%", toggleActions: "play none none none" },
          },
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return ref;
}
