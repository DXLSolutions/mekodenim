import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/company";

export function Pathways() {
  return (
    <div className="flex flex-col gap-4 md:h-[min(78vh,680px)] md:flex-row">
      {CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={`/catalog/${c.slug}`}
          className="press group relative isolate flex min-h-[420px] flex-1 flex-col justify-end overflow-hidden rounded-[32px] bg-ink p-7 text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:min-h-0 hover-fine:hover:grow-[1.9] lg:p-9"
        >
          <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 768px) 40vw, 100vw" className="-z-20 object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
          <span className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="text-chambray">{c.short}</p>
          <h3 className="mt-1 text-4xl font-light tracking-tight lg:text-5xl">{c.name}</h3>
          <p className="mt-4 max-w-[38ch] text-white/85 hover-fine:max-h-0 hover-fine:overflow-hidden hover-fine:opacity-0 hover-fine:transition-all hover-fine:duration-500 hover-fine:group-hover:max-h-40 hover-fine:group-hover:opacity-100">{c.summary}</p>
        </Link>
      ))}
    </div>
  );
}
