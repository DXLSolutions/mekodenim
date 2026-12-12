import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { CATEGORIES, HERO_IMAGE, OPERATIONS } from "@/data/company";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Spinning, weaving, dyeing and processing, washing and stitching inside one group.",
};

const SERVICES = [
  {
    title: "OEM production",
    text: "Produce to your tech pack, with fabric, wash and trims agreed before bulk.",
  },
  {
    title: "Development support",
    text: "Work from a brief or a reference garment to reach a construction you can approve.",
  },
  {
    title: "Sampling",
    text: "Swatches, lab dips and garment samples on the construction you will order.",
  },
  {
    title: "Documentation",
    text: "Specification sheets, test reports and certificate scope shared for your files.",
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        kicker="Capabilities"
        title="Five operations under one roof."
        lede="Meko Denim Mills runs spinning, weaving, dyeing and processing, washing and stitching within the Mekotex Group, so a programme moves from yarn to packed garment with one accountable partner."
        image={HERO_IMAGE}
        crumbs={[{ label: "Capabilities" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <h2 className="title max-w-[18ch]">
              The route a fabric takes through the mill
            </h2>
          </Reveal>
          <ol className="relative mt-16 space-y-4">
            {OPERATIONS.map((op, i) => (
              <Reveal
                as="li"
                key={op.index}
                delay={i * 0.06}
                className="group grid items-center gap-3 rounded-[28px] border border-line p-7 sm:gap-6 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white sm:grid-cols-[120px_1fr_1.4fr] sm:p-9"
              >
                <span className="text-6xl font-extralight text-indigo group-hover:text-selvedge">
                  {op.index}
                </span>
                <h3 className="text-3xl font-normal tracking-tight">
                  {op.name}
                </h3>
                <p className="text-lg text-slate group-hover:text-white/80">
                  {op.note}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="twill absolute inset-0" aria-hidden="true" />
        <div className="shell relative grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="kicker kicker-light">How we work with buyers</p>
            <h2 className="title mt-4">
              From brief to bulk, in the order you need it.
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 0.08}
                className="lift rounded-[28px] border border-white/15 bg-white/5 p-8 hover:border-white/40 hover:bg-white/10"
              >
                <h3 className="text-2xl font-normal">{s.title}</h3>
                <p className="mt-3 text-white/80">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <h2 className="title">Product ranges</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <Reveal
                key={c.slug}
                delay={i * 0.08}
                className="lift rounded-[28px] bg-mist p-8"
              >
                <h3 className="text-2xl font-medium tracking-tight">
                  {c.name}
                </h3>
                <p className="mt-2 text-indigo">{c.short}</p>
                <p className="mt-4 text-slate">{c.summary}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate">
            Production capacities and machine lists are shared on request once
            confirmed by MDM.
          </p>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
