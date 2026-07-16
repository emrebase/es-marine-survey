import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ContactCard } from "@/components/marketing/contact-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/content/site-content";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.seo.contact.title,
  description: siteConfig.seo.contact.description,
  path: "/contact",
});

export default function ContactPage() {
  const content = siteContent.contact;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="chart-grid relative bg-[linear-gradient(135deg,var(--color-off-white)_0%,var(--color-soft-aqua)_55%,#ffffff_100%)] py-14 sm:py-20">
        <div
          className="section-glow right-0 top-0 h-80 w-80 bg-maritime/15"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <div className="max-w-4xl">
            <p className="eyebrow-badge">{content.eyebrow}</p>
            <h1 className="mt-5 text-5xl font-semibold tracking-normal text-navy sm:text-6xl">
              {content.title}
            </h1>
            <p className="mt-7 text-xl leading-9 text-mid-gray">{content.intro}</p>
          </div>
        </Container>
      </section>

      <section className="chart-grid bg-off-white py-20 sm:py-28">
        <Container className="relative">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-start">
            <EnquiryForm sourcePath="/contact" heading={content.title} />
            <div className="space-y-6">
              <aside className="rounded-lg border border-border-gray bg-white p-7 shadow-sm shadow-navy/5">
                <h2 className="text-2xl font-semibold text-navy">What happens next</h2>
                <ul className="mt-5 space-y-4">
                  {[
                    "The vessel and survey requirement are reviewed.",
                    "Scope, availability, and commercial details are confirmed before attendance.",
                    "Your enquiry details are handled confidentially.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-7 text-mid-gray">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-safety-orange"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              <ContactCard />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
