"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Base = { name: string; label: string; error?: string; hint?: string; optional?: boolean; className?: string };

export function Field({ name, label, error, hint, optional, className, ...props }: Base & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      <input id={id} name={name} className="field" aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined} {...props} />
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">{hint}</p>}
      {error && <p id={`${id}-err`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export function TextArea({ name, label, error, hint, optional, className, ...props }: Base & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `f-${name}`;
  const [len, setLen] = useState(String(props.defaultValue ?? "").length);
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      <textarea id={id} name={name} rows={6} className="field resize-y" aria-invalid={error ? true : undefined} onChange={(e) => setLen(e.target.value.length)} {...props} />
      <div className="mt-1.5 flex justify-between gap-4 text-sm">
        {error ? <p className="field-error mt-0" role="alert">{error}</p> : <p className="text-slate">{hint}</p>}
        {props.maxLength && <span className="shrink-0 tabular-nums text-slate">{len}/{props.maxLength}</span>}
      </div>
    </div>
  );
}

export function Select({ name, label, error, optional, className, options, placeholder, ...props }: Base & React.SelectHTMLAttributes<HTMLSelectElement> & { options: readonly (string | { value: string; label: string })[]; placeholder?: string }) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      <select id={id} name={name} className="field" aria-invalid={error ? true : undefined} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}

/** Honeypot + fill-time fields read by looksLikeBot() on the server. */
export function BotTrap() {
  const [started, setStarted] = useState("");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- timestamp must come from the browser
  useEffect(() => setStarted(String(Date.now())), []);
  return (
    <>
      <input type="hidden" name="started_at" value={started} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}

export function FormAlert({ message, className }: { message: string; className?: string }) {
  return (
    <div role="alert" className={cn("rounded-2xl border border-selvedge/30 bg-selvedge/5 px-5 py-4 text-ink", className)}>
      <p className="font-medium text-selvedge">Not sent</p>
      <p className="mt-1">{message}</p>
    </div>
  );
}
