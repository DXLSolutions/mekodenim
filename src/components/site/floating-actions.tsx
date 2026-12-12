"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { COMPANY } from "@/data/company";
import { WhatsAppIcon } from "./whatsapp-icon";

export function FloatingActions() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [chat, setChat] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 700);
      setChat(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const toTop = () => {
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: number) => void } }
    ).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <aside aria-label="Quick actions" className="fab-stack pointer-events-none fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            onClick={toTop}
            initial={{ opacity: 0, y: 16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            className="glass glass-sheen pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full text-ink transition-transform hover:-translate-y-1"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        href={COMPANY.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Meko Denim Mills on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: chat ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        tabIndex={chat ? 0 : -1}
        className="group pointer-events-auto flex h-14 items-center gap-0 overflow-hidden rounded-full bg-whatsapp pl-3.5 pr-3.5 text-whatsapp-ink shadow-[0_14px_34px_-12px_var(--color-whatsapp)] outline-none transition-[gap,padding] duration-500 focus-visible:ring-2 focus-visible:ring-selvedge focus-visible:ring-offset-2 hover:gap-2 hover:pr-5"
      >
        <WhatsAppIcon className="ico-pulse h-7 w-7 text-white" />
        <span className="max-w-0 whitespace-nowrap font-semibold opacity-0 transition-[max-width,opacity] duration-500 group-hover:max-w-40 group-focus-visible:max-w-40 group-focus-visible:opacity-100 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </motion.a>
    </aside>
  );
}
