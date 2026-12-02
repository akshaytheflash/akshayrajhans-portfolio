"use client";

import { RESEARCH, WRITING } from "@/lib/data";
import { useFlythrough, useReveal } from "@/lib/anim";

export default function Research() {
  const flyRef = useFlythrough<HTMLElement>();
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section ref={flyRef} id="research" className="relative py-32 md:py-44" aria-label="Research interests">
      <div ref={revealRef} className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">
              03 / Research
            </p>
            <h2 data-reveal className="mt-6 font-display text-3xl font-medium leading-tight md:text-4xl">
              {RESEARCH.heading}
            </h2>
          </div>
          <p data-reveal className="max-w-[58ch] self-end text-sm leading-relaxed text-fog md:col-span-6 md:col-start-7">
            {RESEARCH.intro}
          </p>
        </div>

        <div className="mt-20 border-t border-bone/10">
          {RESEARCH.interests.map((r, i) => (
            <article
              key={r.title}
              data-reveal
              className="group grid gap-4 border-b border-bone/10 py-10 transition-colors duration-500 hover:bg-ink-2 md:grid-cols-12 md:gap-8 md:px-4"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-xs text-amber/90">R{i + 1}</span>
              </div>
              <h3 className="font-display text-xl font-medium text-bone transition-colors duration-300 group-hover:text-amber md:col-span-4 md:text-2xl">
                {r.title}
              </h3>
              <p className="max-w-[52ch] text-sm leading-relaxed text-fog md:col-span-5">{r.body}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog/90 md:col-span-2 md:pt-1 md:text-right">
                {r.evidence}
              </p>
            </article>
          ))}
        </div>

        <p data-reveal className="mt-8 max-w-[58ch] font-mono text-[11px] leading-relaxed text-fog/90">
          Every interest above is grounded in something already shipped — the projects section is the evidence base.
        </p>

        <a
          data-reveal
          data-cursor
          href={WRITING.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 flex flex-col gap-2 border-t border-bone/10 pt-6 transition-colors duration-300 hover:border-amber/30 sm:flex-row sm:items-end sm:justify-between"
        >
          <span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
              Writing
            </span>
            <span className="mt-2 block font-display text-xl font-medium text-bone transition-colors duration-300 group-hover:text-amber md:text-2xl">
              Practical security notes at {WRITING.outlet} ↗
            </span>
            <span className="mt-2 block max-w-[58ch] text-sm leading-relaxed text-fog">
              {WRITING.blurb}
            </span>
          </span>
          <span
            aria-hidden
            className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-fog/80 sm:block"
          >
            cyberheaven.eu
          </span>
        </a>
      </div>
    </section>
  );
}
