import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { CATEGORIES, COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meko Denim Mills was incorporated in 2021 within the Mekotex Group, established in 1979.",
};

const TIMELINE = [
  {
    year: "1979",
    title: "Mekotex Group founded",
    text: "The group is established in Karachi by the late Mr. Abdul Majid Qasim.",
  },
  {
    year: "2021",
    title: "Meko Denim Mills incorporated",
    text: "MDM is set up as the group’s vertically integrated denim and knitwear manufacturer.",
  },
  {
    year: "Today",
    title: "Serving global brands",
    text: "Denim fabric, denim garments and knitwear for brands and private-label retailers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About MDM"
        title="A young mill inside an established group."
        lede={`${COMPANY.legalName} was incorporated in 2021 and is part of the Mekotex Group, established in 1979.`}
        image={CATEGORIES[1].image}
        crumbs={[{ label: "About" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="title">Engineering tomorrow’s denim.</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate">
              <p>
                Meko Denim Mills is a Karachi-based B2B manufacturer of denim
                fabric, denim garments and knitwear. Spinning, weaving, dyeing
                and processing, washing and stitching sit inside the group.
              </p>
              <p>
                We work with sourcing and merchandising teams, private-label
                retailers and product developers who need clear specifications,
                honest documentation and samples made on the construction they
                will order.
              </p>
            </div>
          </Reveal>
          <Reveal
            delay={0.1}
            className="relative aspect-4/3 overflow-hidden rounded-4xl bg-mist"
          >
            <Image
              src={CATEGORIES[0].image}
              alt={CATEGORIES[0].imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="twill absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <h2 className="title">Our timeline</h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-3">
            {/* The rule runs through the year dots: year line (3rem) + gap (1.25rem) + half a dot (0.625rem) */}
            <li
              className="selvedge-rule absolute left-0 right-0 top-[calc(4.875rem-2px)] hidden rounded md:block"
              aria-hidden="true"
            />
            {TIMELINE.map((t, i) => (
              <Reveal
                as="li"
                key={t.year}
                delay={i * 0.12}
                className="relative"
              >
                <p className="text-5xl font-extralight">{t.year}</p>
                <span
                  className="relative mt-5 block h-5 w-5 rounded-full border-4 border-ink bg-selvedge"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-2xl font-normal">{t.title}</h3>
                <p className="mt-2 max-w-[34ch] text-white/80">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
