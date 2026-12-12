import type { Metadata } from "next";
import { BadgeCheck, Calendar, Hash, Building2 } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/motion/reveal";
import { CERTIFICATES, DEMO_LABEL } from "@/data/content";

export const metadata: Metadata = { title: "Certifications", description: "Certificate scope, issuer, reference and validity for Meko Denim Mills." };

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        kicker="Certifications"
        title="Scope, issuer and validity, on the record."
        lede="Each certificate below shows what it covers and until when, so your compliance team can verify it with the issuing body."
        crumbs={[{ label: "Certifications" }]}
      >
        <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm text-chambray">{DEMO_LABEL}</span>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="shell grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {CERTIFICATES.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.08}>
              <article className="lift group flex h-full flex-col rounded-[28px] border border-line p-8">
                <div className="flex items-center justify-between">
                  <span className="icon-pop flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-white">
                    <BadgeCheck className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-mist px-3 py-1 text-sm text-slate">Demo record</span>
                </div>
                <h2 className="mt-6 text-2xl font-medium tracking-tight">{c.name}</h2>
                <p className="mt-2 flex-1 text-slate">{c.scope}</p>
                <dl className="mt-6 space-y-3 border-t border-line pt-5 text-[0.95rem]">
                  <div className="flex items-center gap-3"><Building2 className="h-4 w-4 text-indigo" aria-hidden="true" /><dt className="sr-only">Issuer</dt><dd>{c.issuer}</dd></div>
                  <div className="flex items-center gap-3"><Hash className="h-4 w-4 text-indigo" aria-hidden="true" /><dt className="sr-only">Reference</dt><dd>{c.reference}</dd></div>
                  <div className="flex items-center gap-3"><Calendar className="h-4 w-4 text-indigo" aria-hidden="true" /><dt className="sr-only">Validity</dt><dd>{c.validity}</dd></div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="shell">
          <p className="mt-10 max-w-[70ch] text-slate">These records are placeholders for layout review. Before launch, each will be replaced with MDM’s verified certificate and a link to the issuer’s public database.</p>
        </div>
      </section>
      <CtaBanner title="Need the full certificate pack?" text="Tell us which standards your programme requires and we will share scope documents and test reports." />
    </>
  );
}
