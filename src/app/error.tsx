"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { RotateCw } from "lucide-react";
import { FaultScreen, useRequestedPath } from "@/components/site/fault-screen";
import { COMPANY } from "@/data/company";

/**
 * Runtime error, "the loom stopped". The thread has snarled into a knot. Pull its loose end straight
 * (or press the button) and the knot comes undone and the page rethreads: it retries. Let go halfway
 * and the knot pulls tight again. The fault is written up with its reference so a buyer can quote it.
 */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  const path = useRequestedPath();
  const reduce = useReducedMotion();
  const digest =
    typeof error === "object" && error !== null && "digest" in error && typeof error.digest === "string" ? error.digest : "";
  const reference = digest ? `ERR-${digest.slice(0, 10).toUpperCase()}` : "Not available";

  // How far the knot has been pulled out: 0 is the knot, 1 is a straight thread.
  const pull = useMotionValue(0);
  const [retrying, setRetrying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    console.error(error);
  }, [error]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const rethread = () => {
    if (retrying) return;
    setRetrying(true);
    pull.set(1);
    retry();
    // If the page is still failing, the knot snarls back up so it can be tried again.
    timer.current = setTimeout(() => {
      setRetrying(false);
      if (reduce) pull.set(0);
      else animate(pull, 0, { type: "spring", stiffness: 120, damping: 14 });
    }, 1600);
  };
  const untangle = () => {
    if (retrying) return;
    if (reduce) return rethread();
    animate(pull, 1, { duration: 0.9, ease: [0.65, 0, 0.35, 1] }).then(rethread);
  };

  const subject = encodeURIComponent(`Website error ${digest ? reference : ""}`.trim());
  const body = encodeURIComponent(`Page: ${path}\nReference: ${reference}\n\nWhat I was doing:\n`);

  return (
    <FaultScreen
      figure={<Knot pull={pull} retrying={retrying} onDone={rethread} />}
      title="The loom stopped."
      lede="Something went wrong on our side while this page was loading. Pull the thread straight to rethread it and try again."
      actions={
        <>
          <button type="button" onClick={untangle} disabled={retrying} className="btn btn-light group disabled:opacity-70">
            <RotateCw className={`h-4 w-4 ${retrying ? "motion-safe:animate-spin" : "ico-tick"}`} aria-hidden="true" />
            {retrying ? "Rethreading…" : "Rethread and try again"}
          </button>
          <Link href="/" className="btn btn-ghost text-white">
            Go to home
          </Link>
        </>
      }
      rows={[
        ["Reference", reference],
        ["Status", retrying ? "Rethreading" : "Interrupted"],
        ["Page", path || "…"],
        ["Next step", "Try again"],
      ]}
      note={
        <>
          Still stuck?{" "}
          <a href={`mailto:${COMPANY.email}?subject=${subject}&body=${body}`} className="link-u text-white">
            Email the mill
          </a>{" "}
          with the reference.
        </>
      }
    />
  );
}

const RED = "var(--color-selvedge)";

// The snarled thread: one start point and seven cubic segments (22 points).
const KNOT: [number, number][] = [
  [-40, 150],
  [70, 130], [150, 170], [250, 140],
  [330, 116], [360, 60], [320, 50],
  [270, 38], [250, 120], [300, 140],
  [350, 160], [410, 100], [380, 70],
  [350, 42], [300, 96], [340, 120],
  [380, 146], [440, 128], [470, 150],
  [500, 172], [520, 196], [548, 214],
];
// The same thread pulled straight. Each point sits along the line in proportion to how far along the
// knot's control polygon it is, so every in-between shape keeps smooth joins (no kinks while pulling).
const LEGS = KNOT.map((p, j) => (j ? Math.hypot(p[0] - KNOT[j - 1][0], p[1] - KNOT[j - 1][1]) : 0));
const TOTAL = LEGS.reduce((s, l) => s + l, 0);
const STRAIGHT: [number, number][] = LEGS.map((_, j) => [-40 + (810 * LEGS.slice(0, j + 1).reduce((s, l) => s + l, 0)) / TOTAL, 150]);

const at = (t: number) => KNOT.map(([x, y], j) => [x + (STRAIGHT[j][0] - x) * t, y + (STRAIGHT[j][1] - y) * t] as const);

