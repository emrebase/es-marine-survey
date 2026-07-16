import {
  Anchor,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Fuel,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { serviceGroups, siteContent } from "@/content/site-content";
import { siteImages } from "@/content/site-images";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.seo.services.title,
  description: siteConfig.seo.services.description,
  path: "/services",
});

const serviceIcons = [ClipboardCheck, Fuel, ShieldCheck, Anchor, FileText];

export default function ServicesPage() {
  const content = siteContent.services;
  const heroImage = siteImages.serviceTechnicalInspection;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          faqJsonLd(content.faqs),
          ...serviceGroups.map((service) => serviceJsonLd(service.title, service.summary)),
        ]}
      />
      <section className="chart-grid relative bg-[linear-gradient(135deg,var(--color-off-white)_0%,var(--color-soft-aqua)_55%,#ffffff_100%)] py-14 sm:py-20">
        <div
          className="section-glow right-0 top-0 h-80 w-80 bg-safety-orange/10"
          aria-hidden="true"
        />
        <Container className="relative">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
            ]}
          />
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="max-w-4xl">
              <p className="eyebrow-badge">{content.eyebrow}</p>
              <h1 className="mt-5 text-5xl font-semibold tracking-normal text-navy sm:text-6xl">
                {content.title}
              </h1>
              <p className="mt-7 text-xl leading-9 text-mid-gray">{content.intro}</p>
              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {["Defined scope", "Evidence-led reporting", "Practical next steps"].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-border-gray bg-white/90 px-5 py-4 text-base font-semibold text-navy shadow-sm shadow-navy/5"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="image-shell aspect-[16/10]">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
                style={{ objectPosition: heroImage.objectPosition }}
                priority={heroImage.priority}
                unoptimized={heroImage.src.endsWith(".svg")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/75 via-deep-navy/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-base font-medium leading-7 text-white/86">
                  Survey scope, attendance, and reporting are aligned before work begins.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="chart-grid bg-off-white py-20 sm:py-28">
        <Container className="relative">
          <div className="space-y-6">
            {serviceGroups.map((service, index) => {
              const Icon = serviceIcons[index] ?? ClipboardCheck;
              return (
                <article key={service.title} className="premium-card accent-rule group p-7 pt-8 sm:p-9">
                  <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-light-gray text-maritime transition group-hover:bg-maritime group-hover:text-white">
                          <Icon aria-hidden="true" className="h-6 w-6" />
                        </span>
                        <p className="rounded-full border border-maritime/15 bg-maritime/8 px-3.5 py-1.5 text-sm font-semibold text-maritime">
                          0{index + 1}
                        </p>
                      </div>
                      <h2 className="mt-6 text-3xl font-semibold text-navy">{service.title}</h2>
                      <p className="mt-5 text-lg leading-8 text-mid-gray">{service.summary}</p>
                      <p className="mt-5 border-l-2 border-maritime/30 pl-4 text-base leading-7 text-mid-gray">
                        {service.decisionValue}
                      </p>
                      <div className="mt-6">
                        <ButtonLink href="/contact" variant="secondary">
                          {service.cta}
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </ButtonLink>
                      </div>
                    </div>
                    <ul className="grid gap-4 sm:grid-cols-2">
                      {service.services.map((item) => (
                        <li
                          key={item}
                          className="flex min-h-20 gap-3 rounded-lg border border-border-gray bg-light-gray/70 p-5 text-base font-medium leading-7 text-navy"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-5 w-5 shrink-0 text-safety-orange"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-band py-20 sm:py-28">
        <Container className="relative">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-normal text-maritime">FAQ</p>
            <h2 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">{content.faqHeading}</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {content.faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-lg border border-border-gray bg-white/92 p-7 shadow-sm shadow-navy/5"
              >
                <h3 className="text-xl font-semibold text-navy">{faq.question}</h3>
                <p className="mt-4 text-base leading-7 text-mid-gray">{faq.answer}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
