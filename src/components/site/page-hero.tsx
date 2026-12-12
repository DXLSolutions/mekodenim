"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChevronRight, Home } from "lucide-react";
import { useIntro } from "./intro";
import { WordRise } from "@/components/motion/reveal";
import { Liquid } from "@/components/motion/liquid";

type Crumb = { label: string; href?: string };

export function PageHero({
  kicker,
  title,
  lede,
  image,
  imageAlt = "",
  crumbs,
  children,
}: {
  kicker: string;
  title: string;
  lede?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  const { ready } = useIntro();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink text-white">
      {image ? (
        <motion.div className="absolute inset-0 -z-20" style={{ y }}>
          <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={ready ? { scale: 1 } : undefined} transition={{ duration: 1.8, ease }}>
            <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
      ) : (
        <div className="grid-lines absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_75%_30%,black,transparent_70%)]" />
      )}
      <div className={image ? "absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" : "twill absolute inset-0 -z-10"} />
      <Liquid className="-z-10" />

      <div className="shell relative pb-16 pt-40 sm:pb-20 sm:pt-44 lg:pb-24 lg:pt-52">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-chambray">
              <motion.li initial={{ opacity: 0, x: -8 }} animate={ready ? { opacity: 1, x: 0 } : undefined} transition={{ duration: 0.5 }}>
                <Link href="/" className="crumb inline-flex items-center gap-1.5">
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  Home
                </Link>
              </motion.li>
              {crumbs.map((c, i) => (
                <motion.li
                  key={c.label}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -8 }}
                  animate={ready ? { opacity: 1, x: 0 } : undefined}
                  transition={{ duration: 0.5, delay: 0.08 * (i + 1) }}
                >
                  <ChevronRight className="crumb-sep h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  {c.href ? (
                    <Link href={c.href} className="crumb">{c.label}</Link>
                  ) : (
                    <span className="glass-dark max-w-[24ch] truncate rounded-full px-3 py-1 text-white" aria-current="page">{c.label}</span>
                  )}
                </motion.li>
              ))}
            </ol>
          </nav>
        )}

        <motion.p className="kicker kicker-light" initial={{ opacity: 0, x: -16 }} animate={ready ? { opacity: 1, x: 0 } : undefined} transition={{ duration: 0.7, ease }}>
          {kicker}
        </motion.p>
        <h1 className="mt-5 max-w-[18ch] text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[1] tracking-[-0.04em]">
          <WordRise text={title} play={ready} delay={0.1} />
        </h1>
        {lede && (
          <motion.p
            className="mt-7 max-w-[58ch] text-lg leading-relaxed text-white/85"
            initial={{ y: 18 }}
            animate={ready ? { y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.45, ease }}
          >
            {lede}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ y: 18 }} animate={ready ? { y: 0 } : undefined} transition={{ duration: 0.8, delay: 0.6, ease }} className="mt-9">
            {children}
          </motion.div>
        )}
      </div>
      <motion.div className="selvedge-rule absolute inset-x-0 bottom-0 origin-left" initial={{ scaleX: 0 }} animate={ready ? { scaleX: 1 } : undefined} transition={{ duration: 1.4, delay: 0.3, ease }} />
    </section>
  );
}
