import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { ProductCard } from "@/components/site/product-card";
import { AddToRequest } from "@/components/site/add-to-request";
import { Reveal } from "@/components/motion/reveal";
import { COMPANY } from "@/data/company";
import { PRODUCTS, getProduct, getProductsByCategory } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: `${p.name} (${p.code})`, description: p.summary, openGraph: { images: [p.image] } } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const related = getProductsByCategory(product.category).filter((p) => p.slug !== product.slug);

  return (
    <>
      <PageHero
        kicker={`${product.categoryName} · ${product.code}`}
        title={product.name}
        lede={product.summary}
        image={product.image}
        imageAlt={product.alt}
        crumbs={[{ label: "Catalog", href: "/catalog" }, { label: product.categoryName, href: `/catalog/${product.category}` }, { label: product.name }]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-mist">
              <Image src={product.image} alt={product.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 font-medium">{product.code}</span>
            </div>
            <p className="mt-3 text-sm text-slate">Illustrative image. Request a physical swatch to judge shade and hand.</p>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink">{product.description}</p>
              <p className="mt-4 text-slate">
                <span className="font-medium text-ink">Typical use:</span> {product.applications}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <h2 className="text-2xl font-normal tracking-tight">Specification</h2>
              <dl className="mt-5 overflow-hidden rounded-[24px] border border-line">
                {product.specs.map((s, i) => (
                  <div key={s.label} className={`row-hover grid grid-cols-[150px_1fr] gap-4 px-6 py-4 sm:grid-cols-[200px_1fr] ${i % 2 ? "bg-white" : "bg-cotton/60"}`}>
                    <dt className="text-slate">{s.label}</dt>
                    <dd className="font-medium tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-slate">Sample values. Final specification is confirmed in writing at quotation.</p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10 space-y-3">
              <AddToRequest size="lg" item={{ slug: product.slug, name: product.name, code: product.code, kind: "product", image: product.image }} />
              <div className="grid gap-3 sm:grid-cols-2">
                <Link href="/inquiry" className="btn btn-red">Request a quote</Link>
                <a href={`${COMPANY.whatsapp}?text=${encodeURIComponent(`Hello MDM, I'd like details on ${product.code} ${product.name}.`)}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-ink">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask on WhatsApp
                </a>
              </div>
              <p className="flex items-center gap-2 pt-2 text-sm text-slate">
                <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" /> No account needed. We reply within one business day.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cotton py-16 sm:py-24">
          <div className="shell">
            <Reveal>
              <h2 className="title">More in {product.categoryName.toLowerCase()}</h2>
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
