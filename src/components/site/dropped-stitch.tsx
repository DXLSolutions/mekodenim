"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FaultScreen, useRequestedPath } from "./fault-screen";

/**
 * 404, "a dropped stitch". A thread runs through the 404 and snaps; the frayed end hangs and sways,
 * and swings toward the pointer when it comes near. The missing page is written up as an article
 * that is not in the catalog.
 */
export function DroppedStitch() {
  const path = useRequestedPath();
  return (
    <FaultScreen
      figure={<Figure404 />}
      title="We dropped a stitch."
      lede="This page is not on the loom. The address may have changed, or the article was retired."
      actions={
        <>
          <Link href="/catalog" className="btn btn-light group">
            Browse the catalog
            <ArrowRight className="ico-slide h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/" className="btn btn-ghost text-white">
            Go to home
          </Link>
        </>
      }
      rows={[
        ["Article code", "MDM-404"],
        ["Status", "Not in the catalog"],
        ["Requested", path || "…"],
        ["Lead time", "None, it does not exist"],
      ]}
      note={
        <>
          Looking for something specific?{" "}
          <Link href="/inquiry" className="link-u text-white">
            Ask the mill
          </Link>
          .
        </>
      }
    />
  );
}

const RED = "var(--color-selvedge)";
const THREAD = 8;
const HOLES = [
  [420, 150],
  [480, 150],
  [420, 210],
  [480, 210],
] as const;

/**
 * The 404 drawn as cloth: the 0 is a shirt button. A thick thread passes behind the first 4, comes
 * forward into the button, crosses its four holes in an X stitch, runs behind the button, over the
 * second 4, and snaps; the frayed end sways and leans toward the pointer.
 */
function Figure404() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  // The loose end leans toward the pointer: -1 (left of it) to 1 (right of it).
  const lean = useSpring(0, { stiffness: 60, damping: 8 });
  const tilt = useTransform(lean, [-1, 1], [12, -12]);

  // Each part of the thread is sewn in turn.
  const sew = (delay: number, duration: number) =>
    reduce
      ? {}
      : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration, delay, ease: "easeInOut" as const } };
  const thread = { fill: "none", stroke: RED, strokeWidth: THREAD, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  return (
    <div
      ref={box}
      className="relative w-full max-w-[44rem] select-none"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !box.current) return;
        const r = box.current.getBoundingClientRect();
        lean.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.93) * 4)));
      }}
      onPointerLeave={() => lean.set(0)}
    >
      <p className="sr-only">Error 404</p>
      <svg viewBox="0 0 900 360" className="h-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="btn-face" cx="40%" cy="35%" r="75%">
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="var(--color-cotton)" />
          </radialGradient>
        </defs>

        {/* Behind: the thread enters under the first 4, and runs out under the button */}
        <motion.path d="M -70 206 C 40 176, 140 214, 252 186" {...thread} {...sew(0.7, 0.7)} />
        <motion.path d="M 480 210 C 520 232, 560 204, 600 192" {...thread} {...sew(2.05, 0.3)} />

        {/* The two 4s */}
        <motion.g
          fill="white"
          fillOpacity="0.92"
          style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <text x="168" y="300" fontSize="350" textAnchor="middle">4</text>
          <text x="732" y="300" fontSize="350" textAnchor="middle">4</text>
        </motion.g>

        {/* The 0: a shirt button, rolling in */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={reduce ? false : { rotate: -200, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 90, damping: 13, delay: 0.15 }}
        >
          <circle cx="458" cy="196" r="128" fill="var(--color-ink)" opacity="0.45" />
          <circle cx="450" cy="180" r="128" fill="url(#btn-face)" />
          <circle cx="450" cy="180" r="128" fill="none" stroke="var(--color-chambray)" strokeWidth="4" />
          {/* The raised rim and the dish the holes sit in */}
          <circle cx="450" cy="180" r="100" fill="none" stroke="var(--color-line)" strokeWidth="10" />
          <circle cx="450" cy="180" r="92" fill="none" stroke="white" strokeWidth="2" opacity="0.8" />
          {HOLES.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="13" fill="var(--color-ink)" />
              <circle cx={x - 3} cy={y - 3} r="13" fill="none" stroke="var(--color-chambray)" strokeWidth="2" opacity="0.6" />
            </g>
          ))}
        </motion.g>

        {/* In front: up into the first hole, the X stitch across the button, then over the second 4 */}
        <motion.path d="M 252 186 C 318 172, 362 118, 420 150" {...thread} {...sew(1.35, 0.35)} />
        <motion.path d="M 420 150 L 480 210" {...thread} {...sew(1.7, 0.18)} />
        <motion.path d="M 480 150 L 420 210" {...thread} {...sew(1.88, 0.18)} />
        <motion.path d="M 590 194 C 652 192, 700 234, 760 234 L 826 236" {...thread} {...sew(2.35, 0.5)} />

        {/* The snapped end lies along the 4's crossbar and falls off its edge: it hangs from there, sways a little, and leans toward the pointer */}
        <motion.g style={{ transformBox: "view-box", transformOrigin: "826px 238px", rotate: tilt }}>
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "826px 238px" }}
            initial={reduce ? false : { opacity: 0, rotate: -55 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: [-55, 14, -8, 5, -3, 2, -2] }}
            transition={reduce ? undefined : { opacity: { delay: 2.85, duration: 0.15 }, rotate: { delay: 2.85, duration: 6, ease: "easeOut", repeat: Infinity, repeatType: "mirror" } }}
          >
            <path d="M 826 238 C 840 262, 828 300, 838 344" {...thread} />
            <path d="M 838 344 l -11 16 M 838 344 l 2 20 M 838 344 l 13 13" stroke={RED} strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </motion.g>

        {/* The needle point where the thread came in */}
        <motion.circle cx="-70" cy="206" r="9" fill={RED} initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, type: "spring", stiffness: 400, damping: 14 }} />
      </svg>
    </div>
  );
}
