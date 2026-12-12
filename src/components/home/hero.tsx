"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, Check, Plus } from "lucide-react";
import { useIntro } from "@/components/site/intro";
import { useRequestList } from "@/components/site/request-list";
import type { Product } from "@/data/products";

const ease = [0.16, 1, 0.3, 1] as const;
const spring = { type: "spring", stiffness: 420, damping: 26 } as const;

/**
 * Home hero (Hallmark redesign, Counter posture). The visual is the job: a mill's swatch card.
 * Buyers pick the cloth they want to feel, each pick joins the request list, and the button
 * carries them to the inquiry.
 */
export function Hero({ products }: { products: Product[] }) {
  const { ready } = useIntro();
  const reduce = useReducedMotion();
  const { has, toggle, items } = useRequestList();
  const swatches = products.slice(0, 6);
  const picked = swatches.filter((p) => has(p.slug)).length;

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: 18 },
          animate: ready ? { y: 0 } : undefined,
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section className="relative isolate overflow-x-clip bg-cotton text-ink">
      <div className="shell grid min-h-svh items-center gap-12 pb-16 pt-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:pb-14 lg:pt-36">
        <div className="min-w-0">
          <motion.h1
            className="text-[clamp(3.1rem,6.6vw,6.25rem)] font-light leading-[0.95] tracking-[-0.045em] [overflow-wrap:break-word]"
            {...rise(0.05)}
          >
            Feel the cloth first.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-[34ch] text-xl leading-relaxed text-slate"
            {...rise(0.15)}
          >
            Pick swatches from the card and request them with your quote.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
            {...rise(0.25)}
          >
            <Link href="/inquiry" className="btn btn-ink min-w-56">
              {picked > 0 ? (
                <>
                  Request swatches
                  <span className="rounded-full bg-white px-2 py-0.5 text-sm tabular-nums text-ink">
                    {picked}
                  </span>
                </>
              ) : (
                "Request a sample"
              )}
            </Link>
            <Link href="/catalog" className="link-u font-medium">
              Explore the catalog
            </Link>
          </motion.div>

          <a
            href="#pathways"
            className="group mt-14 hidden items-center gap-3 text-slate hover:text-ink lg:inline-flex"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-colors duration-300 group-hover:border-ink motion-reduce:transition-none">
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </span>
            Three ranges, one mill
          </a>
        </div>

        <motion.div
          className="min-w-0"
          initial={reduce ? false : { y: 40, rotate: 0 }}
          animate={ready ? { y: 0, rotate: reduce ? 0 : -1.5 } : undefined}
          transition={{ duration: 1.1, delay: 0.2, ease }}
        >
          <SwatchCard
            swatches={swatches}
            has={has}
            toggle={toggle}
            total={items.length}
          />
        </motion.div>
      </div>
    </section>
  );
}

function SwatchCard({
  swatches,
  has,
  toggle,
  total,
}: {
  swatches: Product[];
  has: (slug: string) => boolean;
  toggle: ReturnType<typeof useRequestList>["toggle"];
  total: number;
}) {
  return (
    <div className="relative mx-auto max-w-[640px] lg:max-w-[500px] rounded-[28px] bg-white p-5 shadow-[0_40px_70px_-40px_var(--color-ink),0_2px_0_var(--color-line)] sm:p-7">
      {/* The card's header, as printed on a mill's sample card, with its punched hanging hole */}
      <div className="flex items-start justify-between gap-4 border-b border-dashed border-line pb-5">
        <div>
          <p className="text-2xl font-medium tracking-tight">
            Meko Denim Mills
          </p>
          <p className="mt-1 text-slate">Swatch card, Karachi</p>
        </div>
        <span
          className="mt-1 h-5 w-5 shrink-0 rounded-full bg-cotton shadow-[inset_0_2px_3px_var(--color-line)]"
          aria-hidden="true"
        />
      </div>

      <ul
        className="mt-5 grid grid-cols-3 gap-3 sm:gap-4"
        aria-label="Swatches"
      >
        {swatches.map((p, i) => {
          const on = has(p.slug);
          return (
            <li key={p.slug} className="min-w-0">
              <button
                type="button"
                aria-pressed={on}
                aria-label={`${on ? "Remove" : "Add"} ${p.name} ${on ? "from" : "to"} your request`}
                onClick={() =>
                  toggle({
                    slug: p.slug,
                    name: p.name,
                    code: p.code,
                    kind: "product",
                    image: p.image,
                  })
                }
                className="group block w-full rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-selvedge focus-visible:ring-offset-4"
              >
                <span
                  className={`relative block aspect-square overflow-hidden rounded-2xl bg-mist outline outline-2 outline-offset-2 transition-[outline-color,transform] duration-300 group-hover:-translate-y-1 group-active:scale-[0.97] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${on ? "outline-ink" : "outline-transparent"}`}
                >
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    priority={i < 3}
                    sizes="(min-width: 1024px) 190px, 30vw"
                    className="object-cover"
                  />
                  {/* Pinking-shear edge: the zigzag a cut swatch carries */}
                  <span
                    className="absolute inset-x-0 bottom-0 h-2 bg-white [mask:conic-gradient(from_-45deg_at_bottom,transparent_0_90deg,black_0)_50%/10px_100%]"
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none ${on ? "bg-ink text-white" : "bg-white text-ink"}`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={on ? "on" : "off"}
                        initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        exit={{ scale: 0.4, rotate: 90, opacity: 0 }}
                        transition={spring}
                      >
                        {on ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
                <span className="mt-2.5 line-clamp-2 block text-sm font-medium leading-snug">
                  {p.name}
                </span>
                <span className="block text-sm tabular-nums text-slate">
                  {p.code}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-dashed border-line pt-4 text-slate">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={total}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {total === 0 ? "Nothing picked yet" : `${total} in your request`}
          </motion.p>
        </AnimatePresence>
        <Link href="/catalog" className="link-u text-ink">
          More cloth
        </Link>
      </div>
    </div>
  );
}
