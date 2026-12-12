"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2, Pencil, Plus, X } from "lucide-react";
import { submitInquiry, type FormState } from "@/app/actions/submissions";
import { INQUIRY_TYPES, QUANTITY_OPTIONS, TIMELINE_OPTIONS } from "@/lib/validation";
import { CATEGORIES } from "@/data/company";
import { useRequestList } from "@/components/site/request-list";
import { BotTrap, Field, FormAlert, Select, TextArea } from "./fields";
import { SuccessPanel } from "./success";
import { cn } from "@/lib/utils";

const STEPS = [
  { title: "Your company", fields: ["name", "company", "email", "phone", "country", "role", "website"] },
  { title: "Your requirement", fields: ["type", "categories", "quantity", "timeline", "message"] },
  { title: "Review and send", fields: ["consent"] },
];

export function InquiryForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitInquiry, { status: "idle" });
  const { items, remove, clear, setOpen } = useRequestList();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [summary, setSummary] = useState<Record<string, string | string[]>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const err = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values ?? {} : {};

  // After a server error, jump to the first step that has a problem.
  useEffect(() => {
    if (state.status !== "error" || !state.fieldErrors) return;
    const first = STEPS.findIndex((s) => s.fields.some((f) => state.fieldErrors?.[f]));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- respond to server validation result
    if (first >= 0) setStep(first);
  }, [state]);

  useEffect(() => {
    if (state.status === "success") clear();
  }, [state.status, clear]);

  const go = (next: number) => {
    const form = formRef.current;
    if (!form) return;
    if (next > step) {
      const panel = form.querySelector<HTMLElement>(`[data-step="${step}"]`);
      const invalid = panel ? Array.from(panel.querySelectorAll<HTMLInputElement>("input, select, textarea")).find((el) => !el.checkValidity()) : null;
      if (invalid) {
        invalid.reportValidity();
        invalid.focus();
        return;
      }
    }
    if (next === 2) {
      const fd = new FormData(form);
      setSummary({
        name: String(fd.get("name") ?? ""),
        company: String(fd.get("company") ?? ""),
        email: String(fd.get("email") ?? ""),
        phone: String(fd.get("phone") ?? ""),
        country: String(fd.get("country") ?? ""),
        type: INQUIRY_TYPES.find((t) => t.value === fd.get("type"))?.label ?? "",
        categories: fd.getAll("categories").map((c) => CATEGORIES.find((x) => x.slug === c)?.name ?? String(c)),
        quantity: String(fd.get("quantity") ?? ""),
        timeline: String(fd.get("timeline") ?? ""),
        message: String(fd.get("message") ?? ""),
      });
    }
    setDir(next > step ? 1 : -1);
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (state.status === "success") {
    return (
      <SuccessPanel title={state.name ? `Thank you, ${state.name}. Your inquiry is in.` : "Your inquiry is in."} reference={state.reference}>
        Our merchandising team will review your requirement and reply within one business day with questions, sampling options and next steps.
      </SuccessPanel>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-32">
      <ol className="mb-10 grid grid-cols-3 gap-3" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => i < step && go(i)}
              disabled={i > step}
              className="group w-full text-left disabled:cursor-default"
              aria-current={i === step ? "step" : undefined}
            >
              <span className="block h-1.5 overflow-hidden rounded-full bg-line">
                <motion.span className="block h-full bg-ink" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} />
              </span>
              <span className={cn("mt-3 flex items-center gap-2 text-sm font-medium sm:text-base", i <= step ? "text-ink" : "text-slate")}>
                <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs", i < step ? "bg-success text-white" : i === step ? "bg-ink text-white" : "bg-mist text-slate")}>
                  {i < step ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <form ref={formRef} action={action} className="relative">
        <BotTrap />
        <input type="hidden" name="items" value={JSON.stringify(items.map(({ slug, name, code, kind }) => ({ slug, name, code, kind })))} />
        {state.status === "error" && <FormAlert className="mb-8" message={state.message} />}

        <div className="relative">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              data-step={i}
              hidden={i !== step}
              initial={false}
              animate={i === step ? { opacity: 1, x: 0 } : { opacity: 0, x: dir * 40 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">{s.title}</h2>

              {i === 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <Field name="name" label="Full name" required autoComplete="name" defaultValue={v.name} error={err.name} />
                  <Field name="company" label="Company or brand" required autoComplete="organization" defaultValue={v.company} error={err.company} />
                  <Field name="email" label="Work email" type="email" required autoComplete="email" defaultValue={v.email} error={err.email} />
                  <Field name="phone" label="Phone or WhatsApp" type="tel" optional autoComplete="tel" defaultValue={v.phone} error={err.phone} />
                  <Field name="country" label="Country" required autoComplete="country-name" defaultValue={v.country} error={err.country} />
                  <Field name="role" label="Your role" optional placeholder="e.g. Sourcing manager" defaultValue={v.role} error={err.role} />
                  <Field name="website" label="Company website" optional type="url" placeholder="https://" className="sm:col-span-2" defaultValue={v.website} error={err.website} />
                </div>
              )}

              {i === 1 && (
                <div className="mt-8 space-y-8">
                  <fieldset>
                    <legend className="field-label">What do you need?</legend>
                    <div className="mt-1 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {INQUIRY_TYPES.map((t, idx) => (
                        <label key={t.value} className="group relative flex cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] border-line p-4 transition-colors hover:border-chambray has-[:checked]:border-ink has-[:checked]:bg-mist">
                          <input type="radio" name="type" value={t.value} required defaultChecked={v.type ? v.type === t.value : idx === 0} className="peer sr-only" />
                          <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-line peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:ring-2 peer-focus-visible:ring-selvedge">
                            <span className="h-2 w-2 rounded-full bg-white" />
                          </span>
                          <span className="font-medium">{t.label}</span>
                        </label>
                      ))}
                    </div>
                    {err.type && <p className="field-error">{err.type}</p>}
                  </fieldset>

                  <fieldset>
                    <legend className="field-label">
                      Categories <span className="font-normal text-slate">(choose any)</span>
                    </legend>
                    <div className="mt-1 grid gap-3 sm:grid-cols-3">
                      {CATEGORIES.map((c) => (
                        <label key={c.slug} className="relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border-[1.5px] border-line p-3 transition-colors hover:border-chambray has-[:checked]:border-ink has-[:checked]:bg-mist">
                          <input type="checkbox" name="categories" value={c.slug} defaultChecked={items.some((it) => it.slug === c.slug)} className="peer sr-only" />
                          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-mist">
                            <Image src={c.image} alt="" fill sizes="48px" className="object-cover" />
                          </span>
                          <span className="flex-1 font-medium">{c.name}</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-line text-white peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:ring-2 peer-focus-visible:ring-selvedge">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <p className="field-label">Articles from your request list</p>
                    {items.length === 0 ? (
                      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-[1.5px] border-dashed border-line p-5">
                        <p className="text-slate">No articles added. You can still describe what you need below.</p>
                        <Link href="/catalog" className="btn btn-ghost min-h-10 px-4 text-sm text-ink">
                          <Plus className="h-4 w-4" aria-hidden="true" /> Add from catalog
                        </Link>
                      </div>
                    ) : (
                      <ul className="flex flex-wrap gap-2">
                        <AnimatePresence initial={false}>
                          {items.map((it) => (
                            <motion.li key={it.slug} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="flex items-center gap-2 rounded-full bg-mist py-1.5 pl-4 pr-1.5">
                              <span className="font-medium">{it.name}</span>
                              {it.code && <span className="text-sm text-slate">{it.code}</span>}
                              <button type="button" onClick={() => remove(it.slug)} className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white" aria-label={`Remove ${it.name}`}>
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                        <li>
                          <button type="button" onClick={() => setOpen(true)} className="rounded-full px-4 py-2 text-sm font-medium text-indigo hover:bg-mist">Edit list</button>
                        </li>
                      </ul>
                    )}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <Select name="quantity" label="Estimated quantity" optional options={QUANTITY_OPTIONS} placeholder="Choose a range" defaultValue={v.quantity ?? ""} error={err.quantity} />
                    <Select name="timeline" label="When do you need it?" optional options={TIMELINE_OPTIONS} placeholder="Choose a timeline" defaultValue={v.timeline ?? ""} error={err.timeline} />
                  </div>

                  <TextArea
                    name="message"
                    label="Project details"
                    required
                    minLength={20}
                    maxLength={4000}
                    defaultValue={v.message}
                    error={err.message}
                    placeholder="Garment or end use, target weight and composition, wash direction, size range, target market…"
                    hint="The more specific, the faster we can quote."
                  />
                </div>
              )}

              {i === 2 && (
                <div className="mt-8 space-y-6">
                  <dl className="divide-y divide-line overflow-hidden rounded-[24px] border border-line">
                    {[
                      ["Contact", `${summary.name} · ${summary.email}${summary.phone ? ` · ${summary.phone}` : ""}`, 0],
                      ["Company", `${summary.company}, ${summary.country}`, 0],
                      ["Inquiry", summary.type, 1],
                      ["Categories", (summary.categories as string[] | undefined)?.join(", ") || "None selected", 1],
                      ["Articles", items.map((it) => it.code ?? it.name).join(", ") || "None added", 1],
                      ["Quantity / timeline", [summary.quantity, summary.timeline].filter(Boolean).join(" · ") || "Not specified", 1],
                      ["Details", summary.message, 1],
                    ].map(([k, val, target]) => (
                      <div key={k as string} className="grid gap-1 p-5 sm:grid-cols-[180px_1fr_auto] sm:items-start sm:gap-6">
                        <dt className="text-slate">{k}</dt>
                        <dd className="whitespace-pre-line break-words font-medium">{val as string}</dd>
                        <button type="button" onClick={() => go(target as number)} className="flex items-center gap-1.5 justify-self-start text-sm font-medium text-indigo hover:text-ink">
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                        </button>
                      </div>
                    ))}
                  </dl>
                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-mist p-5">
                    <input type="checkbox" name="consent" required defaultChecked={v.consent === "on"} className="mt-1 h-5 w-5 accent-[#022636]" />
                    <span>I agree that Meko Denim Mills may store these details and contact me about this inquiry.</span>
                  </label>
                  {err.consent && <p className="field-error">{err.consent}</p>}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-8">
          {step > 0 ? (
            <button type="button" onClick={() => go(step - 1)} className="btn btn-ghost text-ink">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </button>
          ) : (
            <span />
          )}
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={() => go(step + 1)} className="btn btn-ink group">
              Continue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          ) : (
            <button type="submit" disabled={pending} className="btn btn-red">
              {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
              {pending ? "Sending…" : "Send inquiry"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