function threadPath(t: number) {
  const p = at(t).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`);
  let d = `M ${p[0]}`;
  for (let i = 1; i < p.length; i += 3) d += ` C ${p[i]}, ${p[i + 1]}, ${p[i + 2]}`;
  return d;
}

const END_FROM = KNOT[KNOT.length - 1];
const END_TO = STRAIGHT[STRAIGHT.length - 1];

function Knot({ pull, retrying, onDone }: { pull: MotionValue<number>; retrying: boolean; onDone: () => void }) {
  const reduce = useReducedMotion();
  const svg = useRef<SVGSVGElement>(null);
  const thread = useRef<SVGPathElement>(null);
  const tip = useRef<SVGGElement>(null);
  const dragging = useRef(false);
  const [grabbed, setGrabbed] = useState(false);
  const [touched, setTouched] = useState(false);
  const ring = useTransform(pull, [0, 0.6], [1, 0]);

  const draw = (t: number) => {
    thread.current?.setAttribute("d", threadPath(t));
    const p = at(t);
    const [ex, ey] = p[p.length - 1];
    const [cx, cy] = p[p.length - 2];
    const a = (Math.atan2(ey - cy, ex - cx) * 180) / Math.PI - 90;
    tip.current?.setAttribute("transform", `translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${a.toFixed(1)})`);
  };
  useMotionValueEvent(pull, "change", draw);

  // Where along the pull the pointer is: its projection onto the line from the knotted end to the straight end.
  const pullAt = (clientX: number, clientY: number) => {
    const m = svg.current?.getScreenCTM();
    if (!m) return 0;
    const pt = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
    const dx = END_TO[0] - END_FROM[0];
    const dy = END_TO[1] - END_FROM[1];
    const t = ((pt.x - END_FROM[0]) * dx + (pt.y - END_FROM[1]) * dy) / (dx * dx + dy * dy);
    return Math.max(0, Math.min(1, t));
  };
  const letGo = () => {
    if (!dragging.current) return;
    dragging.current = false;
    setGrabbed(false);
    if (pull.get() > 0.94) {
      onDone();
    } else if (reduce) {
      pull.set(0);
    } else {
      animate(pull, 0, { type: "spring", stiffness: 160, damping: 12 });
    }
  };

  const tipStart = `translate(${END_FROM[0]} ${END_FROM[1]}) rotate(${((Math.atan2(END_FROM[1] - KNOT[KNOT.length - 2][1], END_FROM[0] - KNOT[KNOT.length - 2][0]) * 180) / Math.PI - 90).toFixed(1)})`;

  return (
    <div className="w-full max-w-176 select-none">
      <p className="sr-only" aria-live="polite">
        {retrying ? "Rethreading, trying the page again." : ""}
      </p>
      <svg ref={svg} viewBox="0 0 800 240" className="h-auto w-full overflow-visible" aria-hidden="true">
        {/* The knot's tension: a dashed ring that eases as the thread comes undone */}
        <motion.g style={{ opacity: ring }}>
          <motion.circle
            cx="335"
            cy="100"
            r="62"
            fill="none"
            stroke="white"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { scale: [1, 0.92, 1], opacity: 1, rotate: 360 }}
            transition={
              reduce
                ? undefined
                : {
                    opacity: { delay: 2, duration: 0.4 },
                    scale: { delay: 2, duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                    rotate: { delay: 2, duration: 30, repeat: Infinity, ease: "linear" },
                  }
            }
          />
        </motion.g>

        <motion.path
          ref={thread}
          d={threadPath(0)}
          fill="none"
          stroke={RED}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.2, ease: "easeInOut" }}
        />

        {/* The knot the thread starts from */}
        <motion.g
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 400, damping: 14 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <circle cx="-40" cy="150" r="10" fill={RED} />
          <path d="M -46 145 q 6 8 12 0" fill="none" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Pulled straight: a ring at the end as the thread catches */}
        {retrying && !reduce && (
          <motion.circle
            cx={END_TO[0]}
            cy={END_TO[1]}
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

        {/* The loose end: pull it to the right */}
        <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.3 }}>
          <g
            ref={tip}
            transform={tipStart}
            style={{ cursor: retrying ? "default" : grabbed ? "grabbing" : "grab", touchAction: "none" }}
            onPointerDown={(e) => {
              if (retrying) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              dragging.current = true;
              setGrabbed(true);
              setTouched(true);
              pull.stop();
            }}
            onPointerMove={(e) => {
              if (!dragging.current) return;
              pull.set(pullAt(e.clientX, e.clientY));
            }}
            onPointerUp={letGo}
            onPointerCancel={letGo}
          >
            <circle r="34" fill="transparent" />
            <path d="M 0 0 l -10 14 M 0 0 l 2 18 M 0 0 l 12 12" stroke={RED} strokeWidth="2.5" strokeLinecap="round" />
            {!reduce && !touched && !retrying && (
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
                transition={{ opacity: { delay: 2.6, duration: 0.4 }, scale: { delay: 2.6, duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
              />
            )}
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
