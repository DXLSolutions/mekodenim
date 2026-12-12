"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink text-white">
      <div className="twill absolute inset-0 -z-10" aria-hidden="true" />
      <div className="shell pt-32">
        <h1 className="title">This page did not load.</h1>
        <p className="mt-4 max-w-[48ch] text-lg text-white/80">Try again. If it keeps happening, email info@mekodenim.com and mention what you were doing.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-light">Try again</button>
          <Link href="/" className="btn btn-ghost text-white">Go to home</Link>
        </div>
      </div>
    </section>
  );
}
