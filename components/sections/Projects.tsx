"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { PROJECTS, type Project } from "@/lib/data";
import { useReveal } from "@/lib/anim";
import ProjectArt from "@/components/ProjectArt";

const Tunnel = dynamic(() => import("@/components/fx/Tunnel"), { ssr: false });

function Links({ live, source }: { live?: string; source?: string }) {
  return (
    <div className="relative z-10 flex gap-5">
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          className="u-sweep font-mono text-xs uppercase tracking-[0.15em] text-amber"
        >
          Open live ↗
        </a>
      )}
      {source && (
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          className="u-sweep font-mono text-xs uppercase tracking-[0.15em] text-fog hover:text-bone"
        >
          Source ↗
        </a>
      )}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="rounded-sm bg-ink-3 px-2.5 py-1 font-mono text-[10px] text-fog">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Eyebrow({ p }: { p: Project }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p className="font-mono text-xs text-amber/80">{p.index}</p>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
        {p.kind} · {p.date}
      </p>
    </div>
  );
}

/** Project name doubles as the case-study link; the ::after overlay makes the
 *  whole card clickable while the live/source links sit above it. */
function Title({ p, size }: { p: Project; size: "lg" | "sm" }) {
  return (
    <h3
      className={
        size === "lg"
          ? "mt-5 font-display text-4xl font-semibold tracking-tight md:text-6xl lg:text-7xl"
          : "mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl"
      }
    >
      <Link
        href={`/work/${p.id}`}
        data-cursor
        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-4"
      >
        {p.name}
        <span
          aria-hidden
          className="ml-3 inline-block align-middle text-[0.42em] text-amber/40 transition-colors duration-300 group-hover:text-amber"
        >
          ↗
        </span>
      </Link>
    </h3>
  );
}

/** The largest card: one project gets the full width and the loudest type. */
function Featured({ p }: { p: Project }) {
  return (
    <article
      data-reveal
      className="group relative overflow-hidden border border-bone/10 bg-ink-2 transition-colors duration-500 hover:border-amber/30"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full opacity-[0.10] blur-3xl transition-opacity duration-700 group-hover:opacity-20 md:-right-16"
        style={{ background: `radial-gradient(circle, ${p.accent}, transparent 65%)` }}
      />
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-amber/70 via-amber/30 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
      />

      <div className="relative p-7 md:p-12">
        <Eyebrow p={p} />

        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
          <div>
            <Title p={p} size="lg" />
            <p className="mt-6 max-w-[24ch] font-display text-xl leading-snug text-bone/90 md:max-w-[34ch] md:text-3xl">
              {p.headline}
            </p>
            <p className="mt-5 max-w-[62ch] text-sm leading-relaxed text-fog md:text-base">
              {p.summary}
            </p>
            <Link
              href={`/work/${p.id}`}
              data-cursor
              className="relative z-10 mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber"
            >
              Read the case study <span aria-hidden>→</span>
            </Link>
          </div>

          <ProjectArt
            id={p.id}
            accent={p.accent}
            className="w-full max-w-[440px] opacity-90 lg:justify-self-end"
          />
        </div>

        <div className="mt-10 grid gap-8 border-t border-bone/10 pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <dl className="grid grid-cols-3 gap-4">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dd className="font-display text-xl font-medium text-bone md:text-3xl">{m.value}</dd>
                <dt className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                  {m.label}
                </dt>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-4 md:items-end">
            <Stack items={p.stack} />
            <Links live={p.live} source={p.source} />
          </div>
        </div>
      </div>
    </article>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <article
      data-reveal
      className="group relative flex flex-col justify-between overflow-hidden border border-bone/10 bg-ink-2 p-6 transition-colors duration-500 hover:border-amber/30 md:p-8"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-amber/70 via-amber/30 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
      />
      <div>
        <Eyebrow p={p} />
        <Title p={p} size="sm" />
        <p className="mt-4 font-display text-base leading-snug text-bone/90 md:text-lg">{p.headline}</p>
        <p className="mt-4 text-sm leading-relaxed text-fog">{p.summary}</p>

        <ProjectArt id={p.id} accent={p.accent} className="mt-6 w-full max-w-[360px] opacity-90" />
      </div>

      <div>
        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-bone/10 pt-4">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-fog">{m.label}</dt>
              <dd className="mt-1 font-display text-base font-medium text-bone md:text-lg">{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <Stack items={p.stack} />
          <Links live={p.live} source={p.source} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const revealRef = useReveal<HTMLDivElement>();

  const featured = PROJECTS.find((p) => p.id === "kinetic-forge") ?? PROJECTS[0];
  const rest = PROJECTS.filter((p) => p.id !== featured.id);

  return (
    <section aria-label="Projects">
      {/* Hyperspace transition into the work */}
      <Tunnel label="approaching work —" />

      {/* The anchor lives on the content, not the tunnel, so #work lands on the
          heading instead of an empty transition screen. */}
      <div id="work" className="scroll-mt-20 py-24 md:py-36">
        <div ref={revealRef} className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">
                02 / Work
              </p>
              <h2 data-reveal className="mt-6 max-w-[18ch] font-display text-3xl font-medium tracking-tight md:text-5xl">
                {PROJECTS.length} systems, zero filler.
              </h2>
            </div>
            <p data-reveal className="max-w-[34ch] font-mono text-[11px] leading-relaxed uppercase tracking-[0.15em] text-fog">
              Selected builds — retrieval, CAD, recon, cryptography, product.
            </p>
          </div>

          <div className="mt-14 md:mt-16">
            <Featured p={featured} />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {rest.map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
