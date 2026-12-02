"use client";

import dynamic from "next/dynamic";
import { IDENTITY, HERO } from "@/lib/data";
import { useReducedMotion } from "@/lib/hooks";

const LiquidHero = dynamic(() => import("@/components/fx/LiquidHero"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden">
      {/* WebGL liquid layer + CSS fallback beneath it */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_35%,#1a1408_0%,#0a0a0c_70%)]" />
      {!reduced && (
        <div className="absolute inset-0">
          <LiquidHero />
        </div>
      )}

      {/* Atmospheric vignette + readable scrim under the type */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_50%,transparent_55%,rgba(10,10,12,0.9)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-20">
        <p className="fade-up mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-amber md:text-xs" style={{ animationDelay: "0.9s" }}>
          {HERO.kicker}
        </p>

        <h1 className="font-display leading-[0.95]">
          <span className="clip-reveal block overflow-hidden text-[13.5vw] font-semibold tracking-tight text-bone md:text-[9.5vw]">
            {IDENTITY.firstName}
          </span>
          <span className="clip-reveal-delay block overflow-hidden text-[13.5vw] font-semibold tracking-tight text-bone/45 md:text-[9.5vw]">
            {IDENTITY.lastName}
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="fade-up max-w-xl text-sm leading-relaxed text-fog md:text-base" style={{ animationDelay: "1.15s" }}>
            {HERO.statement}
          </p>

          <div className="fade-up flex items-center gap-4" style={{ animationDelay: "1.3s" }}>
            <a
              href="#work"
              data-cursor
              className="group inline-flex items-center gap-3 bg-amber px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              See the work
              <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
            </a>
            <a
              href={IDENTITY.resume}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="u-sweep font-mono text-xs uppercase tracking-[0.15em] text-bone/80 hover:text-amber"
            >
              Resume
            </a>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block" aria-hidden>
        <span className="block h-10 w-px animate-pulse bg-gradient-to-b from-transparent via-amber/60 to-transparent" />
      </div>
    </section>
  );
}
