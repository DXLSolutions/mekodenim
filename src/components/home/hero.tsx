"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useIntro } from "@/components/site/intro";
import { WordRise } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { HERO_IMAGE, OPERATIONS } from "@/data/company";
import { Liquid } from "@/components/motion/liquid";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { ready } = useIntro();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useTransform(
    useSpring(mx, { stiffness: 50, damping: 20 }),
    (v) => v * -20,
  );
  const gy = useTransform(
    useSpring(my, { stiffness: 50, damping: 20 }),
    (v) => v * -20,
  );

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <motion.div className="absolute inset-0 -z-20" style={{ y: imgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={ready ? { scale: 1.04 } : undefined}
          transition={{ duration: 2.2, ease }}
        >
          <Image
            src={HERO_IMAGE}
            alt="Close-up of indigo denim twill"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/50 to-transparent" />
      <Liquid className="-z-10 opacity-80" />
      <motion.div
        className="grid-lines absolute -inset-12 -z-10 [mask-image:radial-gradient(ellipse_at_70%_35%,black,transparent_65%)]"
        style={{ x: gx, y: gy }}
        aria-hidden="true"
      />

      <motion.div
        className="shell w-full pb-14 pt-40 sm:pb-16"
        style={{ y: textY, opacity: fade }}
      >
        <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <motion.p
              className="kicker kicker-light"
              initial={{ opacity: 0, x: -20 }}
              animate={ready ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.8, ease }}
            >
              Denim and knitwear manufacturer in Karachi
            </motion.p>
            <h1 className="display mt-6">
              <WordRise text="Innovating textiles" play={ready} delay={0.15} />
              <br />
              <WordRise text="with technology." play={ready} delay={0.35} />
            </h1>
            <motion.p
              className="mt-8 max-w-[50ch] text-lg leading-relaxed text-white/85 sm:text-xl"
              initial={{ y: 24 }}
              animate={ready ? { y: 0 } : undefined}
              transition={{ duration: 0.9, delay: 0.7, ease }}
            >
              Premium denim fabric, denim garments and knitwear for global
              brands, spun, woven, washed and stitched under one group.
            </motion.p>
            <motion.div
              className="mt-10 grid gap-3 sm:flex sm:flex-wrap"
              initial={{ y: 24 }}
              animate={ready ? { y: 0 } : undefined}
              transition={{ duration: 0.9, delay: 0.85, ease }}
            >
              <Magnetic>
                <Link
                  href="/catalog"
                  className="btn btn-light group w-full sm:w-auto"
                >
                  Explore the catalog
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/inquiry" className="btn btn-red w-full sm:w-auto">
                  Request a sample
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, y: 40 }}
            animate={ready ? { y: 0 } : undefined}
            transition={{ duration: 1, delay: 1, ease }}
          >
            <ProcessTicker />
          </motion.div>
        </div>

        <motion.div
          className="mt-12 flex items-center justify-between sm:mt-14 gap-6 border-t border-white/20 pt-6 text-sm text-white/80"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <span className="hidden sm:inline">
            Mekotex Group, established 1979
          </span>
          <a
            href="#pathways"
            className="flex items-center gap-3 hover:text-white"
          >
            Scroll to explore
            <span className="glass-dark flex h-10 w-10 items-center justify-center rounded-full">
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ProcessTicker() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setActive((v) => (v + 1) % OPERATIONS.length),
      2400,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass-dark glass-sheen group rounded-[28px] p-6">
      <div className="flex items-center justify-between">
        <p className="font-medium">From fibre to finished garment</p>
        <span
          className="pulse h-2.5 w-2.5 rounded-full bg-selvedge"
          aria-hidden="true"
        />
      </div>
      <ol className="mt-5 space-y-1">
        {OPERATIONS.map((op, i) => (
          <li key={op.index} className="relative">
            {i === active && (
              <motion.span
                layoutId="ticker"
                className="absolute inset-0 rounded-xl bg-white/12"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <div className="relative flex items-center gap-4 px-3 py-2.5">
              <span
                className={`w-6 text-sm tabular-nums ${i === active ? "text-selvedge" : "text-white/60"}`}
              >
                {op.index}
              </span>
              <span className={i === active ? "text-white" : "text-white/70"}>
                {op.name}
              </span>
              {i === active && (
                <span className="ml-auto h-[3px] w-10 overflow-hidden rounded bg-white/15">
                  <motion.span
                    className="block h-full bg-selvedge"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.4, ease: "linear" }}
                  />
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
