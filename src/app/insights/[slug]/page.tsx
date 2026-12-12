import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { INSIGHTS } from "@/data/content";
import { HERO_IMAGE } from "@/data/company";

export function generateStaticParams() {
  return INSIGHTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function InsightPage({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const others = INSIGHTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <PageHero
        kicker={`${post.category} · ${post.readingTime}`}
        title={post.title}
        lede={post.excerpt}
        image={HERO_IMAGE}
        crumbs={[
          { label: "Insights", href: "/insights" },
          { label: post.category },
        ]}
      />
      <article className="bg-white py-16 sm:py-24">
        <div className="shell">
          <div className="mx-auto max-w-[68ch]">
            <p className="text-slate">Published {post.date}</p>
            <div className="mt-8 space-y-6 font-serif text-[1.2rem] leading-[1.75] text-ink">
              {post.body.map((para, i) => (
                <Reveal key={i} y={16}>
                  <p
                    className={
                      i === 0
                        ? "text-[1.55rem] leading-normal"
                        : undefined
                    }
                  >
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>
            <div className="selvedge-rule mt-14 w-24 rounded" />
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/insights/${o.slug}`}
                  className="rounded-3xl border border-line p-6 transition-colors hover:border-ink"
                >
                  <p className="text-sm text-indigo">Read next</p>
                  <p className="mt-2 text-lg font-medium leading-snug">
                    {o.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
