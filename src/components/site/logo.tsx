import { cn } from "@/lib/utils";

/** The M as one continuous thread, with a topstitch running inside it and a needle point at the end. */
export const MARK_THREAD =
  "M5 34 V12.5 C5 7.2 9.4 6.2 12.4 10.4 L20 21.2 L27.6 10.4 C30.6 6.2 35 7.2 35 12.5 V34";
export const MARK_STITCH = "M10 34 V16 L20 30 L30 16 V34";

/**
 * Meko Denim Mills lockup: the stitched M beside the name. Draws in currentColor, so it reads on
 * light and dark grounds; the needle point is always selvedge red. Hovering the parent .group
 * re-sews the thread. To use an official logo file later, replace this component only.
 */
export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  const lg = size === "lg";
  return (
    <span
      className={cn(
        "inline-flex items-center",
        lg ? "gap-3.5" : "gap-3",
        className,
      )}
    >
      <LogoMark className={lg ? "h-12 w-12" : "h-10 w-10"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-medium tracking-[-0.02em]",
            lg ? "text-[1.65rem]" : "text-[1.3rem]",
          )}
        >
          Meko Denim
        </span>
        <span
          className={cn(
            "mt-1 font-normal tracking-[0.02em] opacity-70",
            lg ? "text-base" : "text-[0.8rem]",
          )}
        >
          Mills
        </span>
      </span>
    </span>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("shrink-0 overflow-visible", className)}
      aria-hidden="true"
    >
      <path
        d={MARK_THREAD}
        pathLength={1}
        className="logo-thread"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={MARK_STITCH}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="2.4 2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle
        cx="35"
        cy="34"
        r="2.9"
        fill="var(--color-selvedge)"
        className="logo-needle"
      />
    </svg>
  );
}
