import { z } from "zod";

const text = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(
      min,
      min <= 1
        ? `${label} is required`
        : `${label} must be at least ${min} characters`,
    )
    .max(max, `${label} must be ${max} characters or fewer`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const phone = z
  .string()
  .trim()
  .max(32)
  .regex(/^[+()\d\s-]*$/, "Use digits, spaces, +, - and brackets only")
  .optional()
  .transform((v) => (v ? v : undefined));

export const INQUIRY_TYPES = [
  { value: "FABRIC_SOURCING", label: "Fabric sourcing" },
  { value: "GARMENT_PROGRAMME", label: "Garment programme" },
  { value: "KNITWEAR_PROGRAMME", label: "Knitwear programme" },
  { value: "SAMPLING", label: "Sampling request" },
  { value: "GENERAL", label: "General inquiry" },
] as const;

export const CONTACT_SUBJECTS = [
  "General question",
  "Sampling & development",
  "Compliance documents",
  "Partnership",
  "Careers",
  "Other",
] as const;

export const QUANTITY_OPTIONS = [
  "Sampling only",
  "Under 1,000 units / m",
  "1,000 – 5,000",
  "5,000 – 25,000",
  "25,000+",
  "Not sure yet",
] as const;
export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "3 – 6 months",
  "Planning ahead",
] as const;

const requestItemSchema = z.object({
  slug: z.string().max(80),
  name: z.string().max(120),
  code: z.string().max(40).optional(),
  kind: z.enum(["product", "category"]),
});

export const inquirySchema = z.object({
  name: text(2, 100, "Full name"),
  company: text(2, 120, "Company"),
  email: z.email("Enter a valid work email").trim().max(160),
  phone,
  country: text(2, 80, "Country"),
  role: optionalText(80),
  website: optionalText(200),
  type: z.enum(INQUIRY_TYPES.map((t) => t.value) as [string, ...string[]], {
    error: "Choose an inquiry type",
  }),
  categories: z
    .array(z.enum(["denim-fabric", "denim-garments", "knitwear"]))
    .max(3)
    .default([]),
  items: z.array(requestItemSchema).max(40).default([]),
  quantity: z.enum(QUANTITY_OPTIONS).optional(),
  timeline: z.enum(TIMELINE_OPTIONS).optional(),
  message: text(20, 4000, "Project details"),
  consent: z.literal(true, { error: "Please accept so we can reply to you" }),
});

export const contactSchema = z.object({
  name: text(2, 100, "Full name"),
  email: z.email("Enter a valid email").trim().max(160),
  company: optionalText(120),
  phone,
  subject: z.enum(CONTACT_SUBJECTS, { error: "Choose a subject" }),
  message: text(10, 3000, "Message"),
});

export type FieldErrors = Record<string, string>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
