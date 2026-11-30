"use client";

import { useState } from "react";
import { CONTACT, IDENTITY } from "@/lib/data";
import { useGenie, useReveal } from "@/lib/anim";

const CHANNELS = [
  { label: "Email", value: IDENTITY.email, href: `mailto:${IDENTITY.email}` },
  { label: "GitHub", value: IDENTITY.githubHandle, href: IDENTITY.github },
  { label: "LinkedIn", value: IDENTITY.linkedinHandle, href: IDENTITY.linkedin },
  { label: "LeetCode", value: IDENTITY.leetcodeHandle, href: IDENTITY.leetcode },
  { label: "Phone", value: IDENTITY.phone, href: IDENTITY.phoneHref },
];

export default function Contact() {
  const genieRef = useGenie<HTMLElement>(false);
  const revealRef = useReveal<HTMLDivElement>();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  };

  return (
    <section ref={genieRef} id="contact" className="relative pb-10 pt-32 md:pt-48" aria-label="Contact">
      <div ref={revealRef} className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">05 / Contact</p>

        <h2 data-reveal className="mt-8 max-w-[18ch] font-display text-[9vw] font-semibold leading-[1.02] tracking-tight md:text-[5.5vw]">
          {CONTACT.heading}
        </h2>

        <p data-reveal className="mt-8 max-w-[56ch] text-sm leading-relaxed text-fog md:text-base">
          {CONTACT.body}
        </p>

        <div className="mt-16 border-t border-bone/10">
          {CHANNELS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              data-cursor
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-4 border-b border-bone/10 py-6 transition-colors duration-300 hover:bg-ink-2 md:py-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">{c.label}</span>
              <span className="flex items-center gap-4 font-display text-lg font-medium text-bone transition-colors duration-300 group-hover:text-amber md:text-2xl">
                {c.value}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </span>
            </a>
          ))}
        </div>

        <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={IDENTITY.resume}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            className="bg-amber px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            Download resume
          </a>
          <button
            type="button"
            onClick={copyEmail}
            data-cursor
            className="border border-bone/20 px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-bone/80 transition-colors duration-300 hover:border-amber hover:text-amber"
          >
            {copied ? "Copied to clipboard" : "Copy email"}
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-28 flex flex-col gap-3 border-t border-bone/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-fog/70 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {IDENTITY.name}</p>
          <p>Full-stack systems · REST APIs · Cybersecurity</p>
          <p>{IDENTITY.location}</p>
        </footer>
      </div>
    </section>
  );
}
