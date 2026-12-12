import { Fragment } from "react";

export function Marquee({ items, reverse = false, className = "", stroke = false }: { items: string[]; reverse?: boolean; className?: string; stroke?: boolean }) {
  const row = (hidden: boolean) => (
    <div className="marquee-track flex shrink-0 items-center gap-12 pr-12" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <Fragment key={i}>
          <span className={stroke ? "text-stroke" : undefined}>{item}</span>
          <span className="inline-block h-3 w-3 rotate-45 bg-selvedge" aria-hidden="true" />
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className={`marquee flex overflow-hidden whitespace-nowrap ${reverse ? "marquee-reverse" : ""} ${className}`}>
      {row(false)}
      {row(true)}
    </div>
  );
}
