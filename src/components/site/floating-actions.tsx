"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { COMPANY } from "@/data/company";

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
        className="group pointer-events-auto flex h-14 items-center gap-0 overflow-hidden rounded-full bg-whatsapp pl-4 pr-4 text-white shadow-[0_14px_34px_-12px_var(--color-whatsapp)] outline-none transition-[gap,padding] duration-500 focus-visible:ring-2 focus-visible:ring-selvedge focus-visible:ring-offset-2 hover:gap-2 hover:pr-5"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
        </svg>
        <span className="max-w-0 whitespace-nowrap font-medium opacity-0 transition-[max-width,opacity] duration-500 group-hover:max-w-40 group-focus-visible:max-w-40 group-focus-visible:opacity-100 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </motion.a>
    </aside>
  );
}
