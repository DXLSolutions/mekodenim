"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/company";

// A soft, slightly damped spring: the hovered card eases open instead of snapping.
const spring = { type: "spring", stiffness: 90, damping: 20, mass: 1 } as const;
const ease = [0.16, 1, 0.3, 1] as const;

export function Pathways() {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Short hover intent: brushing across a card on the way somewhere else does not open it.
  const enter = (i: number) => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setActive(i), 90);
  };
  const leave = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setActive(null), 140);
  };

  return (
    <div
      className="flex flex-col gap-4 md:h-[min(78vh,680px)] md:flex-row"
      onPointerLeave={leave}
    >
      {CATEGORIES.map((c, i) => {
        const open = active === i;
        const dimmed = active !== null && !open;
        return (
          <motion.div
            key={c.slug}
            className="relative min-h-110 md:min-h-0 md:min-w-0"
            style={{ flexBasis: 0 }}
            initial={false}
            animate={{ flexGrow: reduce ? 1 : open ? 2 : 1 }}
            transition={spring}
            onPointerEnter={(e) => e.pointerType === "mouse" && enter(i)}
          >
            <Link
              href={`/catalog/${c.slug}`}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="press group absolute inset-0 isolate flex flex-col justify-end overflow-hidden rounded-4xl bg-ink p-7 text-white lg:p-9"
            >
              <motion.div
                className="absolute inset-0 -z-20"
                initial={false}
                animate={{ scale: open ? 1.06 : 1 }}
                transition={{ duration: 1.4, ease }}
              >
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/50 to-transparent" />
              <motion.div
                className="absolute inset-0 -z-10 bg-ink"
                initial={false}
                animate={{ opacity: dimmed ? 0.35 : 0 }}
                transition={{ duration: 0.6, ease }}
                aria-hidden="true"
              />

              <motion.span
                className="glass-dark glass-sheen absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full text-white"
                initial={false}
                animate={{ rotate: open ? 45 : 0, scale: open ? 1.08 : 1 }}
                transition={spring}
                aria-hidden="true"
              >
                <ArrowUpRight className="h-6 w-6" />
              </motion.span>

              <p className="text-chambray">{c.short}</p>
              <h3 className="mt-1 text-[clamp(2rem,3vw,3rem)] font-light leading-tight tracking-tight">
                {c.name}
              </h3>

              {/* Summary: always visible on touch; on desktop it fades up once the card has opened */}
              <p className="mt-4 max-w-[38ch] text-white/85 hover-fine:hidden">
                {c.summary}
              </p>
              <div className="relative hidden h-24 hover-fine:block">
                <motion.p
                  className="absolute inset-x-0 top-4 w-[min(38ch,100%)] text-white/85"
                  initial={false}
                  animate={{ opacity: open ? 1 : 0, y: open ? 0 : 14 }}
                  transition={{ duration: 0.5, delay: open ? 0.18 : 0, ease }}
                >
                  {c.summary}
                </motion.p>
              </div>
              <motion.span
                className="mt-6 hidden h-0.75 origin-left rounded bg-selvedge hover-fine:block"
                initial={false}
                animate={{ scaleX: open ? 1 : 0 }}
                transition={{ duration: 0.7, delay: open ? 0.1 : 0, ease }}
                style={{ width: 64 }}
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
