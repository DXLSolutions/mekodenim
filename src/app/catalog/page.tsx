import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { CatalogBrowser } from "@/components/site/catalog-browser";
import { getProducts } from "@/lib/catalog";
import { CtaBanner } from "@/components/site/cta-banner";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse denim fabric, denim garments and knitwear articles from Meko Denim Mills and add them to a quote request.",
};

export default async function CatalogPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero
        kicker="Catalog"
        title="Fabrics and garments, ready to quote."
        lede="Filter by range, search by code or composition, and add articles to your request list. One inquiry covers everything you select."
        crumbs={[{ label: "Catalog" }]}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="shell">
          <CatalogBrowser products={products} />
          <p className="mt-14 max-w-[70ch] text-sm text-slate">
            Imagery is illustrative. Article specifications are sample values
            and are confirmed in writing at quotation.
          </p>
        </div>
      </section>
      <CtaBanner
        title="Can’t find the exact article?"
        text="Send us your target construction, weight or a reference swatch. We develop to buyer specification."
      />
    </>
  );
}
