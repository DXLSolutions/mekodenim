"use client";

import { Check, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useRequestList, type RequestItem } from "./request-list";
import { cn } from "@/lib/utils";

export function AddToRequest({ item, size = "md", className }: { item: RequestItem; size?: "md" | "lg"; className?: string }) {
  const { has, toggle } = useRequestList();
  const added = has(item.slug);
  return (
    <button
      type="button"
      onClick={() => toggle(item)}
      aria-pressed={added}
      className={cn(
        "btn",
        size === "lg" ? "min-h-14 w-full text-base" : "min-h-11 px-5 text-sm",
        added ? "btn-ink" : "btn-ghost text-ink",
        className,
      )}
    >
      <motion.span key={String(added)} initial={{ rotate: -90, scale: 0.4 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}>
        {added ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
      </motion.span>
      {added ? "In your request list" : "Add to request list"}
    </button>
  );
}
