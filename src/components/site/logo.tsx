import { cn } from "@/lib/utils";

/**
 * The MDM lockup: a twill mark (three diagonal warp lines on a selvedge edge) beside the MDM
 * wordmark and "Meko Denim Mills". Draws in currentColor so it sits on light and dark headers.
 * To use an official logo file later, replace the contents of this component only.
 */
export function Logo({ className, compact = false, size = "md" }: { className?: string; compact?: boolean; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={cn("logo inline-flex items-center gap-3", className)}>
      <LogoMark className={lg ? "h-11 w-11" : "h-9 w-9"} />
      <span className={cn("font-medium leading-none tracking-[0.14em]", lg ? "text-3xl" : "text-2xl")}>MDM</span>
      {!compact && (
        <span className="hidden border-l border-current/30 pl-3 text-[0.7rem] leading-tight opacity-80 sm:block">
          Meko Denim
          <br />
          Mills
        </span>
      )}
    </span>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("logo-mark shrink-0", className)} aria-hidden="true">
      <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <clipPath id="logo-clip">
        <rect x="3" y="3" width="34" height="27" rx="9" />
      </clipPath>
      <g clipPath="url(#logo-clip)" className="logo-twill">
        {[-12, -2, 8, 18, 28].map((x) => (
          <line key={x} x1={x} y1="34" x2={x + 20} y2="4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        ))}
      </g>
      {/* The selvedge: a red edge line along the bottom of the cloth */}
      <line x1="9" y1="31.5" x2="31" y2="31.5" stroke="var(--color-selvedge)" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 3" />
    </svg>
  );
}
