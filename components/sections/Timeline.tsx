"use client";

import { useEffect, useRef } from "react";
import { TIMELINE, HONORS, STATS } from "@/lib/data";
import { useInView, prefersReducedMotion } from "@/lib/hooks";
import { useFlythrough, useReveal } from "@/lib/anim";

function CountUp({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.6);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el || !inView) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = prefersReducedMotion() ? 0 : 1600;
    const tick = (now: number) => {
      const p = dur === 0 ? 1 : Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      // Direct DOM write: no React render per frame.
      el.textContent = (value * eased).toFixed(decimals);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals]);

  return (
    <span ref={ref}>
      <span ref={textRef}>0</span>
      {suffix}
    </span>
  );
}

export default function Timeline() {
  const flyRef = useFlythrough<HTMLElement>();
  const revealRef = useReveal<HTMLDivElement>();
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    if (prefersReducedMotion()) {
      line.style.transform = "scaleY(1)";
      return;
    }
    line.style.transform = "scaleY(0)";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        line.style.transition = "transform 1.6s cubic-bezier(0.16,1,0.3,1)";
        line.style.transform = "scaleY(1)";
        io.disconnect();
      },
      { threshold: 0.1 },
    );
    io.observe(line.parentElement ?? line);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={flyRef} id="timeline" className="relative py-32 md:py-44" aria-label="Experience and education">
      <div ref={revealRef} className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Stats band */}
        <div className="grid grid-cols-2 gap-px bg-bone/10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} data-reveal className="bg-ink p-6 md:p-8">
              <p className="font-display text-3xl font-medium text-amber md:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">04 / Path</p>
            <h2 data-reveal className="mt-6 font-display text-3xl font-medium leading-tight md:text-4xl">
              The route so far.
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative md:col-span-7 md:col-start-6">
            <span aria-hidden className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-bone/10" />
            <span
              ref={lineRef}
              aria-hidden
              className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px origin-top bg-amber"
            />
            <ol className="space-y-14">
              {TIMELINE.map((t) => (
                <li key={t.role} data-reveal className="relative pl-10">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 ${
                      t.current ? "border-amber bg-amber/30" : "border-amber/60 bg-ink"
                    }`}
                  />
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber">{t.period}</p>
                  <h3 className="mt-2 font-display text-xl font-medium md:text-2xl">{t.role}</h3>
                  <p className="mt-1 text-sm text-fog">
                    {t.url ? (
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor
                        className="u-sweep text-fog transition-colors duration-300 hover:text-amber"
                      >
                        {t.org} ↗
                      </a>
                    ) : (
                      t.org
                    )}
                    {" · "}
                    {t.place}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {t.points.map((pt) => (
                      <li key={pt} className="max-w-[64ch] text-sm leading-relaxed text-bone/75">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Honors — even column counts so the grid never leaves a hole */}
        <div className="mt-24 grid gap-px bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
          {HONORS.map((h) => (
            <div key={h.id} data-reveal className="group bg-ink p-6 transition-colors duration-300 hover:bg-ink-2 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/90">{h.period}</p>
              <p className="mt-3 font-display text-lg font-medium transition-colors duration-300 group-hover:text-amber">
                {h.title}
              </p>
              <p className="mt-1 text-sm text-fog">{h.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
