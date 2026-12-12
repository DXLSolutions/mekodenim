"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useIntro } from "@/components/site/intro";
import { WordRise } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { CATEGORIES } from "@/data/company";

const ease = [0.16, 1, 0.3, 1] as const;
const soft = { type: "spring", stiffness: 120, damping: 18, mass: 0.9 } as const;

// What each swatch's sewn-in label and paper tag say
const LABELS: Record<string, { code: string; spec: string }> = {
  "denim-fabric": { code: "DF", spec: "3x1 twill, 10 to 14 oz" },
  "denim-garments": { code: "DG", spec: "Cut, sewn and washed" },
  knitwear: { code: "KW", spec: "Jersey, fleece and rib" },
};

/** Home hero: a warm cotton table with a swatch book of the three ranges. */
export function Hero() {
  const { ready } = useIntro();
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 800], [0, 120]);
  const bookY = useTransform(scrollY, [0, 800], [0, -60]);

  return (
    <section className="relative isolate overflow-hidden bg-cotton text-ink">
      {/* Warm light from the top right, and a faint twill in the cloth of the table */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_80%_20%,#fffdf6_0%,transparent_70%),radial-gradient(ellipse_60%_50%_at_10%_90%,rgb(169_188_203/0.35)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:repeating-linear-gradient(135deg,rgb(2_38_54/0.05)_0_1px,transparent_1px_7px)]" />

      <div className="shell grid min-h-[100svh] items-center gap-14 pb-16 pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-20 lg:pt-36">
        <motion.div style={{ y: textY }}>
          <motion.p
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 py-1.5 pl-2 pr-4 text-sm text-slate backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease }}
          >
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-medium text-white">Since 1979</span>
            Denim and knitwear from Karachi
          </motion.p>

          <h1 className="mt-7 text-[clamp(3rem,7.4vw,7.25rem)] font-light leading-[0.92] tracking-[-0.045em]">
            <WordRise text="Made to be" play={ready} delay={0.1} />
            <br />
            <WordRise text="worn in." play={ready} delay={0.25} />
          </h1>

          <motion.p
            className="mt-7 max-w-[44ch] text-lg leading-relaxed text-slate sm:text-xl"
            initial={{ y: 20 }}
            animate={ready ? { y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.5, ease }}
          >
            Fabric, garments and knitwear for brands that care how a piece feels on the hundredth wear, spun, woven, washed and stitched under one group.
          </motion.p>

          <motion.div
            className="mt-9 grid gap-3 sm:flex sm:flex-wrap"
            initial={{ y: 20 }}
            animate={ready ? { y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.65, ease }}
          >
            <Magnetic>
              <Link href="/catalog" className="btn btn-ink group w-full sm:w-auto">
                Explore the catalog
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/inquiry" className="btn btn-ghost w-full text-ink sm:w-auto">
                Request a swatch
              </Link>
            </Magnetic>
          </motion.div>

          <motion.a
            href="#pathways"
            className="group mt-12 hidden items-center gap-3 text-sm text-slate hover:text-ink lg:inline-flex"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, delay: 1 }}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-colors group-hover:bg-ink group-hover:text-white">
              <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </span>
            Three ranges, one mill
          </motion.a>
        </motion.div>

        <motion.div style={{ y: bookY }}>
          <SwatchBook play={ready} />
        </motion.div>
      </div>
    </section>
  );
}

/** Three fabric swatches fanned like a sample book. Hover spreads them; click or swipe brings one forward. */
function SwatchBook({ play }: { play: boolean }) {
  const reduce = useReducedMotion();
  const [front, setFront] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const n = CATEGORIES.length;

  useEffect(() => {
    if (reduce || paused || !play) return;
    const id = setInterval(() => setFront((f) => (f + 1) % n), 4200);
    return () => clearInterval(id);
  }, [reduce, paused, play, n]);

  const active = CATEGORIES[front];

  return (
    <div
      className="relative mx-auto w-full max-w-[520px]"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setOpen(true);
          setPaused(true);
        }
      }}
      onPointerLeave={() => {
        setOpen(false);
        setPaused(false);
      }}
    >
      <div className="relative aspect-[4/4.4]">
        {CATEGORIES.map((c, i) => {
          const depth = (i - front + n) % n; // 0 = front
          const side = depth === 0 ? 0 : depth === 1 ? 1 : -1;
          return (
            <motion.button
              key={c.slug}
              type="button"
              onClick={() => depth !== 0 && setFront(i)}
              aria-label={depth === 0 ? `${c.name} swatch` : `Show ${c.name}`}
              tabIndex={depth === 0 ? -1 : 0}
              className="absolute inset-x-[9%] bottom-[6%] top-[4%] origin-bottom cursor-pointer rounded-[30px] bg-white p-2.5 text-left shadow-[0_30px_60px_-30px_rgb(2_38_54/0.45),0_2px_6px_rgb(2_38_54/0.06)] active:cursor-grabbing"
              style={{ zIndex: n - depth }}
              initial={{ opacity: 0, y: 80 }}
              animate={
                play
                  ? {
                      opacity: 1,
                      y: depth === 0 ? 0 : open ? 10 : 18,
                      x: side * (open ? 92 : 34),
                      rotate: side * (open ? 9 : 5),
                      scale: depth === 0 ? 1 : 0.94,
                    }
                  : undefined
              }
              transition={soft}
              drag={depth === 0 ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 60) setFront((f) => (f + (info.offset.x < 0 ? 1 : n - 1)) % n);
              }}
            >
              <div className="relative h-full overflow-hidden rounded-[22px] bg-mist">
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 420px, 80vw"
                  className="pointer-events-none object-cover"
                  draggable={false}
                />
                {/* Stitching just inside the edge */}
                <span className="pointer-events-none absolute inset-2.5 rounded-[16px] border-[1.5px] border-dashed border-white/70" aria-hidden="true" />
                {/* Sewn-in label */}
                <span className="pointer-events-none absolute right-5 top-0 flex w-14 flex-col items-center rounded-b-xl bg-selvedge pb-2.5 pt-3 text-center text-white shadow-md">
                  <span className="text-[0.62rem] font-medium tracking-wide opacity-80">MDM</span>
                  <span className="mt-0.5 text-sm font-medium leading-tight">{LABELS[c.slug].code}</span>
                </span>
              </div>
            </motion.button>
          );
        })}

        {/* Paper tag for the front swatch */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            className="glass absolute -left-2 bottom-0 z-10 w-[min(70%,300px)] rounded-[22px] p-4 sm:-left-6 sm:p-5"
            initial={{ opacity: 0, y: 16, rotate: -4 }}
            animate={play ? { opacity: 1, y: 0, rotate: -2 } : undefined}
            exit={{ opacity: 0, y: 10, rotate: -6 }}
            transition={{ duration: 0.5, ease }}
          >
            <p className="text-sm text-slate">{LABELS[active.slug].spec}</p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <p className="text-xl font-medium tracking-tight sm:text-2xl">{active.name}</p>
              <Link
                href={`/catalog/${active.slug}`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-500 hover:rotate-45"
                aria-label={`Open ${active.name}`}
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Which swatch is in front */}
      <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Fabric ranges">
        {CATEGORIES.map((c, i) => (
          <button key={c.slug} role="tab" aria-selected={i === front} aria-label={c.name} onClick={() => setFront(i)} className="group flex h-8 items-center px-1">
            <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === front ? "w-8 bg-ink" : "w-1.5 bg-chambray group-hover:bg-slate"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
