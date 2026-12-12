import type { Metadata } from "next";
import { Clock3, FileText, PackageSearch } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { COMPANY } from "@/data/company";
import { WhatsAppIcon } from "@/components/site/whatsapp-icon";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Send a quote or sample request to Meko Denim Mills in three short steps.",
};

const NEXT = [
  {
    icon: Clock3,
    title: "Reply within one business day",
    text: "A merchandiser reviews your requirement and replies by email.",
  },
  {
    icon: PackageSearch,
    title: "Sampling options",
    text: "We suggest constructions and arrange swatches or garment samples.",
  },
  {
    icon: FileText,
    title: "Written quotation",
    text: "Pricing, minimums and lead time, confirmed against your specification.",
  },
];

export default function InquiryPage() {
  return (
    <>
      <PageHero
        kicker="Request a quote"
        title="Three steps to a quotation."
        lede="Tell us who you are and what you are developing. Articles from your request list are included automatically."
        crumbs={[{ label: "Request a quote" }]}
      />
      <section className="bg-cotton py-16 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <div className="rounded-4xl bg-white p-6 shadow-[0_30px_80px_-50px_rgb(2_38_54/0.5)] sm:p-10">
            <InquiryForm />
          </div>
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[28px] bg-ink p-8 text-white">
              <h2 className="text-2xl font-normal">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {NEXT.map((n, i) => (
                  <li key={n.title} className="group flex gap-4">
                    <span className="icon-pop flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-chambray group-hover:bg-selvedge group-hover:text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium">{n.title}</p>
                      <p className="mt-1 text-white/75">{n.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[28px] bg-white p-8">
              <p className="font-medium">Prefer to talk?</p>
              <p className="mt-1 text-slate">
                Call or WhatsApp {COMPANY.phone}, {COMPANY.hours}.
              </p>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp group mt-5 w-full"
              >
                <WhatsAppIcon className="ico-pulse h-5 w-5 text-white" />
                Open WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
