"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { CATALOG_TAG } from "@/lib/catalog";
import { uploadProductImage } from "@/lib/storage";
import { CATEGORIES } from "@/data/company";
import { isAdmin } from "./admin";

export type ProductFormState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const specSchema = z.object({
  label: z.string().trim().min(1).max(40),
  value: z.string().trim().min(1).max(120),
});

const productSchema = z.object({
  id: z.string().max(40).optional(),
  name: z.string().trim().min(2, "Enter the product name.").max(90),
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(
      /^[A-Z0-9][A-Z0-9-]{2,23}$/,
      "Use letters, numbers and dashes, for example MDM-DF-104.",
    ),
  slug: z.string().trim().max(80).optional(),
  category: z.enum(CATEGORIES.map((c) => c.slug) as [string, ...string[]], {
    message: "Choose a category.",
  }),
  summary: z
    .string()
    .trim()
    .min(10, "Write a one-line summary (at least 10 characters).")
    .max(160),
  description: z
    .string()
    .trim()
    .min(20, "Write a short description (at least 20 characters).")
    .max(1200),
  applications: z
    .string()
    .trim()
    .min(3, "Say what the product is used for.")
    .max(200),
  alt: z
    .string()
    .trim()
    .min(5, "Describe the photo for screen readers.")
    .max(200),
  image: z.string().trim().url().optional().or(z.literal("")),
  specs: z
    .array(specSchema)
    .max(14, "Keep it to 14 specification rows or fewer."),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(100000),
});

function readSpecs(formData: FormData) {
  const labels = formData.getAll("specLabel").map(String);
  const values = formData.getAll("specValue").map(String);
  return labels
    .map((label, i) => ({
      label: label.trim(),
      value: (values[i] ?? "").trim(),
    }))
    .filter((s) => s.label || s.value)
    .filter((s) => !/ code$/i.test(s.label)); // the code row is generated from the code field
}

export async function saveProduct(
  _prev: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  if (!(await isAdmin()))
    return {
      status: "error",
      message: "Your session has expired. Sign in again.",
    };

  const parsed = productSchema.safeParse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    code: formData.get("code"),
    slug: formData.get("slug") || undefined,
    category: formData.get("category"),
    summary: formData.get("summary"),
    description: formData.get("description"),
    applications: formData.get("applications"),
    alt: formData.get("alt"),
    image: formData.get("image") ?? "",
    specs: readSpecs(formData),
    status: formData.get("status") === "DRAFT" ? "DRAFT" : "PUBLISHED",
    featured: formData.get("featured") === "on",
    sortOrder: formData.get("sortOrder") || 0,
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??=
        key === "specs"
          ? "Every specification row needs a label and a value."
          : issue.message;
    }
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors,
    };
  }
  const data = parsed.data;
  const slug = slugify(data.slug || data.name);
  if (!slug)
    return {
      status: "error",
      fieldErrors: { slug: "Enter a web address made of letters and numbers." },
    };

  // Photo: a new upload replaces the current one; a new product must have one.
  let image = data.image || "";
  const file = formData.get("photo");
  if (file instanceof File && file.size > 0) {
    try {
      image = await uploadProductImage(file, slug);
    } catch (e) {
      return {
        status: "error",
        message: "The photo was not uploaded.",
        fieldErrors: { photo: (e as Error).message },
      };
    }
  }
  if (!image)
    return {
      status: "error",
      message: "Add a product photo.",
      fieldErrors: { photo: "Add a product photo." },
    };

  const record = {
    slug,
    code: data.code,
    name: data.name,
    category: data.category,
    summary: data.summary,
    description: data.description,
    applications: data.applications,
    image,
    alt: data.alt,
    specs: data.specs,
    status: data.status,
    featured: data.featured,
    sortOrder: data.sortOrder,
  } as const;

  try {
    if (data.id)
      await db().product.update({ where: { id: data.id }, data: record });
    else await db().product.create({ data: record });
  } catch (e) {
    const target = String(
      (e as { meta?: { target?: unknown } }).meta?.target ??
        (e as Error).message,
    );
    if ((e as { code?: string }).code === "P2002" || /unique/i.test(target)) {
      return target.includes("code")
        ? {
            status: "error",
            message: "That code is already in use.",
            fieldErrors: { code: "Another product already uses this code." },
          }
        : {
            status: "error",
            message: "That web address is already in use.",
            fieldErrors: {
              slug: "Another product already uses this web address.",
            },
          };
    }
    console.error("saveProduct failed", e);
    return {
      status: "error",
      message: "The product could not be saved. Try again in a moment.",
    };
  }

  updateTag(CATALOG_TAG);
  redirect(`/admin/catalog?saved=${encodeURIComponent(data.name)}`);
}

const idSchema = z.object({ id: z.string().min(1).max(40) });

export async function deleteProduct(formData: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const { id } = idSchema.parse({ id: formData.get("id") });
  await db().product.delete({ where: { id } });
  updateTag(CATALOG_TAG);
  redirect("/admin/catalog?deleted=1");
}

export async function setProductStatus(formData: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const { id, status } = z
    .object({
      id: z.string().min(1).max(40),
      status: z.enum(["DRAFT", "PUBLISHED"]),
    })
    .parse(Object.fromEntries(formData));
  await db().product.update({ where: { id }, data: { status } });
  updateTag(CATALOG_TAG);
}

export async function toggleFeatured(formData: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const { id, featured } = z
    .object({
      id: z.string().min(1).max(40),
      featured: z.enum(["true", "false"]),
    })
    .parse(Object.fromEntries(formData));
  await db().product.update({
    where: { id },
    data: { featured: featured === "true" },
  });
  updateTag(CATALOG_TAG);
}
