"use server";

import { after } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";
import { notifyTeam } from "@/lib/notify";
import { looksLikeBot, makeReference, requestFingerprint } from "@/lib/security";
import { contactSchema, flattenErrors, inquirySchema, INQUIRY_TYPES, type FieldErrors } from "@/lib/validation";

export type FormState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: FieldErrors; values?: Record<string, string> }
  | { status: "success"; reference: string; name: string };

const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 5;

function parseJson<T>(raw: FormDataEntryValue | null, fallback: T): T {
  try {
    return raw ? (JSON.parse(String(raw)) as T) : fallback;
  } catch {
    return fallback;
  }
}

function echo(formData: FormData) {
  const values: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string" && !k.startsWith("$")) values[k] = v.slice(0, 4000);
  return values;
}

const unavailable = {
  status: "error" as const,
  message: "The inquiry service is not connected yet. Please email info@mekodenim.com or call +92 301 5439817.",
};

export async function submitInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const fakeSuccess = { status: "success", reference: makeReference("INQ"), name: "" } as const;
  if (looksLikeBot(formData)) return fakeSuccess;

  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    company: formData.get("company"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    country: formData.get("country"),
    role: formData.get("role") || undefined,
    website: formData.get("website") || undefined,
    type: formData.get("type"),
    categories: formData.getAll("categories"),
    items: parseJson(formData.get("items"), []),
    quantity: formData.get("quantity") || undefined,
    timeline: formData.get("timeline") || undefined,
    message: formData.get("message"),
    consent: formData.get("consent") === "on",
  });

  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: flattenErrors(parsed.error), values: echo(formData) };
  }
  if (!isDatabaseConfigured()) return { ...unavailable, values: echo(formData) };

  const data = parsed.data;
  const { ipHash, userAgent } = await requestFingerprint();

  try {
    const recent = await db().inquiry.count({ where: { ipHash, createdAt: { gte: new Date(Date.now() - RATE_WINDOW_MS) } } });
    if (recent >= RATE_MAX) {
      return { status: "error", message: "Too many inquiries from this connection. Please wait a few minutes and try again.", values: echo(formData) };
    }

    const reference = makeReference("INQ");
    await db().inquiry.create({
      data: {
        reference,
        name: data.name,
        company: data.company,
        email: data.email.toLowerCase(),
        phone: data.phone,
        country: data.country,
        role: data.role,
        website: data.website,
        type: data.type as (typeof INQUIRY_TYPES)[number]["value"],
        categories: data.categories,
        items: data.items,
        quantity: data.quantity,
        timeline: data.timeline,
        message: data.message,
        consent: data.consent,
        ipHash,
        userAgent,
      },
    });

    after(() =>
      notifyTeam({
        subject: `New inquiry ${reference} — ${data.company}`,
        replyTo: data.email,
        lines: [
          ["Reference", reference],
          ["Name", data.name],
          ["Company", data.company],
          ["Email", data.email],
          ["Phone", data.phone ?? "—"],
          ["Country", data.country],
          ["Type", INQUIRY_TYPES.find((t) => t.value === data.type)?.label ?? data.type],
          ["Categories", data.categories.join(", ") || "—"],
          ["Items", data.items.map((i) => i.code ?? i.name).join(", ") || "—"],
          ["Quantity", data.quantity ?? "—"],
          ["Timeline", data.timeline ?? "—"],
          ["Message", data.message],
        ],
      }),
    );

    return { status: "success", reference, name: data.name.split(" ")[0] };
  } catch (error) {
    console.error("submitInquiry failed", error);
    return { status: "error", message: "We could not save your inquiry. Please try again, or email info@mekodenim.com.", values: echo(formData) };
  }
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  if (looksLikeBot(formData)) return { status: "success", reference: makeReference("MSG"), name: "" };

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    phone: formData.get("phone") || undefined,
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: flattenErrors(parsed.error), values: echo(formData) };
  }
  if (!isDatabaseConfigured()) return { ...unavailable, values: echo(formData) };

  const data = parsed.data;
  const { ipHash, userAgent } = await requestFingerprint();

  try {
    const recent = await db().contactMessage.count({ where: { ipHash, createdAt: { gte: new Date(Date.now() - RATE_WINDOW_MS) } } });
    if (recent >= RATE_MAX) {
      return { status: "error", message: "Too many messages from this connection. Please wait a few minutes.", values: echo(formData) };
    }

    const reference = makeReference("MSG");
    await db().contactMessage.create({ data: { reference, ...data, email: data.email.toLowerCase(), ipHash, userAgent } });

    after(() =>
      notifyTeam({
        subject: `Website message ${reference} — ${data.subject}`,
        replyTo: data.email,
        lines: [
          ["Reference", reference],
          ["Name", data.name],
          ["Email", data.email],
          ["Company", data.company ?? "—"],
          ["Phone", data.phone ?? "—"],
          ["Subject", data.subject],
          ["Message", data.message],
        ],
      }),
    );

    return { status: "success", reference, name: data.name.split(" ")[0] };
  } catch (error) {
    console.error("submitContact failed", error);
    return { status: "error", message: "We could not send your message. Please try again, or email info@mekodenim.com.", values: echo(formData) };
  }
}
