import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2, Eye, EyeOff, Pencil, Plus, Star } from "lucide-react";
import { isAdmin } from "@/app/actions/admin";
import { setProductStatus, toggleFeatured } from "@/app/actions/catalog";
import { LoginForm } from "@/components/admin/login-form";
import {
  ProductForm,
  type ProductDraft,
} from "@/components/admin/product-form";
import { AdminTabs } from "@/components/admin/admin-tabs";
import { db, isDatabaseConfigured } from "@/lib/db";
import { storageConfigured } from "@/lib/storage";
import { CATEGORIES } from "@/data/company";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Catalog manager",
  robots: { index: false, follow: false },
};

export default function AdminCatalogPage(props: PageProps<"/admin/catalog">) {
  return (
    <section className="min-h-screen bg-cotton pb-20 pt-36">
      <div className="shell">
        <Suspense
          fallback={<div className="h-96 animate-pulse rounded-4xl bg-white" />}
        >
          <CatalogContent searchParams={props.searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

async function CatalogContent({
  searchParams,
}: {
  searchParams: PageProps<"/admin/catalog">["searchParams"];
}) {
  if (!(await isAdmin())) return <LoginForm />;
  if (!isDatabaseConfigured()) {
    return (
      <p className="rounded-3xl bg-white p-8 text-lg">
        DATABASE_URL is not configured. Add your Supabase connection strings to
        the environment.
      </p>
    );
  }

  const sp = await searchParams;
  const editId = typeof sp.edit === "string" ? sp.edit : undefined;
  const creating = sp.new === "1";
  const filter =
    typeof sp.category === "string" &&
    CATEGORIES.some((c) => c.slug === sp.category)
      ? sp.category
      : undefined;

  if (editId || creating) {
    const row = editId
      ? await db().product.findUnique({ where: { id: editId } })
      : null;
    if (editId && !row)
      return (
        <p className="rounded-3xl bg-white p-8 text-lg">
          That product no longer exists.{" "}
          <Link className="link-u" href="/admin/catalog">
            Back to the catalog
          </Link>
        </p>
      );
    const nextOrder = creating
      ? ((await db().product.aggregate({ _max: { sortOrder: true } }))._max
          .sortOrder ?? 0) + 10
      : 0;
    const draft: ProductDraft = row
      ? {
          id: row.id,
          name: row.name,
          code: row.code,
          slug: row.slug,
          category: row.category,
          summary: row.summary,
          description: row.description,
          applications: row.applications,
          image: row.image,
          alt: row.alt,
          specs: Array.isArray(row.specs)
            ? (row.specs as { label: string; value: string }[])
            : [],
          status: row.status,
          featured: row.featured,
          sortOrder: row.sortOrder,
        }
      : {
          name: "",
          code: "",
          slug: "",
          category: filter ?? CATEGORIES[0].slug,
          summary: "",
          description: "",
          applications: "",
          image: "",
          alt: "",
          specs: [
            { label: "Composition", value: "" },
            { label: "Weight", value: "" },
          ],
          status: "PUBLISHED",
          featured: false,
          sortOrder: nextOrder,
        };
    return (
      <>
        <AdminTabs active="catalog" />
        <ProductForm draft={draft} canUpload={storageConfigured()} />
      </>
    );
  }

  const [rows, counts] = await Promise.all([
    db().product.findMany({
      where: filter ? { category: filter } : undefined,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
    db().product.groupBy({ by: ["category"], _count: true }),
  ]);
  const total = counts.reduce((n, c) => n + c._count, 0);
  const saved = typeof sp.saved === "string" ? sp.saved : undefined;

  return (
    <>
      <AdminTabs active="catalog" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="title">Catalog</h1>
          <p className="mt-2 text-slate">
            {total} products. Changes go live on the site as soon as you save.
          </p>
        </div>
        <Link
          href={`/admin/catalog?new=1${filter ? `&category=${filter}` : ""}`}
          className="btn btn-red"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Add product
        </Link>
      </div>

      {(saved || sp.deleted) && (
        <p
          role="status"
          className="mt-6 flex items-center gap-2 rounded-2xl bg-success/10 px-5 py-3 font-medium text-success"
        >
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          {saved
            ? `${saved} was saved and is live.`
            : "The product was deleted."}
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/admin/catalog"
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium",
            !filter ? "bg-ink text-white" : "bg-white hover:bg-mist",
          )}
        >
          All <span className="opacity-70">{total}</span>
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/admin/catalog?category=${c.slug}`}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium",
              filter === c.slug
                ? "bg-ink text-white"
                : "bg-white hover:bg-mist",
            )}
          >
            {c.name}{" "}
            <span className="opacity-70">
              {counts.find((x) => x.category === c.slug)?._count ?? 0}
            </span>
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-white p-10 text-center">
          <p className="text-xl font-medium">
            No products in this category yet.
          </p>
          <Link
            href={`/admin/catalog?new=1${filter ? `&category=${filter}` : ""}`}
            className="btn btn-ink mt-6"
          >
            Add the first one
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {rows.map((p) => {
            const cat = CATEGORIES.find((c) => c.slug === p.category);
            const live = p.status === "PUBLISHED";
            return (
              <li
                key={p.id}
                className="lift group flex flex-wrap items-center gap-4 rounded-3xl bg-white p-3 pr-5 sm:flex-nowrap"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-mist">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="zoom-img object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-lg font-medium">{p.name}</p>
                    {p.featured && (
                      <Star
                        className="h-4 w-4 fill-selvedge text-selvedge"
                        aria-label="Featured on home page"
                      />
                    )}
                  </div>
                  <p className="text-sm text-slate">
                    {p.code} · {cat?.name ?? p.category}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium",
                    live ? "bg-success/10 text-success" : "bg-line text-slate",
                  )}
                >
                  {live ? "Live" : "Draft"}
                </span>
                <div className="flex items-center gap-1">
                  <form action={toggleFeatured}>
                    <input type="hidden" name="id" value={p.id} />
                    <input
                      type="hidden"
                      name="featured"
                      value={String(!p.featured)}
                    />
                    <button
                      className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
                      title={
                        p.featured
                          ? "Remove from home page"
                          : "Feature on home page"
                      }
                      aria-label={
                        p.featured
                          ? `Remove ${p.name} from home page`
                          : `Feature ${p.name} on home page`
                      }
                    >
                      <Star
                        className={cn(
                          "h-4.5 w-4.5",
                          p.featured && "fill-selvedge text-selvedge",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </form>
                  <form action={setProductStatus}>
                    <input type="hidden" name="id" value={p.id} />
                    <input
                      type="hidden"
                      name="status"
                      value={live ? "DRAFT" : "PUBLISHED"}
                    />
                    <button
                      className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
                      title={live ? "Hide from site" : "Publish"}
                      aria-label={
                        live ? `Hide ${p.name} from site` : `Publish ${p.name}`
                      }
                    >
                      {live ? (
                        <EyeOff className="h-4.5 w-4.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4.5 w-4.5" aria-hidden="true" />
                      )}
                    </button>
                  </form>
                  <Link
                    href={`/admin/catalog?edit=${p.id}`}
                    className="btn btn-ghost min-h-10 px-4 text-sm text-ink"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
