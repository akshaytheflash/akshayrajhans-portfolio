import type { Metadata } from "next";
import Link from "next/link";
import { IDENTITY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page doesn't exist. Browse the work instead.",
};

export default function NotFound() {
  return (
    <main id="top" className="flex min-h-screen items-center px-6 py-32 md:px-10">
      <div className="mx-auto w-full max-w-[1100px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">404</p>
        <h1 className="mt-6 max-w-[16ch] font-display text-4xl font-semibold tracking-tight md:text-6xl">
          This route never shipped.
        </h1>
        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-fog">
          The page you were looking for doesn&rsquo;t exist — or it moved.{" "}
          {IDENTITY.firstName} is probably building something else.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-amber px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ink"
          >
            Back to the portfolio <span aria-hidden>→</span>
          </Link>
          <Link
            href="/#work"
            className="u-sweep font-mono text-[11px] uppercase tracking-[0.18em] text-fog hover:text-bone"
          >
            Browse the work
          </Link>
        </div>
      </div>
    </main>
  );
}
