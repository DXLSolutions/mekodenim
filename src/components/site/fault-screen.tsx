"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/company";

const ease = [0.16, 1, 0.3, 1] as const;

/** The address that was requested. Read in the browser only, since fault pages can be prerendered. */
export function useRequestedPath() {
  return useSyncExternalStore(
    () => () => {},
    () => window.location.pathname,
    () => "",
  );
}

/**
 * Shared layout for the 404 and error pages: a drawn figure (the thread) with the headline and
 * actions on the left, and the fault written up as a spec sheet on the right, with the three
 * ranges as a way back into the catalog.
 */
export function FaultScreen({
  figure,
  title,
  lede,
  actions,
  rows,
  note,
}: {
  figure: React.ReactNode;
  title: string;
  lede: string;
  actions: React.ReactNode;
  rows: [string, string][];
  note: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: 22, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="twill absolute inset-0 -z-10" aria-hidden="true" />
      <div className="shell grid min-h-svh items-center gap-14 pb-20 pt-36 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="min-w-0">
          {figure}
          <motion.h1 className="title mt-10 max-w-[16ch]" {...rise(0.15)}>
            {title}
          </motion.h1>
          <motion.p
            className="mt-5 max-w-[44ch] text-lg leading-relaxed text-chambray"
            {...rise(0.25)}
          >
            {lede}
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-3" {...rise(0.35)}>
            {actions}
          </motion.div>
        </div>

        <motion.div className="min-w-0" {...rise(0.5)}>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8">
            <p className="h-panel">Specification</p>
            <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {rows.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                >
                  <dt className="text-chambray">{k}</dt>
                  <dd className="code wrap-anywhere">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-chambray">{note}</p>
          </div>

          <p className="mt-8 text-chambray">Or start from a range</p>
          <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/catalog/${c.slug}`}
                  className="group flex min-h-14 items-center justify-between gap-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-selvedge"
                >
                  <span className="min-w-0">
                    <span className="block font-medium transition-colors group-hover:text-white">
                      {c.name}
                    </span>
                    <span className="block text-sm text-chambray">
                      {c.short}
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight
                      className="ico-nudge h-4 w-4"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
