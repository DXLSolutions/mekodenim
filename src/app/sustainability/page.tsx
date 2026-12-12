import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { SUSTAINABILITY } from "@/data/content";
import { CATEGORIES } from "@/data/company";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Water, energy, chemistry and materials at Meko Denim Mills.",
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        kicker="Sustainability"
        title="Measured where the water and energy are used."
        lede="Denim is water and chemistry intensive. We report by process stage, state the basis of every figure, and say plainly what is not yet externally assured."
        image={CATEGORIES[0].image}
        crumbs={[{ label: "Sustainability" }]}
      />
      <section className="bg-white py-20 sm:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="title max-w-[16ch]">Operating figures</h2>
            <p className="rounded-full bg-mist px-4 py-2 text-slate">
              {SUSTAINABILITY.period}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SUSTAINABILITY.metrics.map((m, i) => (
              <Reveal
                key={m.label}
                delay={(i % 3) * 0.08}
                className={`lift rounded-[28px] p-8 ${i === 0 ? "bg-ink text-white" : "bg-mist"}`}
              >
                <p className={i === 0 ? "text-chambray" : "text-indigo"}>
                  {m.label}
                </p>
                <p className="mt-4 text-6xl font-extralight tracking-tight">
                  {m.value}
                </p>
                <p className="mt-1 text-lg">{m.unit}</p>
                <p
                  className={`mt-6 border-t pt-4 text-sm ${i === 0 ? "border-white/15 text-white/70" : "border-line text-slate"}`}
                >
                  {m.basis}
                </p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-[70ch] text-slate">
            {SUSTAINABILITY.basis}
          </p>
        </div>
      </section>
      <CtaBanner
        title="Need data for your supplier assessment?"
        text="Ask for our environmental figures, chemical inventory and audit status for your sourcing file."
      />
    </>
  );
}
