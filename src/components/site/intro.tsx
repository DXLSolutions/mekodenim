"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { lockScroll } from "@/lib/scroll-lock";

const IntroContext = createContext({ ready: true });
export const useIntro = () => useContext(IntroContext);

const SEEN = "mdm-intro-seen";

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(true);
  const [ready, setReady] = useState(false);
  // Progress is written straight to the DOM: no React re-render per frame.
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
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
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const p = (1 - Math.pow(1 - t, 3)) * 100;
      if (countRef.current) countRef.current.textContent = String(Math.round(p));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p / 100})`;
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
            className="intro fixed inset-0 z-200 flex items-center justify-center overflow-hidden bg-ink text-white"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            style={{ willChange: "transform" }}
          >
            <div className="twill absolute inset-0" />
            {/* Warp threads drawing down the screen */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {Array.from({ length: 14 }, (_, i) => (
                <motion.line
                  key={i}
                  x1={4 + i * 7}
                  x2={4 + i * 7}
                  y1="0"
                  y2="100"
                  stroke={i % 5 === 2 ? "var(--color-selvedge)" : "var(--color-chambray)"}
                  strokeOpacity={i % 5 === 2 ? 0.6 : 0.18}
                  strokeWidth="0.08"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: i * 0.03,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </svg>

            <div className="relative text-center">
              <div className="flex justify-center overflow-hidden">
                {"MDM".split("").map((l, i) => (
                  <motion.span
                    key={i}
                    className="text-[clamp(4.5rem,15vw,10rem)] font-light leading-none tracking-[0.14em]"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {l}
                  </motion.span>
                ))}
              </div>
              <motion.p
                className="mt-3 text-lg font-light text-chambray"
                initial={{ opacity: 0, letterSpacing: "0em" }}
                animate={{ opacity: 1, letterSpacing: "0.32em" }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Meko Denim Mills
              </motion.p>
            </div>

            <div className="absolute inset-x-6 bottom-10 sm:inset-x-14">
              <div className="mb-3 flex items-end justify-between text-sm text-chambray">
                <span>Innovating textiles with technology</span>
                <span ref={countRef} className="text-3xl font-light tabular-nums text-white">
                  0
                </span>
              </div>
              <div className="h-1 overflow-hidden rounded bg-white/10">
                <div
                  ref={barRef}
                  className="selvedge-rule h-1 origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
