type LenisLike = { stop: () => void; start: () => void };

let locks = 0;

/** Locks page scrolling (native and Lenis). Calls nest: each lock needs one unlock. */
export function lockScroll(on: boolean) {
  locks = Math.max(0, locks + (on ? 1 : -1));
  const locked = locks > 0;
  document.documentElement.style.overflow = locked ? "hidden" : "";
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (locked) lenis?.stop();
  else lenis?.start();
}
