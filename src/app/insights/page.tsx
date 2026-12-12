import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { INSIGHTS } from "@/data/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical notes on denim and knitwear sourcing, specifications and compliance.",
};

export default function InsightsPage() {
  const [lead, ...rest] = INSIGHTS;
  return (
    <>
      <PageHero
        kicker="Insights"
        title="Notes for sourcing and product teams."
        lede="Short, practical writing on specifications, sampling and compliance, from the mill floor."
        crumbs={[{ label: "Insights" }]}
      />
      <section className="bg-white py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <Link
              href={`/insights/${lead.slug}`}
              className="shine group relative isolate block overflow-hidden rounded-[36px] bg-ink p-8 text-white sm:p-14"
            >
              <div
                className="twill absolute inset-0 -z-10"
                aria-hidden="true"
              />
              <p className="text-chambray">
                {lead.category} · {lead.date} · {lead.readingTime}
              </p>
              <h2 className="mt-5 max-w-[22ch] text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight tracking-tight">
                {lead.title}
              </h2>
              <p className="mt-5 max-w-[60ch] text-lg text-white/80">
                {lead.excerpt}
              </p>
              <span className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:scale-110">
                <span className="arrow-swap h-6 w-6"><ArrowUpRight className="h-6 w-6" aria-hidden="true" /><ArrowUpRight className="h-6 w-6" aria-hidden="true" /></span>
              </span>
            </Link>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 2) * 0.08}>
                <Link
                  href={`/insights/${post.slug}`}
                  className="lift group flex h-full flex-col rounded-[28px] border border-line p-8 hover:border-ink"
                >
                  <p className="text-sm font-medium text-indigo">
                    {post.category} · {post.readingTime}
                  </p>
                  <h3 className="mt-4 text-2xl font-normal leading-snug tracking-tight group-hover:underline group-hover:decoration-selvedge group-hover:decoration-2 group-hover:underline-offset-4">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-slate">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-sm text-slate">{post.date}</p>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
                      <span className="arrow-swap h-4 w-4"><ArrowUpRight className="h-4 w-4" aria-hidden="true" /><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
