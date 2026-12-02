"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { IDENTITY } from "@/lib/data";

const LINKS = [
  { id: "about", href: "#about", label: "About", n: "00" },
  { id: "skills", href: "#skills", label: "Stack", n: "01" },
  { id: "work", href: "#work", label: "Work", n: "02" },
  { id: "research", href: "#research", label: "Research", n: "03" },
  { id: "timeline", href: "#timeline", label: "Path", n: "04" },
  { id: "contact", href: "#contact", label: "Contact", n: "05" },
];

/**
 * Fixed chrome: monogram, section links, a mobile menu, and a depth readout
 * (scroll progress written directly to DOM — no re-renders).
 */
export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const depthRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers which path it was opened on, so a navigation closes it
  // without an effect that would set state during render.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [activeSection, setActiveSection] = useState("");
  const active = isHome ? activeSection : "work";

  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`);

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

  // Active section — only meaningful on the one-pager.
  useEffect(() => {
    if (!isHome) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  // Menu: lock scroll, close on Escape, trap Tab, and hand focus back to the
  // trigger. Navigation closes it because `open` is derived from the pathname
  // the menu was opened on.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const restoreFocus = () => {
      requestAnimationFrame(() => menuButtonRef.current?.focus({ preventScroll: true }));
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        restoreFocus();
        return;
      }
      if (e.key !== "Tab") return;

      const root = overlayRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (e.shiftKey && (current === first || !root.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !root.contains(current))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeMenu = () => {
    setOpenAt(null);
    requestAnimationFrame(() => menuButtonRef.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-ink/70 backdrop-blur-md" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
          <a
            href={hrefFor("#top")}
            data-cursor
            className="relative font-mono text-xs tracking-[0.3em] text-bone/80 before:absolute before:-inset-x-3 before:-inset-y-4 before:content-[''] hover:text-amber"
            aria-label="Back to top"
          >
            AR/
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Sections">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={hrefFor(l.href)}
                aria-current={active === l.id ? "location" : undefined}
                className={`u-sweep font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  active === l.id ? "text-amber" : "text-fog hover:text-bone"
                }`}
              >
                <span
                  className={`mr-1.5 ${
                    active === l.id ? "text-amber/80" : "text-amber/70"
                  }`}
                >
                  {l.n}
                </span>
                {l.label}
              </a>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpenAt(pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex min-h-[44px] items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/80 lg:hidden"
          >
            Menu
            <span aria-hidden className="flex flex-col gap-[3px]">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
          </button>
        </div>
        <span
          ref={barRef}
          aria-hidden
          className="block h-px origin-left scale-x-0 bg-amber/70"
        />
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site sections"
          className="fixed inset-0 z-[70] lg:hidden"
        >
          <div className="absolute inset-0 bg-ink" aria-hidden />
          <div className="relative flex h-full flex-col px-6 pb-10 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.3em] text-bone/80">
                AR/
              </span>
              <button
                type="button"
                autoFocus
                onClick={closeMenu}
                className="-mr-2 flex min-h-[44px] items-center gap-2 px-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/80"
                aria-label="Close menu"
              >
                Close
                <span aria-hidden className="text-sm leading-none">✕</span>
              </button>
            </div>

            <nav aria-label="Sections" className="mt-12 flex flex-col">
              {LINKS.map((l) => (
                <a
                  key={l.id}
                  href={hrefFor(l.href)}
                  onClick={() => setOpenAt(null)}
                  aria-current={active === l.id ? "location" : undefined}
                  className="flex items-baseline justify-between border-b border-bone/10 py-4"
                >
                  <span
                    className={`font-display text-3xl font-medium ${
                      active === l.id ? "text-amber" : "text-bone"
                    }`}
                  >
                    {l.label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-fog">
                    {l.n}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-10">
              <a
                href={IDENTITY.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink"
              >
                Resume ↗
              </a>
            </div>

            <p className="mt-auto font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
              {IDENTITY.location} · Open to opportunities
            </p>
          </div>
        </div>
      )}

      {/* Fixed meta chrome */}
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-5 left-6 z-40 hidden rounded-full border border-bone/10 bg-ink/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-fog/90 backdrop-blur md:left-10 md:block"
      >
        depth&nbsp;
        <span ref={depthRef} className="text-amber/80">0.000</span>
      </div>
    </>
  );
}
