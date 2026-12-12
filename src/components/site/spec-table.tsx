"use client";

import { motion } from "motion/react";

/** Specification rows that slide in one after another as the table scrolls into view. */
export function SpecTable({
  specs,
}: {
  specs: { label: string; value: string }[];
}) {
  return (
    <motion.dl
      className="mt-5 overflow-hidden rounded-3xl border border-line"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
    >
      {specs.map((s, i) => (
        <motion.div
          key={s.label}
          variants={{
            hidden: { opacity: 0, x: -24 },
            show: { opacity: 1, x: 0 },
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`row-hover grid grid-cols-[130px_1fr] gap-4 px-6 py-4 sm:grid-cols-[200px_1fr] ${i % 2 ? "bg-white" : "bg-cotton/60"}`}
        >
          <dt className="text-slate">{s.label}</dt>
          <dd className="font-medium tabular-nums">{s.value}</dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}
