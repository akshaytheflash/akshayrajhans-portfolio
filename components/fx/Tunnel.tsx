"use client";

import { useEffect, useRef } from "react";
import { isLowPower, prefersReducedMotion } from "@/lib/hooks";

type Star = { sx: number; sy: number; z: number };

/**
 * Hyperspace tunnel: star streaks radiating from the vanishing point.
 * Speed reacts to the visitor's own scroll velocity. Canvas 2D — cheap and smooth.
 */
export default function Tunnel({ label }: { label?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COUNT = isLowPower() ? 120 : 300;
    const stars: Star[] = [];
    let w = 0, h = 0, dpr = 1;
    let speed = 0.6;
    let targetSpeed = 0.6;
    let lastScrollY = window.scrollY;
    let inView = false;
    let raf = 0;
    let disposed = false;

    const reset = (s: Star) => {
      s.sx = (Math.random() - 0.5) * 2;
      s.sy = (Math.random() - 0.5) * 2;
      s.z = 0.12 + Math.random() * 0.88;
      return s;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, isLowPower() ? 1.25 : 1.75);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      targetSpeed = Math.min(6, 0.6 + dy * 0.045);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(([en]) => { inView = en.isIntersecting; }, { threshold: 0.05 });
    io.observe(canvas);

    const tick = () => {
      if (disposed) return;
      raf = requestAnimationFrame(tick);
      if (!inView || document.hidden || w === 0) return;

      speed += (targetSpeed - speed) * 0.06;
      targetSpeed += (0.6 - targetSpeed) * 0.04; // decay back to idle

      ctx.fillStyle = "#0a0a0c";
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2, cy = h / 2;
      const f = Math.min(w, h) * 0.9;

      if (stars.length < COUNT) {
        while (stars.length < COUNT) stars.push(reset({ sx: 0, sy: 0, z: 0 }));
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const zPrev = s.z;
        s.z -= 0.0035 * speed * (0.4 + s.z);
        if (s.z <= 0.04) { reset(s); continue; }

        const x1 = cx + (s.sx / zPrev) * f;
        const y1 = cy + (s.sy / zPrev) * f;
        const x2 = cx + (s.sx / s.z) * f;
        const y2 = cy + (s.sy / s.z) * f;

        const near = 1 - s.z;
        ctx.strokeStyle =
          near > 0.82 ? "rgba(232,163,61,0.9)" : `rgba(236,234,228,${0.08 + near * 0.5})`;
        ctx.lineWidth = 0.5 + near * 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div className="relative h-[62vh] min-h-[380px] overflow-hidden md:h-[78vh]" aria-hidden={!!label ? undefined : true}>
      {/* Static fallback paints the same palette when motion is off */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,#181209_0%,#0a0a0c_75%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {label && (
        <p className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-fog/80">
          {label}
        </p>
      )}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#0a0a0c_0%,transparent_18%,transparent_82%,#0a0a0c_100%)]" />
    </div>
  );
}
