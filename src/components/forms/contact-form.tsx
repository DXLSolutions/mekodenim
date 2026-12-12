"use client";

import { useActionState } from "react";
import { Loader2, Send } from "lucide-react";
import { submitContact, type FormState } from "@/app/actions/submissions";
import { CONTACT_SUBJECTS } from "@/lib/validation";
import { BotTrap, Field, FormAlert, Select, TextArea } from "./fields";
import { SuccessPanel } from "./success";

export function ContactForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitContact, { status: "idle" });

  if (state.status === "success") {
    return (
      <SuccessPanel title={state.name ? `Thank you, ${state.name}.` : "Message sent."} reference={state.reference}>
        We have your message and will reply by email within one business day. Keep the reference if you follow up.
      </SuccessPanel>
    );
  }

  const err = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values ?? {} : {};

  return (
    <form action={action} className="relative space-y-6" noValidate={false}>
      <BotTrap />
      {state.status === "error" && <FormAlert message={state.message} />}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Full name" required autoComplete="name" defaultValue={v.name} error={err.name} />
        <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={v.email} error={err.email} />
        <Field name="company" label="Company" optional autoComplete="organization" defaultValue={v.company} error={err.company} />
        <Field name="phone" label="Phone or WhatsApp" optional type="tel" autoComplete="tel" defaultValue={v.phone} error={err.phone} />
      </div>
      <Select name="subject" label="What is this about?" required options={CONTACT_SUBJECTS} placeholder="Choose a subject" defaultValue={v.subject ?? ""} error={err.subject} />
      <TextArea name="message" label="Message" required minLength={10} maxLength={3000} defaultValue={v.message} error={err.message} hint="Include article codes or quantities if you have them." />
      <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-[44ch] text-sm text-slate">We use these details only to reply to you.</p>
        <button type="submit" disabled={pending} className="btn btn-ink">
          {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
