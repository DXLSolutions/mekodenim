import Link from "next/link";
import { COMPANY } from "@/data/company";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { Liquid } from "@/components/motion/liquid";
import { WhatsAppIcon } from "./whatsapp-icon";

export function CtaBanner({ title = "Tell us what you are developing.", text = "Share the article, quantity and timeline. Our team replies within one business day with next steps for sampling and pricing." }: { title?: string; text?: string }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="shell">
        <Reveal className="relative isolate overflow-hidden rounded-[32px] bg-selvedge px-6 py-12 text-white sm:rounded-[40px] sm:px-14 sm:py-20 lg:px-20">
          <div className="twill absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
          <Liquid className="-z-10" />
          <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="title max-w-[18ch]">{title}</h2>
              <p className="mt-5 max-w-[52ch] text-lg text-white/90">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Magnetic className="block"><Link href="/inquiry" className="btn btn-light w-full">Request a quote</Link></Magnetic>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp group">
                <WhatsAppIcon className="ico-pulse h-5 w-5 text-white" />
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
