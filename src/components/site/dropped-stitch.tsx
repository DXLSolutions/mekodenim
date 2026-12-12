"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * 404, "a dropped stitch". A thread runs through the 404 and breaks; the loose end hangs and sways.
 * Beside it, the missing page is written up like an article that is not in the catalog.
 */
export function DroppedStitch() {
  // The 404 is prerendered, so the requested address is read in the browser only (no hydration mismatch).
  const path = useSyncExternalStore(
    () => () => {},
    () => window.location.pathname,
    () => "",
  );
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="twill absolute inset-0 -z-10" aria-hidden="true" />
      <div className="shell grid min-h-svh items-center gap-14 pb-20 pt-36 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="min-w-0">
          <div className="relative inline-block select-none">
            <p className="text-[clamp(7rem,24vw,19rem)] font-light leading-[0.85] tracking-[-0.06em] text-white/90" aria-hidden="true">
              404
            </p>
            <Thread reduce={!!reduce} />
          </div>
          <h1 className="title mt-10 max-w-[16ch]">We dropped a stitch.</h1>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-chambray">
            This page is not on the loom. The address may have changed, or the article was retired.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/catalog" className="btn btn-light group">
              Browse the catalog
              <ArrowRight className="ico-slide h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/" className="btn btn-ghost text-white">
              Go to home
            </Link>
          </div>
        </div>

        {/* The missing page, written up as a spec sheet */}
        <motion.div
          className="min-w-0 rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8"
          initial={reduce ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
        >
          <p className="h-panel">Specification</p>
          <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {[
              ["Article code", "MDM-404"],
              ["Status", "Not in the catalog"],
              ["Requested", path || "…"],
              ["Lead time", "None, it does not exist"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
                <dt className="text-chambray">{k}</dt>
                <dd className="code [overflow-wrap:anywhere]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-chambray">
            Looking for something specific?{" "}
            <Link href="/inquiry" className="link-u text-white">
              Ask the mill
            </Link>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/** The thread through the digits, and its broken end swaying from where it snapped. */
function Thread({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <motion.path
        d="M -60 132 C 80 116, 220 150, 360 128 S 470 118, 512 132"
        fill="none"
        stroke="var(--color-selvedge)"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay: 0.2, ease: "easeInOut" }}
      />
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "512px 132px" }}
        initial={reduce ? false : { opacity: 0, rotate: -30 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: [-30, 14, -9, 6, -4] }}
        transition={reduce ? undefined : { opacity: { delay: 1.5, duration: 0.2 }, rotate: { delay: 1.5, duration: 2.4, ease: "easeOut" } }}
      >
        <motion.g
          animate={reduce ? undefined : { rotate: [-4, 4, -4] }}
          transition={{ delay: 3.9, duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformBox: "view-box", transformOrigin: "512px 132px" }}
        >
          <path
            d="M 512 132 C 526 170, 500 206, 518 246"
            fill="none"
            stroke="var(--color-selvedge)"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* Frayed end */}
          <path d="M 518 246 l -7 12 M 518 246 l 2 14 M 518 246 l 9 10" stroke="var(--color-selvedge)" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </motion.g>
      </motion.g>
    </svg>
  );
}
