import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db, isDatabaseConfigured } from "./db";
import { CATEGORIES } from "@/data/company";
import { PRODUCTS as LAUNCH_CATALOG, type Product } from "@/data/products";

/** Cache tag for every public catalog read; admin saves call updateTag(CATALOG_TAG). */
export const CATALOG_TAG = "catalog";

export type Spec = { label: string; value: string };

/** Fabric articles carry an article code; garments and knit styles carry a style code. */
export const codeLabel = (category: string) =>
  category === "denim-fabric" ? "Article code" : "Style code";

type Row = {
  slug: string;
  code: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  applications: string;
  image: string;
  alt: string;
  specs: unknown;
  featured: boolean;
};

export function toProduct(row: Row): Product {
  const specs = (Array.isArray(row.specs) ? row.specs : []).filter(
    (s): s is Spec =>
      !!s &&
      typeof s === "object" &&
      typeof (s as Spec).label === "string" &&
      typeof (s as Spec).value === "string",
  );
  return {
    slug: row.slug,
    code: row.code,
    name: row.name,
    category: row.category,
    categoryName:
      CATEGORIES.find((c) => c.slug === row.category)?.name ?? row.category,
    image: row.image,
    alt: row.alt,
    summary: row.summary,
    description: row.description,
    applications: row.applications,
    highlights: specs.slice(0, 2),
    specs: [{ label: codeLabel(row.category), value: row.code }, ...specs],
  };
}

type Catalog = { products: Product[]; featured: string[] };

/** Every published product, in admin order. Cached until an admin save expires the tag. */
async function loadCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag(CATALOG_TAG);

  if (!isDatabaseConfigured()) {
    cacheLife("max");
    return { products: LAUNCH_CATALOG, featured: [] };
  }
  try {
    const rows = await db().product.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    cacheLife("max");
    return {
      products: rows.map(toProduct),
      featured: rows.filter((r) => r.featured).map((r) => r.slug),
    };
  } catch (error) {
    // Database unreachable: show the launch catalog and try again in a few minutes.
    console.error("Catalog read failed, serving launch catalog", error);
    cacheLife("minutes");
    return { products: LAUNCH_CATALOG, featured: [] };
  }
}

export async function getProducts() {
  return (await loadCatalog()).products;
}

export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}

export async function getProductsByCategory(category: string) {
  return (await getProducts()).filter((p) => p.category === category);
}

/** Featured products for the home page, alternating categories so no line dominates. */
export async function getFeaturedProducts(limit = 6) {
  const { products, featured } = await loadCatalog();
  const pool = featured.length
    ? products.filter((p) => featured.includes(p.slug))
    : products;
  const lanes = CATEGORIES.map((c) =>
    pool.filter((p) => p.category === c.slug),
  );
  const out: Product[] = [];
  for (let i = 0; i < pool.length && out.length < limit; i++) {
    for (const lane of lanes)
      if (lane[i] && out.length < limit) out.push(lane[i]);
  }
  return out;
}
