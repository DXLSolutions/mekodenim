import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/company";
import { getProducts } from "@/lib/catalog";
import { INSIGHTS } from "@/data/content";
import { SITE_URL } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const pages = [
    "",
    "/catalog",
    "/capabilities",
    "/certifications",
    "/sustainability",
    "/insights",
    "/about",
    "/contact",
    "/inquiry",
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/catalog/${c.slug}` })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.slug}` })),
    ...INSIGHTS.map((p) => ({ url: `${SITE_URL}/insights/${p.slug}` })),
  ];
}
