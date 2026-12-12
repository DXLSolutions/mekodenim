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

/** One thread: drawn in from the edge, interlaced into a weave, then out as a running stitch. */
function ThreadJourney({ play, reduce }: { play: boolean; reduce: boolean }) {
  const draw = (delay: number, duration: number) =>
    reduce
      ? { initial: false as const, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: play ? { pathLength: 1, opacity: 1 } : undefined,
          transition: {
            pathLength: { duration, delay, ease: "easeInOut" as const },
            opacity: { duration: 0.2, delay },
          },
        };

  // The weave sits in a 120-unit square; warp runs down, weft across, alternating over and under.
  const ox = 240;
  const oy = 330;
  const cells = [0, 1, 2, 3, 4, 5];
  const step = 20;

  return (
    <svg
      viewBox="0 0 600 750"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* 1. Fibre: a single loose thread drifting in */}
      <motion.path
        d="M -10 520 C 60 470, 110 560, 170 470 S 220 380, 240 340"
        fill="none"
        stroke="var(--color-chambray)"
        strokeWidth="2.5"
        strokeLinecap="round"
        {...draw(0.6, 1.4)}
      />

      {/* 2. Weave: weft picks run across; each warp end shows over every other pick */}
      <g>
        {cells.map((i) => (
          <motion.line
            key={`warp-${i}`}
            x1={ox + 10 + i * step}
            y1={oy}
            x2={ox + 10 + i * step}
            y2={oy + 120}
            stroke="var(--color-chambray)"
            strokeWidth="6"
            {...draw(1.9 + i * 0.06, 0.5)}
          />
        ))}
        {cells.map((j) => (
          <motion.line
            key={`weft-${j}`}
            x1={ox}
            y1={oy + 10 + j * step}
            x2={ox + 120}
            y2={oy + 10 + j * step}
            stroke="white"
            strokeWidth="6"
            {...draw(2.4 + j * 0.08, 0.45)}
          />
        ))}
        {cells.flatMap((i) =>
          cells
            .filter((j) => (i + j) % 2 === 0)
            .map((j) => (
              <motion.rect
                key={`over-${i}-${j}`}
                x={ox + 7 + i * step}
                y={oy + 3 + j * step}
                width="6"
                height="14"
                fill="var(--color-chambray)"
                initial={reduce ? false : { opacity: 0 }}
                animate={play ? { opacity: 1 } : undefined}
                transition={{ duration: 0.3, delay: 2.95 + (i + j) * 0.02 }}
              />
            )),
        )}
      </g>

      {/* 3. Garment: the thread leaves the cloth as a running stitch */}
      <motion.g
        initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={play ? { clipPath: "inset(0 0% 0 0)" } : undefined}
        transition={{ duration: 1.3, delay: 3.1, ease: "easeInOut" }}
      >
        <path
          d="M 360 390 C 420 390, 450 300, 520 260 S 600 200, 620 190"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="10 9"
        />
      </motion.g>
      <motion.circle
        cx="360"
        cy="390"
        r="4"
        fill="var(--color-selvedge)"
        initial={reduce ? false : { scale: 0 }}
        animate={play ? { scale: 1 } : undefined}
        transition={{
          delay: 3.05,
          type: "spring",
          stiffness: 400,
          damping: 18,
        }}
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
