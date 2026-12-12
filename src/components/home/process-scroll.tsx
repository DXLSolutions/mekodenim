"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { OPERATIONS } from "@/data/company";
import { Reveal } from "@/components/motion/reveal";

function Card({ op, i }: { op: (typeof OPERATIONS)[number]; i: number }) {
  return (
    <article className="shine relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-indigo to-ink p-7 sm:p-8 lg:p-10">
      <div className="flex items-start justify-between">
        <span className="text-[clamp(4.5rem,9vw,8rem)] font-extralight leading-none text-white/25">{op.index}</span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-chambray">Step {i + 1} of {OPERATIONS.length}</span>
      </div>
      <div className="mt-10">
        <h3 className="text-3xl font-normal tracking-tight sm:text-4xl">{op.name}</h3>
        <p className="mt-4 max-w-[36ch] text-lg leading-relaxed text-white/80">{op.note}</p>
      </div>
    </article>
  );
}

function Heading() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="kicker kicker-light">Vertical integration</p>
        <h2 className="title mt-4 max-w-[16ch]">Five operations, one accountable supplier.</h2>
      </div>
      <p className="max-w-[34ch] text-chambray">Follow a fabric from fibre to a finished garment.</p>
    </div>
  );
}

export function ProcessScroll() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = useTransform(scrollYProgress, (v) => -distance * Math.min(1, Math.max(0, (v - 0.08) / 0.84)));

  return (
    <>
      {/* Phones and tablets: a simple vertical sequence */}
      <section className="relative overflow-hidden bg-ink py-20 text-white lg:hidden" aria-label="How the mill works">
        <div className="twill absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <Heading />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {OPERATIONS.map((op, i) => (
              <Reveal as="li" key={op.index} delay={(i % 2) * 0.06}>
                <Card op={op} i={i} />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Desktop: pinned horizontal scroll */}
      <section ref={ref} className="relative hidden bg-ink text-white lg:block" style={{ height: "320vh" }} aria-label="How the mill works">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <div className="twill absolute inset-0" aria-hidden="true" />
          <div className="shell relative">
            <Heading />
          </div>
          <motion.ol ref={track} className="relative mt-12 flex w-max gap-5 px-12" style={{ x }}>
            {OPERATIONS.map((op, i) => (
              <li key={op.index} className="h-[min(52vh,460px)] w-[34vw] shrink-0">
                <Card op={op} i={i} />
              </li>
            ))}
          </motion.ol>
          <div className="shell relative mt-10">
            <div className="h-1 overflow-hidden rounded bg-white/10">
              <motion.div className="selvedge-rule h-1 origin-left" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
