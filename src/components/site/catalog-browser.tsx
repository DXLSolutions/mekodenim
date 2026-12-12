"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/company";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";

export function CatalogBrowser({ initialCategory = "all" }: { initialCategory?: string }) {
  const [cat, setCat] = useState(initialCategory);
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return PRODUCTS.filter((p) => (cat === "all" || p.category === cat) && (!term || [p.name, p.code, p.summary, ...p.specs.map((s) => s.value)].join(" ").toLowerCase().includes(term)));
  }, [cat, q]);

  const tabs = [{ slug: "all", name: "All articles" }, ...CATEGORIES];

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {tabs.map((t) => {
            const count = t.slug === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === t.slug).length;
            return (
              <button
                key={t.slug}
                role="tab"
                aria-selected={cat === t.slug}
                onClick={() => setCat(t.slug)}
                className={cn("relative rounded-full px-5 py-3 font-medium transition-colors", cat === t.slug ? "text-white" : "text-ink hover:bg-mist")}
              >
                {cat === t.slug && <motion.span layoutId="cat-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">
                  {t.name} <span className={cat === t.slug ? "text-chambray" : "text-slate"}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>
        <label className="relative w-full lg:max-w-sm">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate" aria-hidden="true" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, code or composition" className="field rounded-full pl-12 pr-12" />
          {q && (
            <button type="button" onClick={() => setQ("")} className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-mist" aria-label="Clear search">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <p className="mt-6 text-slate" aria-live="polite">
        Showing {results.length} {results.length === 1 ? "article" : "articles"}
      </p>

      <motion.div layout className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={p} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="mt-6 rounded-[28px] bg-mist p-10 text-center">
          <p className="text-xl font-medium">No articles match “{q}”.</p>
          <p className="mt-2 text-slate">Try a composition like “cotton” or a code like “MDM-DF”, or send us the spec and we will check.</p>
          <button type="button" onClick={() => { setQ(""); setCat("all"); }} className="btn btn-ink mt-6">Show all articles</button>
        </div>
      )}
    </div>
  );
}
