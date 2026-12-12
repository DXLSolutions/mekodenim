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

function Figure404() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  // The loose end leans toward the pointer: -1 (far left) to 1 (far right) of the figure.
  const lean = useSpring(0, { stiffness: 60, damping: 8 });
  const tilt = useTransform(lean, [-1, 1], [24, -24]);

  return (
    <div
      ref={box}
      className="relative inline-block select-none"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !box.current) return;
        const r = box.current.getBoundingClientRect();
        lean.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.85) * 3)));
      }}
      onPointerLeave={() => lean.set(0)}
    >
      <motion.p
        className="text-[clamp(7rem,24vw,19rem)] font-light leading-[0.85] tracking-[-0.06em] text-white/90"
        aria-hidden="true"
        initial={reduce ? false : { y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        404
      </motion.p>
      <svg viewBox="0 0 600 260" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        {/* The thread runs in, through the digits, to where it snapped */}
        <motion.path
          d="M -40 132 C 80 116, 220 150, 360 128 S 470 118, 512 132"
          fill="none"
          stroke="var(--color-selvedge)"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: "easeInOut" }}
        />
        {/* A needle point where it entered */}
        <motion.circle cx="-40" cy="132" r="5" fill="var(--color-selvedge)" initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring", stiffness: 400, damping: 14 }} />
        {/* The loose end: drops in, settles, then keeps a slow sway and leans toward the pointer */}
        <motion.g
          style={{ transformBox: "view-box", transformOrigin: "512px 132px", rotate: tilt }}
        >
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "512px 132px" }}
            initial={reduce ? false : { opacity: 0, rotate: -34 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: [-34, 16, -10, 6, -4, 3, -3] }}
            transition={reduce ? undefined : { opacity: { delay: 1.6, duration: 0.2 }, rotate: { delay: 1.6, duration: 6, ease: "easeOut", repeat: Infinity, repeatType: "mirror" } }}
          >
            <path d="M 512 132 C 526 170, 500 206, 518 246" fill="none" stroke="var(--color-selvedge)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path d="M 518 246 l -7 12 M 518 246 l 2 14 M 518 246 l 9 10" stroke="var(--color-selvedge)" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}
