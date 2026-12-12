import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";
import { PageHero } from "@/components/site/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Meko Denim Mills in SITE, Karachi. Email, phone, WhatsApp and address.",
};

const CHANNELS = [
  {
    icon: Mail,
    motion: "ico-bob",
    tile: "bg-ink text-white",
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
  {
    icon: Phone,
    motion: "ico-ring",
    tile: "bg-ink text-white",
    label: "Phone",
    value: COMPANY.phone,
    href: COMPANY.phoneHref,
  },
  {
    icon: WhatsAppIcon,
    motion: "ico-pulse",
    tile: "bg-whatsapp text-white",
    label: "WhatsApp",
    value: "Chat with our team",
    href: COMPANY.whatsapp,
  },
  { icon: Clock, motion: "ico-tick", tile: "bg-ink text-white", label: "Office hours", value: COMPANY.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Talk to the mill directly."
        lede="Questions about an article, a document or a visit. Send a message and our team replies within one business day."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-cotton py-16 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div className="space-y-4">
            {CHANNELS.map((c, i) => {
              const inner = (
                <>
                  <span className={`icon-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${c.tile}`}>
                    <c.icon className={`${c.motion} h-5 w-5`} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-slate">{c.label}</span>
                    <span className="block text-lg font-medium">{c.value}</span>
                  </span>
                </>
              );
              return (
                <Reveal key={c.label} delay={i * 0.06}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="lift group flex items-center gap-4 rounded-3xl bg-white p-5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-3xl bg-white p-5">
                      {inner}
                    </div>
                  )}
                </Reveal>
              );
            })}
            <Reveal
              delay={0.3}
              className="group overflow-hidden rounded-3xl bg-white"
            >
              <div className="flex items-start gap-4 p-5">
                <span className="icon-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-selvedge text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-slate">Mill address</span>
                  <span className="block text-lg font-medium">
                    {COMPANY.address}
                  </span>
                </span>
              </div>
              <iframe
                title="Map of SITE industrial area, Karachi"
                src="https://www.openstreetmap.org/export/embed.html?bbox=66.96%2C24.88%2C67.04%2C24.94&layer=mapnik"
                className="h-60 w-full border-0 grayscale-[0.3]"
                loading="lazy"
              />
            </Reveal>
          </div>

          <Reveal
            delay={0.1}
            className="rounded-4xl bg-white p-7 shadow-[0_30px_80px_-50px_rgb(2_38_54/0.5)] sm:p-10"
          >
            <h2 className="text-3xl font-normal tracking-tight">
              Send a message
            </h2>
            <p className="mt-2 text-slate">
              For pricing and sampling, the{" "}
              <a href="/inquiry" className="link-u font-medium text-ink">
                quote request
              </a>{" "}
              gets you a faster answer.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
