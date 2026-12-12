import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FileCheck2,
  Layers,
  PackageCheck,
  Ruler,
} from "lucide-react";
import { Hero } from "@/components/home/hero";
import { Pathways } from "@/components/home/pathways";
import { ProcessScroll } from "@/components/home/process-scroll";
import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/site/product-card";
import { CtaBanner } from "@/components/site/cta-banner";
import { getFeaturedProducts } from "@/lib/catalog";
import { CERTIFICATES, DEMO_LABEL, INSIGHTS } from "@/data/content";

const REASONS = [
  {
    icon: Layers,
    title: "One supplier from yarn to garment",
    text: "Spinning, weaving, dyeing, washing and stitching sit inside one group, so one team answers for the result.",
  },
  {
    icon: Ruler,
    title: "Specifications you can check",
    text: "Every article carries a code, composition, weight and finish, confirmed in writing before sampling.",
  },
  {
    icon: PackageCheck,
    title: "Sampling before commitment",
    text: "Develop and approve samples on the construction you will produce, before any bulk order is placed.",
  },
  {
    icon: FileCheck2,
    title: "Compliance documents on request",
    text: "Certificate scope, holder and validity are shared openly for your due-diligence file.",
  },
];

export default async function HomePage() {
  const featured = await getFeaturedProducts();
  return (
    <>
      <Hero products={featured} />

      <section
        className="overflow-hidden border-b border-line bg-white py-10 text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-tight tracking-tight"
        aria-hidden="true"
      >
        <Marquee
          items={["Spinning", "Weaving", "Dyeing", "Washing", "Stitching"]}
        />
        <Marquee
          items={["Denim fabric", "Denim garments", "Knitwear", "Yarn"]}
          reverse
          stroke
          className="mt-2"
        />
      </section>

      <section id="pathways" className="bg-white py-20 sm:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">What we make</p>
              <h2 className="title mt-4 max-w-[18ch]">
                Three ways into one integrated mill.
              </h2>
            </div>
            <p className="lede max-w-[40ch]">
              Denim and knitwear get equal weight. Pick the range your programme
              starts from.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <Pathways />
          </Reveal>
        </div>
      </section>

      <ProcessScroll />

      <section className="bg-cotton py-20 sm:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Featured articles</p>
              <h2 className="title mt-4 max-w-[16ch]">
                Start a request from a real article.
              </h2>
            </div>
            <Link href="/catalog" className="btn btn-ink group">
              View all articles
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <p className="kicker">Why buyers work with MDM</p>
            <h2 className="title mt-4">A young mill with a group behind it.</h2>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              <div className="rounded-[28px] bg-ink p-7 text-white">
                <dt className="text-chambray">Mekotex Group founded</dt>
                <dd className="mt-2 text-6xl font-extralight tracking-tight">
                  1979
                </dd>
              </div>
              <div className="rounded-[28px] bg-mist p-7">
                <dt className="text-slate">Meko Denim Mills incorporated</dt>
                <dd className="mt-2 text-6xl font-extralight tracking-tight">
                  2021
                </dd>
              </div>
            </dl>
            <Link
              href="/about"
              className="link-u mt-8 inline-block text-lg font-medium"
            >
              Read our story
            </Link>
          </Reveal>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08} className="group">
                <span className="icon-pop icon-pop-ink flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-ink">
                  <r.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-medium tracking-tight">
                  {r.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
        <div className="twill absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker kicker-light">Compliance</p>
              <h2 className="title mt-4 max-w-[20ch]">
                Certificates, with scope and validity on the page.
              </h2>
            </div>
            <Link href="/certifications" className="btn btn-light">
              See all certificates
            </Link>
          </Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            {CERTIFICATES.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <span className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-base transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink sm:text-lg">
                  <span
                    className="h-2 w-2 rounded-full bg-selvedge"
                    aria-hidden="true"
                  />
                  {c.name}
                </span>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-chambray">
            {DEMO_LABEL}. Certificate details are shown for layout review until
            MDM supplies its records.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Insights</p>
              <h2 className="title mt-4 max-w-[18ch]">
                Notes for sourcing and product teams.
              </h2>
            </div>
            <Link href="/insights" className="link-u text-lg font-medium">
              All insights
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {INSIGHTS.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link
                  href={`/insights/${post.slug}`}
                  className="lift group flex h-full flex-col rounded-[28px] border border-line p-8 hover:border-ink hover:bg-ink hover:text-white"
                >
                  <p className="text-sm font-medium text-indigo group-hover:text-chambray">
                    {post.category} · {post.readingTime}
                  </p>
                  <h3 className="mt-4 flex-1 text-2xl font-normal leading-snug tracking-tight">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-slate group-hover:text-white/80">
                    {post.excerpt}
                  </p>
                  <span className="mt-6 flex h-10 w-10 items-center justify-center rounded-full bg-mist text-ink transition-colors duration-300 group-hover:bg-white">
                    <span className="arrow-swap h-4 w-4">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
