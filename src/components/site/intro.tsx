"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { lockScroll } from "@/lib/scroll-lock";
import { MARK_STITCH, MARK_THREAD } from "./logo";

const IntroContext = createContext({ ready: true });
export const useIntro = () => useContext(IntroContext);

const SEEN = "mdm-intro-seen";
const DURATION = 1700;
const ease = [0.16, 1, 0.3, 1] as const;
const curtain = [0.76, 0, 0.24, 1] as const;

/**
 * First-visit intro, "the seam". On indigo cloth the M is sewn as one thread, the name rises, and a
 * selvedge seam runs across the screen as the loader. When it reaches the edge, the cloth is cut
 * along that seam: the top half lifts away, the bottom half drops, and the page is underneath.
 * Shown once per session; skipped entirely under reduced motion.
 */
export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(true);
  const [ready, setReady] = useState(false);
  // Progress is written straight to the DOM: no React re-render per frame.
  const countRef = useRef<HTMLSpanElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const value = useMemo(() => ({ ready }), [ready]);
  const releaseRef = useRef<() => void>(() => {});

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
    } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- skip intro on repeat visits
      setShow(false);
      setReady(true);
      return;
    }
    lockScroll(true);
    let released = false;
    const release = () => {
      if (!released) {
        released = true;
        lockScroll(false);
      }
    };
    releaseRef.current = release;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // Ease-in-out: the seam starts gently, runs, then settles at the edge.
      const p = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      if (countRef.current) countRef.current.textContent = String(Math.round(p * 100)).padStart(3, "0");
      if (seamRef.current) seamRef.current.style.transform = `scaleX(${p})`;
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        try {
          sessionStorage.setItem(SEEN, "1");
        } catch {}
        setShow(false);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      release();
    };
  }, []);

  return (
    <IntroContext.Provider value={value}>
      {children}
      <AnimatePresence
        onExitComplete={() => {
          releaseRef.current();
          setReady(true);
        }}
      >
        {show && (
          <motion.div
            key="intro"
            aria-hidden="true"
            className="intro fixed inset-0 z-200 text-white"
            exit={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* The two halves of the cloth, cut along the seam on exit */}
            <motion.div
              className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-ink"
              exit={{ y: "-100%" }}
              transition={{ duration: 0.8, delay: 0.15, ease: curtain }}
            >
              <div className="twill absolute inset-0" />
            </motion.div>
            <motion.div
              className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-ink"
              exit={{ y: "100%" }}
              transition={{ duration: 0.8, delay: 0.15, ease: curtain }}
            >
              <div className="twill absolute inset-0" />
            </motion.div>

            {/* Everything sewn on the cloth fades as the cut begins */}
            <motion.div className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {/* Mark and name sit on the top half, just above the seam */}
              <div className="absolute inset-x-0 bottom-1/2 flex flex-col items-center pb-10 sm:pb-14">
                <svg viewBox="0 0 40 40" className="h-24 w-24 overflow-visible sm:h-28 sm:w-28">
                  <motion.path
                    d={MARK_THREAD}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.95, delay: 0.1, ease: "easeInOut" }}
                  />
                  <motion.path
                    d={MARK_STITCH}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="2.4 2.2"
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    transition={{ duration: 0.5, delay: 0.75 }}
                  />
                  <motion.circle
                    cx="35"
                    cy="34"
                    r="2.7"
                    fill="var(--color-selvedge)"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1, type: "spring", stiffness: 420, damping: 14 }}
                  />
                </svg>
                <div className="mt-6 overflow-hidden">
                  <motion.p
                    className="text-[clamp(2.2rem,6vw,3.6rem)] font-light leading-none tracking-[-0.03em]"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.45, ease }}
                  >
                    Meko Denim Mills
                  </motion.p>
                </div>
              </div>

              {/* The seam: the loader, and the line the cloth is cut along */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                <div className="h-1 bg-white/10">
                  <div ref={seamRef} className="selvedge-rule h-1 origin-left" style={{ transform: "scaleX(0)" }} />
                </div>
              </div>

              <div className="absolute inset-x-6 top-1/2 mt-6 flex items-start justify-between text-sm text-chambray sm:inset-x-14">
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                  Karachi, since 1979
                </motion.span>
                <span className="code text-base text-white">
                  <span ref={countRef}>000</span>
                  <span className="text-chambray">%</span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
