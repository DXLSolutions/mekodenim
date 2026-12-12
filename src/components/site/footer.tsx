import Link from "next/link";
import { CATEGORIES, COMPANY, NAV } from "@/data/company";
import { Marquee } from "@/components/motion/marquee";
import { Liquid } from "@/components/motion/liquid";
import { FooterWordmark } from "./footer-wordmark";
import { Logo } from "./logo";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white">
      <Liquid className="-z-10 opacity-70" />
      <div className="selvedge-rule" />
      <div className="border-b border-white/10 py-10 text-[clamp(3rem,9vw,8rem)] font-light leading-none tracking-tight text-white/90">
        <Marquee items={["Denim fabric", "Denim garments", "Knitwear", "Made in Karachi"]} />
      </div>
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="group inline-flex rounded-xl" title="Meko Denim Mills home">
            <Logo size="lg" compact />
          </Link>
          <p className="mt-4 max-w-[34ch] text-chambray">{COMPANY.legalName}. A B2B textile manufacturer within the Mekotex Group.</p>
          <Link href="/inquiry" className="btn btn-red mt-6">
            Request a quote
          </Link>
        </div>
        <div>
          <h3 className="font-medium">Catalog</h3>
          <ul className="mt-4 space-y-2.5 text-chambray">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link className="tick-link" href={`/catalog/${c.slug}`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-medium">Company</h3>
          <ul className="mt-4 space-y-2.5 text-chambray">
            {NAV.filter((n) => n.href !== "/catalog").map((n) => (
              <li key={n.href}>
                <Link className="tick-link" href={n.href}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-medium">Visit or call</h3>
          <address className="mt-4 space-y-2.5 not-italic text-chambray">
            <p className="group flex gap-3">
              <MapPin className="ico-pin mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              {COMPANY.address}
            </p>
            <p>
              <a className="group flex min-h-11 items-center gap-3 hover:text-white" href={`mailto:${COMPANY.email}`}>
                <Mail className="ico-bob h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                {COMPANY.email}
              </a>
            </p>
            <p>
              <a className="group flex min-h-11 items-center gap-3 hover:text-white" href={COMPANY.phoneHref}>
                <Phone className="ico-ring h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                {COMPANY.phone}
              </a>
            </p>
            <p className="group flex gap-3">
              <Clock className="ico-tick mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              {COMPANY.hours}
            </p>
          </address>
        </div>
      </div>
      <div className="shell">
        <FooterWordmark />
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col justify-between gap-3 pb-28 pt-6 text-sm text-chambray sm:flex-row sm:pb-6 sm:pr-28">
          <p>© 2026 {COMPANY.legalName}</p>
          <p>Imagery is illustrative. Specifications are confirmed on inquiry.</p>
        </div>
      </div>
    </footer>
  );
}
