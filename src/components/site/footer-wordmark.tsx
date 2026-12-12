"use client";

import { motion } from "motion/react";

const WORD = "MEKODENIM";
const ease = [0.16, 1, 0.3, 1] as const;

/** Full-width brand wordmark: letters rise in from a mask, and lift one by one under the pointer. */
export function FooterWordmark() {
  return (
    <div className="relative select-none" aria-label="Meko Denim" role="img">
      <motion.div
        className="flex justify-between overflow-hidden pb-[0.04em] text-[13.6vw] font-semibold leading-[0.8] tracking-[-0.02em] xl:text-[12.4rem]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        aria-hidden="true"
      >
        {WORD.split("").map((ch, i) => (
          <motion.span
            key={i}
            className="wordmark-letter inline-block"
            variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
            transition={{ duration: 1.1, ease }}
          >
            {ch}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
