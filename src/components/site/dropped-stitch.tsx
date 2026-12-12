"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Scissors } from "lucide-react";
import { FaultScreen, useRequestedPath } from "./fault-screen";

/**
 * 404, "a dropped stitch". The 0 is a shirt button sewn into the digits; the thread snaps on the
 * second 4 and hangs from its crossbar as a real rope (Verlet physics). Drag the frayed end into the
 * needle's eye to mend the stitch, or use the button below the figure. Click the button to spin it.
 */
export function DroppedStitch() {
  const path = useRequestedPath();
  const [mended, setMended] = useState(false);

  return (
    <FaultScreen
      figure={<Figure404 mended={mended} onMend={setMended} />}
      title={mended ? "Stitch mended. The page is still gone." : "We dropped a stitch."}
      lede={
        mended
          ? "The thread holds again, but this article was retired or moved. The catalog has everything in production."
          : "This page is not on the loom. The address may have changed, or the article was retired."
      }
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
        ["Status", mended ? "Mended, still not in the catalog" : "Not in the catalog"],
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

// The rope hangs from the edge of the second 4's crossbar; the needle's eye sits up to its right.
const ANCHOR = { x: 826, y: 238 };
const EYE = { x: 884, y: 118 };
const SEGMENTS = 14;
const LINK = 9.5;

type Pt = { x: number; y: number };

function restingRope(): Pt[] {
  return Array.from({ length: SEGMENTS }, (_, i) => ({ x: ANCHOR.x + Math.sin(i * 0.35) * 6, y: ANCHOR.y + i * LINK }));
}

function ropePath(p: Pt[]) {
  let d = `M ${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) {
    d += ` Q ${p[i].x.toFixed(1)} ${p[i].y.toFixed(1)} ${((p[i].x + p[i + 1].x) / 2).toFixed(1)} ${((p[i].y + p[i + 1].y) / 2).toFixed(1)}`;
  }
  const last = p[p.length - 1];
  return `${d} L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
}

function Figure404({ mended, onMend }: { mended: boolean; onMend: (v: boolean) => void }) {
  const reduce = useReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  const rope = useRef<SVGPathElement>(null);
  const tip = useRef<SVGGElement>(null);
  const pts = useRef<Pt[]>(restingRope());
  const prev = useRef<Pt[]>(restingRope().map((p) => ({ x: p.x - 1.5, y: p.y })));
  const drag = useRef<Pt | null>(null);
  const [near, setNear] = useState(false);
  const [spin, setSpin] = useState(0);
  const [grabbed, setGrabbed] = useState(false);
  const [touched, setTouched] = useState(false);
  const onScreen = useRef(true);

  // No physics while the figure is scrolled away or the tab is hidden.
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (onScreen.current = e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The rope: Verlet integration with distance constraints, written straight to the DOM each frame.
  useEffect(() => {
    if (!mended) {
      // (Re)start from rest; after a snip the end recoils a little.
      pts.current = restingRope();
      prev.current = restingRope().map((p, i) => (i === SEGMENTS - 1 ? { x: p.x + 28, y: p.y - 18 } : p));
    }
    const draw = () => {
      const p = pts.current;
      const last = p[SEGMENTS - 1];
      rope.current?.setAttribute("d", ropePath(p));
      const a = (Math.atan2(last.y - p[SEGMENTS - 2].y, last.x - p[SEGMENTS - 2].x) * 180) / Math.PI - 90;
      tip.current?.setAttribute("transform", `translate(${last.x.toFixed(1)} ${last.y.toFixed(1)}) rotate(${a.toFixed(1)})`);
    };

    if (reduce) {
      // Still: lay the rope straight down, or straight to the eye once mended. No loop.
      pts.current = pts.current.map((_, i) => {
        const t = i / (SEGMENTS - 1);
        return mended
          ? { x: ANCHOR.x + (EYE.x - ANCHOR.x) * t, y: ANCHOR.y + (EYE.y - ANCHOR.y) * t }
          : { x: ANCHOR.x, y: ANCHOR.y + i * LINK };
      });
      draw();
      return;
    }

    const pin = () => {
      const p = pts.current;
      p[0].x = ANCHOR.x;
      p[0].y = ANCHOR.y;
      const end = mended ? EYE : drag.current;
      if (end) {
        p[SEGMENTS - 1].x = end.x;
        p[SEGMENTS - 1].y = end.y;
      }
    };
    let raf = 0;
    const step = () => {
      raf = requestAnimationFrame(step);
      if (!onScreen.current || document.hidden) return;
      const p = pts.current;
      const q = prev.current;
      const pinnedEnd = mended || drag.current !== null;
      const t = performance.now() * 0.0022;
      const wind = Math.sin(t) * 0.12 + Math.cos(t * 1.7) * 0.05;
      for (let i = 1; i < SEGMENTS; i++) {
        if (pinnedEnd && i === SEGMENTS - 1) continue;
        const vx = (p[i].x - q[i].x) * 0.982;
        const vy = (p[i].y - q[i].y) * 0.982;
        q[i].x = p[i].x;
        q[i].y = p[i].y;
        p[i].x += vx + wind * (i / SEGMENTS);
        p[i].y += vy + 0.42;
      }
      const len = mended ? LINK * 1.15 : LINK;
      for (let k = 0; k < 6; k++) {
        pin();
        for (let i = 0; i < SEGMENTS - 1; i++) {
          const a = p[i];
          const b = p[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const f = ((len - dist) / dist) * 0.5;
          if (i !== 0) {
            a.x -= dx * f;
            a.y -= dy * f;
          }
          if (!(pinnedEnd && i + 1 === SEGMENTS - 1)) {
            b.x += dx * f;
            b.y += dy * f;
          }
        }
      }
      pin();
      draw();
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce, mended]);

  const toSvg = (x: number, y: number): Pt => {
    const m = svg.current?.getScreenCTM();
    if (!m) return ANCHOR;
    const pt = new DOMPoint(x, y).matrixTransform(m.inverse());
    return { x: pt.x, y: pt.y };
  };
  const distToEye = (p: Pt) => Math.hypot(p.x - EYE.x, p.y - EYE.y);
  const release = () => {
    drag.current = null;
    setGrabbed(false);
    setNear(false);
  };
  const mend = () => {
    release();
    setSpin((s) => s + 360);
    onMend(true);
  };

  const thread = { fill: "none", stroke: RED, strokeWidth: THREAD, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const sew = (delay: number, duration: number) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration, delay, ease: "easeInOut" as const } };

  return (
    <div className="w-full max-w-176 select-none">
      <p className="sr-only">Error 404</p>
      <p className="sr-only" aria-live="polite">
        {mended ? "Stitch mended." : ""}
      </p>
      <svg ref={svg} viewBox="0 0 960 380" className="h-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="btn-face" cx="40%" cy="35%" r="75%">
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="var(--color-cotton)" />
          </radialGradient>
          <linearGradient id="needle-steel" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="var(--color-chambray)" />
            <stop offset="45%" stopColor="white" />
            <stop offset="100%" stopColor="var(--color-slate)" />
          </linearGradient>
        </defs>

        {/* Behind: under the first 4, and out from under the button */}
        <motion.path d="M -70 206 C 40 176, 140 214, 252 186" {...thread} {...sew(0.7, 0.7)} />
        {/* The knot the thread starts from */}
        <motion.g initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, type: "spring", stiffness: 400, damping: 14 }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <circle cx="-70" cy="206" r="11" fill={RED} />
          <path d="M -76 201 q 6 8 12 0" fill="none" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
        <motion.path d="M 480 210 C 520 232, 560 204, 600 192" {...thread} {...sew(2.05, 0.3)} />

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

        {/* The 0: a shirt button. Click it to give it a spin. */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center", cursor: reduce ? "default" : "pointer" }}
          initial={reduce ? false : { rotate: -200, scale: 0.4, opacity: 0 }}
          animate={{ rotate: spin, scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 90, damping: 13, delay: spin ? 0 : 0.15 }}
          onClick={() => !reduce && setSpin((s) => s + 360)}
        >
          <circle cx="458" cy="196" r="128" fill="var(--color-ink)" opacity="0.45" />
          <circle cx="450" cy="180" r="128" fill="url(#btn-face)" />
          <circle cx="450" cy="180" r="128" fill="none" stroke="var(--color-chambray)" strokeWidth="4" />
          <circle cx="450" cy="180" r="100" fill="none" stroke="var(--color-line)" strokeWidth="10" />
          <circle cx="450" cy="180" r="92" fill="none" stroke="white" strokeWidth="2" opacity="0.8" />
          {HOLES.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="13" fill="var(--color-ink)" />
              <circle cx={x - 3} cy={y - 3} r="13" fill="none" stroke="var(--color-chambray)" strokeWidth="2" opacity="0.6" />
            </g>
          ))}
          <path d="M 420 150 L 480 210 M 480 150 L 420 210" {...thread} />
        </motion.g>

        {/* In front: up into the first hole, then over the second 4 to the crossbar's edge */}
        <motion.path d="M 252 186 C 318 172, 362 118, 420 150" {...thread} {...sew(1.35, 0.35)} />
        <motion.path d="M 590 194 C 652 192, 700 234, 760 234 L 826 238" {...thread} {...sew(2.05, 0.5)} />

        {/* The needle, with the eye the loose end can be threaded through */}
        <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.5 }}>
          <g transform={`rotate(8 ${EYE.x} ${EYE.y})`}>
            <path
              d={`M ${EYE.x - 5.5} ${EYE.y - 6} Q ${EYE.x - 5.5} ${EYE.y - 18} ${EYE.x} ${EYE.y - 18} Q ${EYE.x + 5.5} ${EYE.y - 18} ${EYE.x + 5.5} ${EYE.y - 6} L ${EYE.x + 3.6} ${EYE.y + 92} L ${EYE.x} ${EYE.y + 136} L ${EYE.x - 3.6} ${EYE.y + 92} Z`}
              fill="url(#needle-steel)"
            />
            <ellipse cx={EYE.x} cy={EYE.y} rx="2.2" ry="9" fill="var(--color-ink)" />
          </g>
          {/* Threaded: the end passes through the eye and falls on the far side */}
          {mended && (
            <motion.path
              d={`M ${EYE.x} ${EYE.y} C ${EYE.x + 16} ${EYE.y + 4}, ${EYE.x + 22} ${EYE.y + 28}, ${EYE.x + 14} ${EYE.y + 54}`}
              {...thread}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          )}
          {mended && !reduce && (
            <motion.circle
              cx={EYE.x}
              cy={EYE.y}
              r="14"
              fill="none"
              stroke="white"
              strokeWidth="2"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              initial={{ scale: 0.6, opacity: 0.9 }}
              animate={{ scale: 3.2, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            />
          )}
          {!mended && (
            <circle cx={EYE.x} cy={EYE.y} r={near ? 30 : 22} fill="none" stroke={near ? "white" : RED} strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 5" />
          )}
        </motion.g>

        {/* The loose end: a rope you can pull */}
        <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.2 }}>
          <path ref={rope} d={ropePath(restingRope())} {...thread} />
          <g
            ref={tip}
            transform={`translate(${ANCHOR.x} ${ANCHOR.y + (SEGMENTS - 1) * LINK})`}
            style={{ cursor: mended || reduce ? "default" : grabbed ? "grabbing" : "grab", opacity: mended ? 0 : 1, touchAction: "none" }}
            onPointerDown={(e) => {
              if (mended || reduce) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = toSvg(e.clientX, e.clientY);
              setGrabbed(true);
              setTouched(true);
            }}
            onPointerMove={(e) => {
              if (!drag.current) return;
              drag.current = toSvg(e.clientX, e.clientY);
              const d = distToEye(drag.current);
              if (d < 30) mend();
              else setNear(d < 58);
            }}
            onPointerUp={() => {
              if (drag.current && distToEye(drag.current) < 58) mend();
              else release();
            }}
            onPointerCancel={release}
          >
            <circle r="34" fill="transparent" />
            {/* A quiet hint that the end can be picked up, until it has been */}
            {!reduce && !touched && !mended && (
              <motion.circle
                r="20"
                cy="8"
                fill="none"
                stroke="white"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeDasharray="3 4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [0.85, 1.15, 0.85], opacity: 1 }}
                transition={{ opacity: { delay: 3.2, duration: 0.4 }, scale: { delay: 3.2, duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
              />
            )}
            <path d="M 0 0 l -11 16 M 0 0 l 2 20 M 0 0 l 13 13" stroke={RED} strokeWidth="3" strokeLinecap="round" />
          </g>
        </motion.g>
      </svg>

      <button
        type="button"
        onClick={() => (mended ? onMend(false) : mend())}
        className="group mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm text-chambray outline-none transition-colors hover:border-white hover:text-white focus-visible:ring-2 focus-visible:ring-selvedge"
      >
        <Scissors className="ico-nudge h-4 w-4" aria-hidden="true" />
        {mended ? "Snip it again" : "Mend the stitch"}
      </button>
    </div>
  );
}
