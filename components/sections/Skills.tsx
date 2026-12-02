"use client";

import { useEffect, useRef, useState } from "react";
import { SKILL_RINGS } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { useReveal } from "@/lib/anim";

const ALL = SKILL_RINGS.flatMap((g) => g.items.map((name) => ({ name, category: g.category })));

const DISCIPLINE_COUNT =
  ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][
    SKILL_RINGS.length
  ] ?? String(SKILL_RINGS.length);

/**
 * Non-interactive rotation hint that sits right above the wheel: two long
 * curved arrows that sweep from the top-center outward and upward, with open
 * chevron heads at the outer ends pointing up-and-out. Reads as "this spins"
 * without a word. Purely decorative (aria-hidden).
 */
function LongCurvedArrows({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 80" fill="none" className={className} aria-hidden>
      <defs>
        <marker
          id="spin-head"
          markerWidth="12"
          markerHeight="12"
          refX="8.5"
          refY="6"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path
            d="M2 2 L9 6 L2 10"
            fill="none"
            stroke="#E8A33D"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>
      <path
        d="M160 74 C 118 74 66 66 24 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        markerEnd="url(#spin-head)"
      />
      <path
        d="M160 74 C 202 74 254 66 296 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        markerEnd="url(#spin-head)"
      />
    </svg>
  );
}

/**
 * 3D cylinder carousel: every technology sits on the wall of a cylinder.
 * Drag, touch, or scroll the page to spin it. The front-facing item is live.
 */
export default function Skills() {
  const revealRef = useReveal<HTMLDivElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const radiusRef = useRef(320);
  const angleRef = useRef(0);
  const velRef = useRef(0.05);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const inView = useRef(false);
  const lastScrollY = useRef(0);

  const n = ALL.length;

  // Two-row cylinder: 38 wide chips on a single ring would overlap.
  // Splitting into two horizontal rows roughly doubles arc spacing so
  // labels stay readable. per-row angular step < single-row density.
  const rows = n >= 8 ? 2 : 1;
  const perRow = Math.ceil(n / rows);
  const step = 360 / perRow; // angular spacing within each row (°)
  const rowGap = 34; // vertical separation between the two rows (px)

  // generous horizontal radius for label spacing
  const radiusFor = (width: number) =>
    Math.max(190, Math.min(width * 0.34, 560));

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;

    // two-row cylinder helpers (stable scalars, defined once per effect)
    const rowOf = (i: number) => (rows === 1 ? 0 : i < perRow ? 0 : 1);
    const jOf = (i: number) => (rows === 1 ? i : i % perRow);
    const baseAngle = (i: number) => jOf(i) * step;
    const yOffOf = (i: number) => (rows === 1 ? 0 : rowOf(i) === 0 ? -rowGap : rowGap);

    // Position every chip from its depth on the cylinder.
    // depth = cos(theta): 1 = front (big, opaque, readable),
    // -1 = back (small, faint, not readable). All chips stay visible.
    // Positions snap to whole pixels and styles are only written when a value
    // actually changes, so idle frames do zero work and text stays crisp
    // (no permanently-promoted, bitmap-scaled compositor layers).
    const px = new Float64Array(n).fill(NaN);
    const py = new Float64Array(n).fill(NaN);
    const ps = new Float64Array(n).fill(NaN);
    const po = new Float64Array(n).fill(NaN);
    const pz = new Int32Array(n).fill(NaN);

    const position = () => {
      const r = radiusRef.current;
      const a = angleRef.current;
      let best = 0;
      let bestDepth = -2;
      for (let i = 0; i < n; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const theta = (baseAngle(i) + a) * (Math.PI / 180);
        const depth = Math.cos(theta); // 1 front .. -1 back
        const x = Math.round(Math.sin(theta) * r);
        const y = Math.round(yOffOf(i));
        const t = (depth + 1) / 2; // 0 back .. 1 front
        const scale = 0.55 + t * 0.6; // 0.55 .. 1.15
        const op = 0.14 + t * 0.86; // 0.14 .. 1
        if (x !== px[i] || y !== py[i]) {
          el.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale.toFixed(3)})`;
          px[i] = x;
          py[i] = y;
          ps[i] = scale;
        } else if (scale !== ps[i]) {
          el.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale.toFixed(3)})`;
          ps[i] = scale;
        }
        if (op !== po[i]) {
          el.style.opacity = op.toFixed(3);
          po[i] = op;
        }
        const z = 200 + Math.round(depth * 100);
        if (z !== pz[i]) {
          el.style.zIndex = String(z);
          pz[i] = z;
        }
        if (depth > bestDepth) {
          bestDepth = depth;
          best = i;
        }
      }
      if (best !== activeRef.current) {
        activeRef.current = best;
        setActive(best);
      }
    };

    const layout = () => {
      const w = stage.clientWidth;
      radiusRef.current = radiusFor(w);
      position();
    };
    layout();
    window.addEventListener("resize", layout, { passive: true });

    // ---- interaction ----
    const onDown = (e: PointerEvent) => {
      dragging.current = true;
      lastX.current = e.clientX;
      stage.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - lastX.current;
      lastX.current = e.clientX;
      velRef.current = dx * 0.22;
      angleRef.current += dx * 0.22;
    };
    const onUp = () => {
      dragging.current = false;
    };

    // While the stage has keyboard focus, stop the idle spin so the live
    // "currently front" label stays put long enough to be read.
    let focused = false;
    const onFocus = () => {
      focused = true;
    };
    const onBlur = () => {
      focused = false;
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY.current;
      lastScrollY.current = window.scrollY;
      if (inView.current && !dragging.current && !prefersReducedMotion()) {
        velRef.current += dy * 0.004;
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      angleRef.current += dir * step * 0.5;
      velRef.current = dir * 10;
    };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("keydown", onKey);
    stage.addEventListener("focus", onFocus);
    stage.addEventListener("blur", onBlur);
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(([en]) => {
      inView.current = en.isIntersecting;
    }, { threshold: 0.1 });
    io.observe(stage);

    // ---- render loop ----
    const reduced = prefersReducedMotion();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView.current) return;

      if (!dragging.current) {
        angleRef.current += velRef.current;
        velRef.current *= 0.94;
        if (!reduced && !focused) velRef.current += (0.05 - velRef.current) * 0.02; // ease to idle spin
      }

      position();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("keydown", onKey);
      stage.removeEventListener("focus", onFocus);
      stage.removeEventListener("blur", onBlur);
    };
  }, [n, step, rows, perRow, rowGap]);

  const activeItem = ALL[active];

  return (
    <section id="skills" className="relative overflow-hidden py-32 md:py-40" aria-label="Skills and technologies">
      <div ref={revealRef} className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">01 / Stack</p>
            <h2 data-reveal className="mt-6 font-display text-3xl font-medium md:text-4xl">
              Tools on a wheel.
            </h2>
          </div>
          <p id="skills-help" data-reveal className="max-w-[46ch] text-sm leading-relaxed text-fog">
            {n} technologies across {DISCIPLINE_COUNT} disciplines. Drag the cylinder, use the arrow keys, or just keep scrolling — it listens either way.
          </p>
        </div>
      </div>

      {/* Cylinder stage */}
      <div className="mt-10">
        <div
          ref={stageRef}
          data-cursor
          className="skills-stage relative h-[480px] touch-pan-y select-none outline-offset-4 focus-visible:outline focus-visible:outline-amber md:h-[560px]"
          role="group"
          aria-roledescription="carousel"
          aria-describedby="skills-help"
          aria-label={`Technology carousel. Currently front: ${activeItem.name} (${activeItem.category})`}
          tabIndex={0}
        >
        {/* rotation hint: long curved arrows sitting right above the wheel */}
        <div className="pointer-events-none absolute left-1/2 top-[54px] z-[500] -translate-x-1/2 text-fog/85" aria-hidden>
          <LongCurvedArrows className="h-auto w-[min(64vw,300px)]" />
        </div>
        <div
          ref={ringRef}
          className="absolute left-1/2 top-1/2 h-0 w-0"
        >
          {ALL.map((item, i) => (
            <span
              key={item.name}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={`absolute flex max-w-[160px] items-center justify-center rounded-sm bg-ink-2/90 px-3 py-2 text-center text-[13px] leading-tight tracking-wide shadow-[0_0_30px_rgba(0,0,0,0.5)] ${
                i === active ? "text-amber" : "text-bone/75"
              }`}
            >
              {item.name}
            </span>
          ))}
        </div>

        {/* Center readout */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-center">
          <p className="font-display text-lg font-medium text-bone/90 md:text-xl">{activeItem.category}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-fog">
            {String(active + 1).padStart(2, "0")} / {n}
          </p>
        </div>
        </div>

        {/* Complete list for assistive tech — the visual wheel only announces
            the front item, so keep the full inventory available as text. */}
        <ul className="sr-only">
          {SKILL_RINGS.map((g) => (
            <li key={g.category}>
              {g.category}: {g.items.join(", ")}
            </li>
          ))}
        </ul>
      </div>

      <p className="pb-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-fog/85">
        {SKILL_RINGS.map((g) => g.category).join(" · ")}
      </p>
    </section>
  );
}
