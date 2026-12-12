import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { ProductCard } from "@/components/site/product-card";
import { AddToRequest } from "@/components/site/add-to-request";
import { ProductGallery } from "@/components/site/product-gallery";
import { SpecTable } from "@/components/site/spec-table";
import { StickyProductBar } from "@/components/site/sticky-product-bar";
import { Reveal } from "@/components/motion/reveal";
import { COMPANY } from "@/data/company";
import { getProduct, getProducts, getProductsByCategory } from "@/lib/catalog";
import { PRODUCTS as LAUNCH_CATALOG } from "@/data/products";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";

// Published products are prerendered; ones added later render on first visit and are then cached.
export async function generateStaticParams() {
  const products = await getProducts();
  return (products.length ? products : LAUNCH_CATALOG.slice(0, 1)).map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return p
    ? {
        title: `${p.name} (${p.code})`,
        description: p.summary,
        openGraph: { images: [p.image] },
      }
    : {};
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const related = (await getProductsByCategory(product.category)).filter(
    (p) => p.slug !== product.slug,
  );

  return (
    <>
      <PageHero
        kicker={`${product.categoryName} · ${product.code}`}
        title={product.name}
        lede={product.summary}
        image={product.image}
        imageAlt={product.alt}
        crumbs={[
          { label: "Catalog", href: "/catalog" },
          { label: product.categoryName, href: `/catalog/${product.category}` },
          { label: product.name },
        ]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <ProductGallery
              src={product.image}
              alt={product.alt}
              code={product.code}
            />
            <p className="mt-3 text-sm text-slate">
              Illustrative image. Request a physical swatch to judge shade and
              hand.
            </p>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink">
                {product.description}
              </p>
              <p className="mt-4 text-slate">
                <span className="font-medium text-ink">Typical use:</span>{" "}
                {product.applications}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <h2 className="text-2xl font-normal tracking-tight">
                Specification
              </h2>
              <SpecTable specs={product.specs} />
              <p className="mt-3 text-sm text-slate">
                Sample values. Final specification is confirmed in writing at
                quotation.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10 space-y-3">
              <span id="product-cta" className="block" aria-hidden="true" />
              <AddToRequest
                size="lg"
                item={{
                  slug: product.slug,
                  name: product.name,
                  code: product.code,
                  kind: "product",
                  image: product.image,
                }}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Link href="/inquiry" className="btn btn-red">
                  Request a quote
                </Link>
                <a
                  href={`${COMPANY.whatsapp}?text=${encodeURIComponent(`Hello MDM, I'd like details on ${product.code} ${product.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp group"
                >
                  <WhatsAppIcon className="ico-pulse h-5 w-5 text-white" /> Ask
                  on WhatsApp
                </a>
              </div>
              <p className="flex items-center gap-2 pt-2 text-sm text-slate">
                <ShieldCheck
                  className="h-4 w-4 text-success"
                  aria-hidden="true"
                />{" "}
                No account needed. We reply within one business day.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <StickyProductBar
        watchId="product-cta"
        item={{
          slug: product.slug,
          name: product.name,
          code: product.code,
          kind: "product",
          image: product.image,
        }}
      />

      {related.length > 0 && (
        <section className="bg-cotton py-16 sm:py-24">
          <div className="shell">
            <Reveal>
              <h2 className="title">
                More in {product.categoryName.toLowerCase()}
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
