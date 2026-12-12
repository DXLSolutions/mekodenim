"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCw } from "lucide-react";
import { FaultScreen, useRequestedPath } from "@/components/site/fault-screen";
import { COMPANY } from "@/data/company";

/**
 * Runtime error, "the loom stopped". The thread runs in and snarls into a knot. The page offers to
 * rethread (retry), and writes the fault up with its reference so a buyer can quote it.
 */
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const path = useRequestedPath();
  const digest =
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : "";
  const reference = digest
    ? `ERR-${digest.slice(0, 10).toUpperCase()}`
    : "Not available";

  useEffect(() => {
    console.error(error);
  }, [error]);

  const subject = encodeURIComponent(
    `Website error ${digest ? reference : ""}`.trim(),
  );
  const body = encodeURIComponent(
    `Page: ${path}\nReference: ${reference}\n\nWhat I was doing:\n`,
  );

  return (
    <FaultScreen
      figure={<Knot />}
      title="The loom stopped."
      lede="Something went wrong on our side while this page was loading. Rethread it and try again."
      actions={
        <>
          <button
            type="button"
            onClick={() => retry()}
            className="btn btn-light group"
          >
            <RotateCw className="ico-tick h-4 w-4" aria-hidden="true" />
            Rethread and try again
          </button>
          <Link href="/" className="btn btn-ghost text-white">
            Go to home
          </Link>
        </>
      }
      rows={[
        ["Reference", reference],
        ["Status", "Interrupted"],
        ["Page", path || "…"],
        ["Next step", "Try again"],
      ]}
      note={
        <>
          Still stuck?{" "}
          <a
            href={`mailto:${COMPANY.email}?subject=${subject}&body=${body}`}
            className="link-u text-white"
          >
            Email the mill
          </a>{" "}
          with the reference.
        </>
      }
    />
  );
}

/** A thread that runs in and snarls into a knot, which keeps tightening gently. */
function Knot() {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 600 230"
      className="h-auto w-full max-w-152 overflow-visible"
      aria-hidden="true"
    >
      <motion.path
        d="M -40 150 C 70 130, 150 170, 250 140 C 330 116, 360 60, 320 50 C 270 38, 250 120, 300 140 C 350 160, 410 100, 380 70 C 350 42, 300 96, 340 120 C 380 146, 440 128, 470 150 C 500 172, 520 196, 548 214"
        fill="none"
        stroke="var(--color-selvedge)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.2, ease: "easeInOut" }}
      />
      <motion.circle
        cx="-40"
        cy="150"
        r="5"
        fill="var(--color-selvedge)"
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 400, damping: 14 }}
      />
      {/* The knot pulls tight and eases, over and over */}
      <motion.circle
        cx="335"
        cy="100"
        r="62"
        fill="none"
        stroke="white"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        animate={
          reduce
            ? { opacity: 1 }
            : { scale: [1, 0.92, 1], opacity: 1, rotate: 360 }
        }
        transition={
          reduce
            ? undefined
            : {
                opacity: { delay: 2, duration: 0.4 },
                scale: {
                  delay: 2,
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  delay: 2,
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                },
              }
        }
      />
      <path
        d="M 548 214 l -6 12 M 548 214 l 3 13 M 548 214 l 10 8"
        stroke="var(--color-selvedge)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
