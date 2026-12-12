"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useSpring,
  useTransform,
} from "motion/react";
import { Search, SearchX, X } from "lucide-react";
import type { Product } from "@/data/products";
import { CATEGORIES } from "@/data/company";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
// Cards glide to their new slot on a soft spring when the filter changes.
const layoutSpring = {
  type: "spring",
  stiffness: 140,
  damping: 22,
  mass: 0.9,
} as const;

function Count({ value }: { value: number }) {
  const spring = useSpring(value, { stiffness: 120, damping: 20 });
  const text = useTransform(spring, (v) => Math.round(v));
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

export function CatalogBrowser({
  products,
  initialCategory = "all",
}: {
  products: Product[];
  initialCategory?: string;
}) {
  const [cat, setCat] = useState(initialCategory);
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });
  // The first reveal staggers card by card; later filter changes respond quickly.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setSettled(true), 900);
    return () => clearTimeout(t);
  }, [inView]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!term ||
          [p.name, p.code, p.summary, ...p.specs.map((s) => s.value)]
            .join(" ")
            .toLowerCase()
            .includes(term)),
    );
  }, [cat, q, products]);

  const tabs = [{ slug: "all", name: "All articles" }, ...CATEGORIES];

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar lg:flex-wrap"
          role="tablist"
          aria-label="Filter by category"
        >
          {tabs.map((t) => {
            const count =
              t.slug === "all"
                ? products.length
                : products.filter((p) => p.category === t.slug).length;
            const active = cat === t.slug;
            return (
              <motion.button
                key={t.slug}
                role="tab"
                aria-selected={active}
                onClick={() => setCat(t.slug)}
                whileTap={{ scale: 0.96 }}
                className={cn(
                  "relative shrink-0 rounded-full px-5 py-3 font-medium transition-colors duration-300",
                  active ? "text-white" : "text-ink hover-fine:hover:bg-mist",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="cat-tab"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  {t.name}
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs transition-colors duration-300",
                      active
                        ? "bg-white/15 text-chambray"
                        : "bg-mist text-slate",
                    )}
                  >
                    {count}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.label
          className="relative w-full lg:max-w-sm"
          animate={{ scale: focused ? 1.015 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <span className="sr-only">Search articles</span>
          <motion.span
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
            animate={{
              rotate: focused ? -12 : 0,
              color: focused ? "var(--color-ink)" : "var(--color-slate)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </motion.span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search by name, code or composition"
            className="field rounded-full pl-12 pr-12"
          />
          <AnimatePresence>
            {q && (
              <motion.button
                type="button"
                onClick={() => setQ("")}
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="absolute right-3 top-[calc(50%-1rem)] flex h-8 w-8 items-center justify-center rounded-full bg-mist hover:bg-chambray/50"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.label>
      </div>

      <p className="mt-6 text-slate" aria-live="polite">
        Showing <Count value={results.length} />{" "}
        {results.length === 1 ? "article" : "articles"}
        {q && (
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-ink"
          >
            {" "}
            for “{q}”
          </motion.span>
        )}
      </p>

      <h2 className="sr-only">Articles</h2>
      <div
        ref={gridRef}
        className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={
                inView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 40, scale: 0.97 }
              }
              exit={{
                opacity: 0,
                scale: 0.92,
                filter: "blur(4px)",
                transition: { duration: 0.3, ease: "easeIn" },
              }}
              transition={{
                layout: layoutSpring,
                default: {
                  duration: 0.7,
                  delay: !settled ? i * 0.08 : Math.min(i, 5) * 0.04,
                  ease,
                },
              }}
            >
              <ProductCard product={p} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5, ease }}
            className="mt-6 rounded-[28px] bg-mist p-10 text-center"
          >
            <motion.span
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white"
              initial={{ rotate: -20, scale: 0.6 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 14,
                delay: 0.1,
              }}
            >
              <SearchX className="h-7 w-7" aria-hidden="true" />
            </motion.span>
            <p className="mt-5 text-xl font-medium">No articles match “{q}”.</p>
            <p className="mt-2 text-slate">
              Try a composition like “cotton” or a code like “MDM-DF”, or send
              us the spec and we will check.
            </p>
            <button
              type="button"
              onClick={() => {
                setQ("");
                setCat("all");
              }}
              className="btn btn-ink mt-6"
            >
              Show all articles
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
