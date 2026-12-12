"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, ClipboardList, Menu, Phone, X } from "lucide-react";
import { CATEGORIES, COMPANY, NAV } from "@/data/company";
import { useRequestList } from "./request-list";
import { cn } from "@/lib/utils";
import { lockScroll } from "@/lib/scroll-lock";

/** Pages whose first section is a dark banner the header can sit over. */
// Pages that open on a dark banner get a transparent, light header at the top. The home hero is light.
const DARK_TOP = (path: string) => path !== "/" && !path.startsWith("/admin");

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const { count, setOpen } = useRequestList();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close menus on navigation
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobile) return;
    lockScroll(true);
    return () => lockScroll(false);
  }, [mobile]);

  const resting = !scrolled && !mega && !mobile;
  const clear = DARK_TOP(pathname) && resting;
  // On light-topped pages (home) the bar sits on the page itself until you scroll: no panel, no shadow.
  const flat = !DARK_TOP(pathname) && resting;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500",
          clear
            ? "bg-transparent text-white"
            : flat
              ? "bg-transparent text-ink"
              : "glass glass-bar text-ink",
        )}
        onMouseLeave={() => {
          setMega(false);
          setHover(null);
        }}
      >
        <div
          className={cn(
            "hidden overflow-hidden transition-[max-height] duration-500 sm:block",
            scrolled ? "max-h-0" : "max-h-10",
          )}
        >
          <div
            className={cn(
              "text-[0.8rem]",
              clear ? "bg-black/20" : "bg-ink text-white",
            )}
          >
            <div className="shell flex h-9 items-center justify-between gap-4">
              <span className="truncate opacity-90">
                Part of the Mekotex Group, established 1979, in Karachi
              </span>
              <a
                href={COMPANY.phoneHref}
                className="hidden items-center gap-2 opacity-90 hover:opacity-100 sm:flex"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "shell flex items-center justify-between gap-6 transition-[height] duration-500",
            scrolled ? "h-16 sm:h-17" : "h-18 sm:h-20",
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-selvedge focus-visible:ring-offset-4"
            title="Meko Denim Mills home"
          >
            <span className="text-2xl font-medium tracking-[0.14em] transition-[letter-spacing] duration-500 group-hover:tracking-[0.2em] motion-reduce:transition-none">
              MDM
            </span>
            <span className="hidden border-l border-current/30 pl-3 text-[0.7rem] leading-tight opacity-80 sm:block">
              Meko Denim
              <br />
              Mills
            </span>
          </Link>

          <nav
            className="hidden items-center lg:flex"
            aria-label="Main"
            onMouseLeave={() => setHover(null)}
          >
            {NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => {
                    setHover(item.href);
                    setMega(item.href === "/catalog");
                  }}
                  onFocus={() => setMega(item.href === "/catalog")}
                  aria-current={active ? "page" : undefined}
                  className="relative rounded-full px-3.5 py-2 text-[0.95rem] font-medium outline-none focus-visible:ring-2 focus-visible:ring-selvedge"
                >
                  {hover === item.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className={cn(
                        "absolute inset-0 rounded-full",
                        clear ? "bg-white/15" : flat ? "bg-white" : "bg-mist",
                      )}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3.5 -bottom-1 h-0.75 rounded bg-selvedge"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={cn(
                "relative flex h-11 items-center gap-2 rounded-full px-4 text-[0.95rem] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-selvedge",
                clear
                  ? "bg-white/15 hover:bg-white/25"
                  : flat
                    ? "bg-white hover:bg-mist"
                    : "bg-mist hover:bg-chambray/50",
              )}
              aria-label={`Open request list, ${count} items`}
            >
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">Request list</span>
              <motion.span
                key={count}
                initial={{ scale: 1.7 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 14 }}
                className="flex h-6 min-w-6 items-center justify-center rounded-full bg-selvedge px-1.5 text-xs font-semibold text-white"
              >
                {count}
              </motion.span>
            </button>
            <Link
              href="/inquiry"
              className="btn btn-red hidden min-h-11 px-5 text-sm xl:inline-flex"
            >
              Get a quote
            </Link>
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-expanded={mobile}
              aria-label={mobile ? "Close menu" : "Open menu"}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-selvedge lg:hidden",
                clear ? "bg-white/15" : flat ? "bg-white" : "bg-mist",
              )}
            >
              {mobile ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-white text-ink shadow-xl lg:block"
            >
              <div className="shell grid grid-cols-[1fr_3fr] gap-10 py-8">
                <div>
                  <p className="text-2xl font-light leading-snug tracking-tight">
                    Denim and knitwear from one integrated mill.
                  </p>
                  <Link
                    href="/catalog"
                    className="link-u mt-5 inline-block font-medium"
                  >
                    Browse the full catalog
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-5">
                  {CATEGORIES.map((c, i) => (
                    <motion.div
                      key={c.slug}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + i * 0.05 }}
                    >
                      <Link href={`/catalog/${c.slug}`} className="group block">
                        <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-mist">
                          <Image
                            src={c.image}
                            alt=""
                            fill
                            sizes="300px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div>
                            <p className="font-medium">{c.name}</p>
                            <p className="text-sm text-slate">{c.short}</p>
                          </div>
                          <span className="arrow-swap h-5 w-5">
                            <ArrowUpRight
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                            <ArrowUpRight
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="selvedge-rule absolute inset-x-0 bottom-0 h-0.75 origin-left"
          style={{ scaleX: progress }}
        />
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-24 text-white sm:pt-30 lg:hidden"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav
              data-lenis-prevent
              className="scroll-dark shell flex flex-1 flex-col overflow-y-auto"
              aria-label="Mobile"
            >
              {[...NAV, { label: "Request a quote", href: "/inquiry" }].map(
                (item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05 }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-4 text-3xl font-light tracking-tight"
                    >
                      {item.label}
                      <ArrowUpRight
                        className="h-6 w-6 text-chambray"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                ),
              )}
              <div className="mt-auto py-8 text-chambray">
                <p>{COMPANY.email}</p>
                <p>{COMPANY.phone}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
