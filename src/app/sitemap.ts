import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/company";
import { PRODUCTS } from "@/data/products";
import { INSIGHTS } from "@/data/content";
import { SITE_URL } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/catalog", "/capabilities", "/certifications", "/sustainability", "/insights", "/about", "/contact", "/inquiry"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/catalog/${c.slug}` })),
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/products/${p.slug}` })),
    ...INSIGHTS.map((p) => ({ url: `${SITE_URL}/insights/${p.slug}` })),
  ];
}
