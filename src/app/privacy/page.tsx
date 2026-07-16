import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.seo.privacy.title,
  description: siteConfig.seo.privacy.description,
  path: "/privacy",
});

const sections = [
  {
    title: "Information Collected",
    body: "The enquiry form collects the contact details, vessel or IMO details, location, preferred survey date, survey type, project notes, and consent timestamp submitted by the visitor.",
  },
  {
    title: "Purpose of Processing",
    body: "The information is used to review the survey requirement, respond to the enquiry, confirm scope and availability, and keep an internal record of the request.",
  },
  {
    title: "Email and WhatsApp Notifications",
    body: "When configured, the website sends the submitted enquiry to the business by authenticated email. Optional Meta WhatsApp Cloud API notifications may also be sent to the business contact number.",
  },
  {
    title: "Storage and Retention",
    body: "Enquiries are stored in the application database so requests are not lost if a notification fails. Retention periods should be confirmed by the business owner and reviewed with legal counsel.",
  },
  {
    title: "Service Providers",
    body: "The website may use hosting, database, SMTP email, WhatsApp Cloud API, analytics, and security providers where configured. Only the information needed for those services should be processed.",
  },
  {
    title: "Security",
    body: "The application uses validation, rate limiting, secure headers, honeypot spam controls, optional Turnstile checks, and server-side processing. No website can guarantee absolute security.",
  },
  {
    title: "Contact and Data Rights",
    body: `Visitors can use the public email address, ${siteConfig.publicEmail}, to ask about enquiry information held by ESMARINE.`,
  },
  {
    title: "Analytics and Cookies",
    body: "Analytics are disabled unless a measurement ID is configured. If analytics or additional cookies are enabled, the owner should confirm notice and consent requirements before launch.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <section className="bg-light-gray py-12 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy", href: "/privacy" }]} />
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-normal text-maritime">Privacy Notice</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal text-navy sm:text-5xl">
              Privacy Notice
            </h1>
            <p className="mt-6 text-lg leading-8 text-mid-gray">
              This notice explains how enquiry information is handled by the ESMARINE website. It is written in
              plain English and should be reviewed before production launch.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-18 sm:py-24">
        <Container className="max-w-4xl">
          {/* Legal review: confirm governing law, retention periods, controller identity, and data-subject process. */}
          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title} className="border-b border-border-gray pb-8 last:border-b-0">
                <h2 className="text-2xl font-semibold text-navy">{section.title}</h2>
                <p className="mt-3 text-base leading-7 text-mid-gray">{section.body}</p>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
