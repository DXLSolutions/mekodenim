"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function SuccessPanel({ title, reference, children }: { title: string; reference: string; children?: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-[32px] border border-line bg-white p-8 text-center shadow-[0_30px_80px_-40px_rgb(2_38_54/0.4)] sm:p-12"
      role="status"
    >
      <motion.span
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success text-white"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
      >
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.4 }} />
        </svg>
      </motion.span>
      <h2 className="mt-7 text-3xl font-normal tracking-tight">{title}</h2>
      <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-mist py-2 pl-5 pr-2">
        <span className="text-slate">Reference</span>
        <span className="font-semibold tracking-wide">{reference}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(reference);
            setCopied(true);
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white hover:bg-chambray/40"
          aria-label="Copy reference"
        >
          {copied ? <Check className="h-4 w-4 text-success" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      <div className="mx-auto mt-6 max-w-[48ch] text-slate">{children}</div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/catalog" className="btn btn-ink">Back to the catalog</Link>
        <Link href="/" className="btn btn-ghost text-ink">Go to home</Link>
      </div>
    </motion.div>
  );
}
