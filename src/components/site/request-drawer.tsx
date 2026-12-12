"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ClipboardList, Trash2, X } from "lucide-react";
import { useRequestList } from "./request-list";
import { lockScroll } from "@/lib/scroll-lock";

export function RequestDrawer() {
  const { items, open, setOpen, remove, clear } = useRequestList();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    lockScroll(true);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-60"
          role="dialog"
          aria-modal="true"
          aria-label="Request list"
        >
          <motion.button
            type="button"
            aria-label="Close request list"
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            data-lenis-prevent
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
          >
            <div className="flex items-center justify-between border-b border-line p-6">
              <div>
                <h2 className="h-panel">
                  Your request list
                </h2>
                <p className="text-sm text-slate">
                  {items.length} {items.length === 1 ? "item" : "items"} to
                  quote or sample
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-mist hover:bg-chambray/50"
                aria-label="Close"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="scroll-thin flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mist">
                    <ClipboardList className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-lg font-medium">Nothing added yet</p>
                  <p className="mt-1 max-w-[30ch] text-slate">
                    Add fabrics, garments or knitwear from the catalog, then
                    request a quote for all of them at once.
                  </p>
                  <Link
                    href="/catalog"
                    onClick={() => setOpen(false)}
                    className="btn btn-ink mt-6"
                  >
                    Browse the catalog
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.slug}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0, marginTop: 0 }}
                        className="flex items-center gap-4 rounded-2xl border border-line p-3"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-mist">
                          {item.image && (
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium">{item.name}</p>
                          <p className={`text-sm text-slate ${item.code ? "code" : ""}`}>
                            {item.code ??
                              (item.kind === "category"
                                ? "Whole category"
                                : "")}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(item.slug)}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-slate hover:bg-mist hover:text-selvedge"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line p-6">
                <Link
                  href="/inquiry"
                  onClick={() => setOpen(false)}
                  className="btn btn-red w-full"
                >
                  Request a quote for {items.length}{" "}
                  {items.length === 1 ? "item" : "items"}
                </Link>
                <button
                  type="button"
                  onClick={clear}
                  className="mt-3 w-full py-2 text-sm text-slate hover:text-ink"
                >
                  Clear list
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
