"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useIntro } from "@/components/site/intro";
import { HERO_IMAGE } from "@/data/company";

const ease = [0.16, 1, 0.3, 1] as const;
const PROCESS = [
  "Spinning",
  "Weaving",
  "Dyeing",
  "Stitching",
  "Washing",
] as const;

/**
 * Home hero, "Indigo Engineering". Editorial type beside a macro of indigo twill. Across the cloth
 * one thread is drawn, interlaces into a weave and leaves as a line of stitching: fibre to garment.
 */
export function Hero() {
  const { ready } = useIntro();
  const reduce = useReducedMotion();
  const play = ready || !!reduce;

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: 22 },
          animate: ready ? { y: 0 } : undefined,
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <section className="relative isolate overflow-x-clip bg-cotton text-ink">
      <div className="shell flex min-h-svh flex-col justify-center pb-10 pt-28 sm:pt-32 lg:pb-12">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <div className="min-w-0">
            <motion.h1
              className="text-[clamp(3rem,6.2vw,6.4rem)] font-light leading-[0.98] tracking-[-0.045em] [overflow-wrap:break-word] [text-wrap:balance]"
              {...rise(0.05)}
            >
              Denim and knitwear, made in Karachi.
            </motion.h1>
            <motion.p
              className="mt-7 max-w-[40ch] text-lg leading-relaxed text-slate sm:text-xl"
              {...rise(0.15)}
            >
              An integrated manufacturer in the Mekotex Group, a textile group
              established in 1979.
            </motion.p>
            <motion.div className="mt-10 flex flex-wrap gap-3" {...rise(0.25)}>
              <Link href="/catalog" className="btn btn-ink group">
                Explore the Catalog
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
              <Link href="/inquiry" className="btn btn-ghost text-ink">
                Request a Sample
              </Link>
            </motion.div>
          </div>

          <motion.figure
            className="relative min-w-0"
            initial={
              reduce ? false : { clipPath: "inset(8% 8% 8% 8% round 28px)" }
            }
            animate={
              play ? { clipPath: "inset(0% 0% 0% 0% round 28px)" } : undefined
            }
            transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink lg:aspect-auto lg:h-[min(66vh,640px)]">
              <motion.div
                className="absolute inset-0"
                initial={reduce ? false : { scale: 1.12 }}
                animate={play ? { scale: 1 } : undefined}
                transition={{ duration: 2.2, ease }}
              >
                <Image
                  src={HERO_IMAGE}
                  alt="Macro of indigo denim twill showing the diagonal weave"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-ink/25" aria-hidden="true" />
              <ThreadJourney play={play} reduce={!!reduce} />
            </div>
          </motion.figure>
        </div>

        <ProcessLine play={play} reduce={!!reduce} />
      </div>
    </section>
  );
}

/** One continuous thread: it drifts in, runs back and forth like a weft through the weave, and leaves to a stitch point. */
const THREAD = [
  "M -10 520 C 60 470, 110 560, 170 470 S 225 350, 240 340",
  "H 360 C 374 340, 374 360, 360 360",
  "H 240 C 226 360, 226 380, 240 380",
  "H 360 C 374 380, 374 400, 360 400",
  "H 240 C 226 400, 226 420, 240 420",
  "H 360 C 420 420, 450 300, 500 270 S 545 245, 560 236",
].join(" ");

function ThreadJourney({ play, reduce }: { play: boolean; reduce: boolean }) {
  return (
    <svg
      viewBox="0 0 600 750"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <motion.path
        d={THREAD}
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={play || reduce ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{
          pathLength: { duration: 4.2, delay: 0.6, ease: [0.45, 0, 0.2, 1] },
          opacity: { duration: 0.2, delay: 0.6 },
        }}
      />
      <motion.circle
        cx="560"
        cy="236"
        r="5"
        fill="var(--color-selvedge)"
        initial={reduce ? false : { scale: 0 }}
        animate={play ? { scale: 1 } : undefined}
        transition={{ delay: 4.7, type: "spring", stiffness: 400, damping: 16 }}
      />
    </svg>
  );
}

/** Spinning to washing, as one thin line the thread runs along. */
function ProcessLine({ play, reduce }: { play: boolean; reduce: boolean }) {
  return (
    <div className="mt-12 lg:mt-14">
      <div className="relative h-px bg-line" aria-hidden="true">
        <motion.span
          className="absolute inset-y-0 left-0 w-full origin-left bg-ink"
          initial={reduce ? false : { scaleX: 0 }}
          animate={play ? { scaleX: 1 } : undefined}
          transition={{ duration: 2.6, delay: 0.8, ease }}
        />
      </div>
      <ol
        className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-slate sm:justify-between sm:gap-x-4"
        aria-label="From fibre to finished garment"
      >
        {PROCESS.map((name, i) => (
          <Fragment key={name}>
            <motion.li
              className="text-base text-ink sm:text-lg"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={play ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 1 + i * 0.35, ease }}
            >
              {name}
            </motion.li>
            {i < PROCESS.length - 1 && (
              <li aria-hidden="true" className="text-chambray">
                <ChevronRight className="h-4 w-4" />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
