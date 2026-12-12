"use client";

import { useEffect } from "react";

// global-error replaces the root layout, so it carries its own document and styles (no globals.css,
// no web fonts). The colours are the ink, chambray and selvedge tokens.
const INK = "#022636";
const CHAMBRAY = "#a9bccb";
const SELVEDGE = "#c0262d";

/** Last-resort error page, shown only if the root layout itself fails. */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: INK,
          color: "white",
          fontFamily: "'Avenir Next', system-ui, sans-serif",
        }}
      >
        <title>Something went wrong — Meko Denim Mills</title>
        <main style={{ width: "min(36rem, 100% - 3rem)" }}>
          <svg viewBox="0 0 40 40" width="56" height="56" aria-hidden="true">
            <path
              d="M5 34 V12.5 C5 7.2 9.4 6.2 12.4 10.4 L20 21.2 L27.6 10.4 C30.6 6.2 35 7.2 35 12.5 V34"
              fill="none"
              stroke="white"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="35" cy="34" r="2.9" fill={SELVEDGE} />
          </svg>
          <h1
            style={{
              fontSize: "clamp(2.4rem, 7vw, 3.6rem)",
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              margin: "1.5rem 0 0",
            }}
          >
            The loom stopped.
          </h1>
          <p
            style={{
              color: CHAMBRAY,
              fontSize: "1.125rem",
              lineHeight: 1.6,
              margin: "1rem 0 0",
            }}
          >
            The site could not load. Try again, or write to info@mekodenim.com
            if it keeps happening.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginTop: "2rem",
            }}
          >
            <button
              type="button"
              onClick={() => retry()}
              style={{
                minHeight: "3rem",
                padding: "0 1.5rem",
                borderRadius: 999,
                border: 0,
                background: "white",
                color: INK,
                font: "inherit",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* A full reload on purpose: the root layout failed, so client navigation cannot be trusted. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                minHeight: "3rem",
                padding: "0 1.5rem",
                borderRadius: 999,
                border: "1.5px solid white",
                color: "white",
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Go to home
            </a>
          </div>
          <div
            style={{
              marginTop: "3rem",
              height: 4,
              background: `repeating-linear-gradient(90deg, ${SELVEDGE} 0 22px, white 22px 26px)`,
            }}
          />
        </main>
      </body>
    </html>
  );
}
