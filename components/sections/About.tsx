"use client";

import { ABOUT, IDENTITY } from "@/lib/data";
import { useFlythrough, useReveal } from "@/lib/anim";

export default function About() {
  const flyRef = useFlythrough<HTMLElement>();
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section ref={flyRef} id="about" className="relative py-32 md:py-44" aria-label="About">
      <div ref={revealRef} className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          {/* Left rail: identity */}
          <div className="md:col-span-4">
            <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">
              00 / About
            </p>
            <h2 data-reveal className="mt-6 font-display text-3xl font-medium leading-tight text-bone md:text-4xl">
              {ABOUT.heading}
            </h2>
            <p data-reveal className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
              {IDENTITY.name} · {IDENTITY.location}
            </p>
          </div>

          {/* Right: narrative */}
          <div className="md:col-span-7 md:col-start-6">
            {ABOUT.paragraphs.map((p, i) => (
              <p
                key={i}
                data-reveal
                className={`max-w-[62ch] leading-relaxed ${i === 0 ? "text-lg text-bone md:text-xl" : "mt-6 text-fog"}`}
              >
                {p}
              </p>
            ))}

            <dl className="mt-14 grid gap-px bg-bone/10 sm:grid-cols-2">
              {ABOUT.facts.map((f) => (
                <div key={f.label} data-reveal className="bg-ink p-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">{f.label}</dt>
                  <dd className="mt-2 text-sm text-bone">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
