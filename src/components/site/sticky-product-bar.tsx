"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AddToRequest } from "./add-to-request";
import type { RequestItem } from "./request-list";

/** Slides up once the main call-to-action has scrolled out of view, so buyers can act from anywhere on the page. */
export function StickyProductBar({
  item,
  watchId,
}: {
  item: RequestItem & { image: string; code: string };
  watchId: string;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return;
    const io = new IntersectionObserver(
      ([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [watchId]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-bar", show);
    return () => document.documentElement.removeAttribute("data-bar");
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="glass fixed inset-x-0 bottom-0 z-40"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        >
          <div className="shell flex items-center gap-4 py-3">
            <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-mist sm:block">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{item.name}</p>
              <p className="code text-sm text-slate">{item.code}</p>
            </div>
            <div className="hidden sm:block">
              <AddToRequest item={item} />
            </div>
            <Link href="/inquiry" className="btn btn-red min-h-11 px-5 text-sm">
              Get a quote
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
