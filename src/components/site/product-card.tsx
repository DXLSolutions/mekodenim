import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { AddToRequest } from "./add-to-request";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-4/5 overflow-hidden rounded-[28px] bg-mist shadow-[0_0_0_0_rgb(2_38_54/0)] transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover-fine:group-hover:-translate-y-1.5 hover-fine:group-hover:shadow-[0_30px_60px_-28px_rgb(2_38_54/0.55)]"
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] hover-fine:group-hover:scale-[1.07]"
        />
        <span className="glass glass-sheen absolute left-4 top-4 rounded-full px-3 py-1.5 text-sm font-medium text-ink">
          {product.code}
        </span>
        <span
          className="absolute right-4 top-4 flex h-11 w-11 scale-75 items-center justify-center glass-dark rounded-full bg-ink/70 text-white opacity-0 transition-[opacity,transform] duration-500 hover-fine:group-hover:scale-100 hover-fine:group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-5 w-5" />
        </span>
        {/* Spec overlay: revealed on hover where a mouse is available */}
        <span className="absolute inset-x-4 bottom-4 hidden translate-y-4 glass-dark rounded-2xl bg-ink/65 p-4 text-sm text-white opacity-0 transition-[opacity,transform] duration-500 hover-fine:block hover-fine:group-hover:translate-y-0 hover-fine:group-hover:opacity-100">
          {product.highlights.map((h) => (
            <span key={h.label} className="flex justify-between gap-4 py-0.5">
              <span className="text-chambray">{h.label}</span>
              <span>{h.value}</span>
            </span>
          ))}
        </span>
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-sm font-medium text-indigo">
          {product.categoryName}
        </p>
        <h3 className="mt-1 text-xl font-medium tracking-tight">
          <Link href={`/products/${product.slug}`} className="link-u">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-slate">{product.summary}</p>
        {/* Same specs inline on touch screens, where there is no hover */}
        <ul className="mt-3 flex flex-wrap gap-2 hover-fine:hidden">
          {product.highlights.map((h) => (
            <li
              key={h.label}
              className="rounded-full bg-mist px-3 py-1 text-sm"
            >
              {h.value}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <AddToRequest
            item={{
              slug: product.slug,
              name: product.name,
              code: product.code,
              kind: "product",
              image: product.image,
            }}
          />
        </div>
      </div>
    </article>
  );
}
