import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, SITE_URL, IDENTITY } from "@/lib/data";
import ProjectArt from "@/components/ProjectArt";

export function projectMetadata(id: string): Metadata {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return { title: "Case study not found", robots: { index: false, follow: false } };

  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/work/${p.id}` },
    openGraph: {
      type: "article",
      title: `${p.name} — ${p.kind}`,
      description: p.summary,
      url: `/work/${p.id}`,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${p.name} — ${p.headline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} — ${p.kind}`,
      description: p.headline,
      images: ["/og.png"],
    },
  };
}

export default function ProjectCaseStudy({ id }: { id: string }) {
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.name,
    description: p.summary,
    abstract: p.detail,
    url: `${SITE_URL}/work/${p.id}`,
    codeRepository: p.source,
    programmingLanguage: p.stack.join(", "),
    author: {
      "@type": "Person",
      name: IDENTITY.name,
      url: IDENTITY.site,
    },
  };

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="mx-auto max-w-[1100px] px-6 pb-20 pt-28 md:px-10 md:pt-36">
        <Link
          href="/#work"
          data-cursor
          className="u-sweep inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fog hover:text-bone"
        >
          <span aria-hidden>←</span> All work
        </Link>

        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-mono text-xs text-amber/80">{p.index}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
            {p.kind} · {p.date}
          </p>
        </div>

        <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
          {p.name}
        </h1>
        <p className="mt-6 max-w-[32ch] font-display text-xl leading-snug text-bone/90 md:text-3xl">
          {p.headline}
        </p>
        <p className="mt-6 max-w-[68ch] text-base leading-relaxed text-fog">{p.summary}</p>

        <ProjectArt
          id={p.id}
          accent={p.accent}
          className="mt-12 w-full max-w-[680px] md:mt-16"
        />

        <div className="mt-16 grid gap-12 border-t border-bone/10 pt-12 md:grid-cols-[1fr_260px] md:gap-16">
          <section aria-labelledby="build-heading">
            <h2
              id="build-heading"
              className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber"
            >
              The build
            </h2>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-bone/85">{p.detail}</p>
          </section>

          <aside aria-label="Project details" className="space-y-8">
            <dl className="space-y-5">
              {p.metrics.map((m) => (
                <div key={m.label} className="border-t border-bone/10 pt-3">
                  <dd className="font-display text-2xl font-medium text-bone">{m.value}</dd>
                  <dt className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                    {m.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-sm bg-ink-3 px-2.5 py-1 font-mono text-[10px] text-fog"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {(p.live || p.source) && (
              <div className="flex flex-col gap-3 border-t border-bone/10 pt-5">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor
                    className="u-sweep self-start font-mono text-xs uppercase tracking-[0.15em] text-amber"
                  >
                    Open live ↗
                  </a>
                )}
                {p.source && (
                  <a
                    href={p.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor
                    className="u-sweep self-start font-mono text-xs uppercase tracking-[0.15em] text-fog hover:text-bone"
                  >
                    Source ↗
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>

        <nav aria-label="Project navigation" className="mt-20 border-t border-bone/10 pt-8">
          <Link
            href={`/work/${next.id}`}
            data-cursor
            className="group flex items-end justify-between gap-6"
          >
            <span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                Next case study · {next.index}
              </span>
              <span className="mt-2 block font-display text-2xl font-medium transition-colors duration-300 group-hover:text-amber md:text-4xl">
                {next.name}
              </span>
            </span>
            <span aria-hidden className="pb-1 text-2xl text-amber md:text-3xl">
              →
            </span>
          </Link>
        </nav>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
          <p>
            {IDENTITY.name} · {IDENTITY.location}
          </p>
          <div className="flex gap-5">
            <a href={`mailto:${IDENTITY.email}`} className="u-sweep hover:text-bone">
              Email
            </a>
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              className="u-sweep hover:text-bone"
            >
              GitHub ↗
            </a>
            <a
              href={IDENTITY.x}
              target="_blank"
              rel="noopener noreferrer"
              className="u-sweep hover:text-bone"
            >
              X ↗
            </a>
            <Link href="/" className="u-sweep hover:text-bone">
              Home
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
