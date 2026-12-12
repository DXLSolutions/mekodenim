import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CircleDashed } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { ProductCard } from "@/components/site/product-card";
import { AddToRequest } from "@/components/site/add-to-request";
import { CtaBanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { CATEGORIES, getCategory } from "@/data/company";
import { getProductsByCategory } from "@/lib/catalog";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/catalog/[category]">): Promise<Metadata> {
  const c = getCategory((await params).category);
  return c
    ? {
        title: c.name,
        description: c.summary,
        openGraph: { images: [c.image] },
      }
    : {};
}

export default async function CategoryPage({
  params,
}: PageProps<"/catalog/[category]">) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const products = await getProductsByCategory(category.slug);

  return (
    <>
      <PageHero
        kicker={category.short}
        title={category.name}
        lede={category.intro}
        image={category.image}
        imageAlt={category.imageAlt}
        crumbs={[
          { label: "Catalog", href: "/catalog" },
          { label: category.name },
        ]}
      >
        <div className="max-w-sm [&_.btn]:bg-white [&_.btn]:text-ink">
          <AddToRequest
            item={{
              slug: category.slug,
              name: category.name,
              kind: "category",
              image: category.image,
            }}
          />
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <div className="shell">
          <Reveal>
            <h2 className="title">
              {products.length} articles in {category.name.toLowerCase()}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cotton py-16 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 className="title max-w-[14ch]">
              Confirmed with you at quotation
            </h2>
            <p className="lede mt-5">
              These details depend on your programme, so we agree them in
              writing before sampling.
            </p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {category.pending.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={i * 0.06}
                className="lift group flex items-center gap-4 rounded-3xl bg-white p-6"
              >
                <CircleDashed
                  className="icon-spin h-6 w-6 shrink-0 text-indigo"
                  aria-hidden="true"
                />
                <span className="text-lg font-medium">{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
