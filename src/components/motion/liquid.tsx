/** Drifting, shape-shifting colour pools for dark sections. Pure CSS, server-rendered. */
export function Liquid({ className = "" }: { className?: string }) {
  return (
    <div className={`liquid ${className}`} aria-hidden="true">
      <span style={{ top: "-18%", right: "-12%", ["--c" as string]: "rgb(30 78 110 / 0.6)", ["--x" as string]: "-10vw", ["--y" as string]: "8vh" }} />
      <span style={{ bottom: "-30%", left: "-14%", ["--s" as string]: "48vmax", ["--c" as string]: "rgb(169 188 203 / 0.22)", ["--m" as string]: "18s", ["--d" as string]: "28s" }} />
      <span className="max-md:hidden" style={{ top: "30%", left: "40%", ["--s" as string]: "26vmax", ["--c" as string]: "rgb(192 38 45 / 0.22)", ["--m" as string]: "11s", ["--d" as string]: "19s", ["--x" as string]: "-14vw", ["--y" as string]: "-10vh" }} />
    </div>
  );
}
