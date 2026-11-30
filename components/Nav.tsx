"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

/**
 * Fixed chrome: monogram, section links, and a depth readout
 * (scroll progress written directly to DOM — no re-renders).
 */
export default function Nav() {
  const depthRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (depthRef.current) depthRef.current.textContent = p.toFixed(3);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 40);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-ink/70 backdrop-blur-md" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
          <a
            href="#top"
            data-cursor
            className="font-mono text-xs tracking-[0.3em] text-bone/80 hover:text-amber"
            aria-label="Back to top"
          >
            AR/
          </a>
          <nav className="flex items-center gap-5 md:gap-8" aria-label="Sections">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className="u-sweep font-mono text-[11px] uppercase tracking-[0.18em] text-fog hover:text-bone"
              >
                <span className="mr-1.5 hidden text-amber/60 md:inline">
                  0{i + 1}
                </span>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <span
          ref={barRef}
          aria-hidden
          className="block h-px origin-left scale-x-0 bg-amber/70"
        />
      </header>

      {/* Fixed meta chrome */}
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-5 left-6 z-40 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-fog/70 md:left-10 md:block"
      >
        depth&nbsp;
        <span ref={depthRef} className="text-amber/80">0.000</span>
      </div>
    </>
  );
}
