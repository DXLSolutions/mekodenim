"use client";

import { useActionState } from "react";
import { usePathname } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { login } from "@/app/actions/admin";

export function LoginForm() {
  const pathname = usePathname();
  const [state, action, pending] = useActionState<{ error?: string }, FormData>(login, {});
  return (
    <form action={action} className="mx-auto max-w-md rounded-[32px] border border-line bg-white p-10 shadow-xl">
      <input type="hidden" name="next" value={pathname} />
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-white">
        <Lock className="h-6 w-6" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-normal tracking-tight">Admin</h1>
      <p className="mt-2 text-slate">Sign in to review inquiries and manage the catalog.</p>
      <label htmlFor="password" className="field-label mt-8">Password</label>
      <input id="password" name="password" type="password" required autoComplete="current-password" className="field" aria-invalid={state.error ? true : undefined} />
      {state.error && <p className="field-error" role="alert">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn btn-ink mt-6 w-full">
        {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Sign in
      </button>
    </form>
  );
}
