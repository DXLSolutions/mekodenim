import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink text-white">
      <div className="twill absolute inset-0 -z-10" aria-hidden="true" />
      <div className="shell pt-32">
        <p className="text-[clamp(6rem,20vw,16rem)] font-extralight leading-none text-white/20">404</p>
        <h1 className="title mt-2">This page has come off the loom.</h1>
        <p className="mt-4 max-w-[48ch] text-lg text-white/80">The address may have changed. Head back to the catalog or the home page.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/catalog" className="btn btn-light">Browse the catalog</Link>
          <Link href="/" className="btn btn-ghost text-white">Go to home</Link>
        </div>
      </div>
    </section>
  );
}
