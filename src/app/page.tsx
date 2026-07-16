import {
  Anchor,
  ArrowRight,
  ClipboardCheck,
  FileText,
  Fuel,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { HeroGraphic } from "@/components/marketing/hero-graphic";
import { LinkedInHighlights } from "@/components/marketing/linkedin-highlights";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { serviceGroups, siteContent } from "@/content/site-content";
import { serviceJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.seo.home.title,
  description: siteConfig.seo.home.description,
  path: "/",
});

const icons = [ClipboardCheck, Fuel, Anchor, ShieldCheck, FileText];

export default function HomePage() {
  const content = siteContent.home;

  return (
    <>
      <JsonLd
        data={serviceGroups.map((service) => serviceJsonLd(service.title, service.summary))}
      />
      <section className="relative isolate overflow-hidden bg-deep-navy text-white">
        <HeroGraphic />
        <Container className="relative py-16 sm:py-28 lg:min-h-[760px] lg:py-32 xl:min-h-[820px]">
          <div className="max-w-[780px] pt-4 lg:w-[48%] lg:pt-12">
            <p className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-normal text-white/88 shadow-lg shadow-black/10 backdrop-blur sm:text-base">
              <span className="h-2 w-2 rounded-full bg-safety-orange" aria-hidden="true" />
              {content.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-[2.35rem] font-semibold leading-[1.03] tracking-normal text-white sm:mt-7 sm:text-[3.25rem] lg:text-[4.15rem] xl:text-[4.2rem]">
              {content.hero.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/84 sm:mt-7 sm:text-xl sm:leading-9">
              {content.hero.body}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row">
              <ButtonLink href="/contact" variant="inverse" className="min-h-14 px-7">
                {content.hero.primaryCta}
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink
                href="/services"
                variant="secondary"
                className="min-h-14 border-white/35 bg-white/10 px-7 text-white backdrop-blur hover:bg-white hover:text-navy"
              >
                {content.hero.secondaryCta}
              </ButtonLink>
            </div>
            <div className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
              {content.hero.proofPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-lg border border-white/12 bg-white/10 px-5 py-4 text-base font-medium leading-6 text-white/84 shadow-lg shadow-black/10 backdrop-blur"
                >
                  {point}
                </div>
              ))}
            </div>
            <p className="mt-7 text-base font-medium text-white/76">{content.hero.trustLine}</p>
          </div>
        </Container>
      </section>

      <section className="chart-grid relative bg-off-white py-20 sm:py-28">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-maritime/30 to-transparent"
          aria-hidden="true"
        />
        <Container className="relative">
          <SectionHeading title={content.services.heading} body={content.services.introduction} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {serviceGroups.map((service, index) => {
              const Icon = icons[index] ?? ClipboardCheck;
              return (
                <article key={service.title} className="premium-card accent-rule group flex flex-col p-7 pt-8 sm:p-8">
                  <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-maritime/10 text-maritime ring-1 ring-maritime/10 transition group-hover:bg-maritime group-hover:text-white">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-navy">{service.title}</h3>
                  <p className="mt-4 flex-1 text-base leading-7 text-mid-gray">{service.summary}</p>
                  <Link
                    href="/services"
                    className="focus-ring mt-7 inline-flex items-center gap-2 rounded-sm text-base font-semibold text-maritime hover:text-navy"
                  >
                    Explore Services
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-band py-20 sm:py-28">
        <div className="section-glow -left-24 top-16 h-72 w-72 bg-maritime/15" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.35fr] lg:items-start">
            <div>
              <SectionHeading title={content.whyChoose.heading} body={content.whyChoose.body} />
              <div className="mt-9 rounded-lg border border-maritime/20 bg-white/70 p-6 shadow-sm shadow-navy/5 backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-normal text-maritime">
                  Survey discipline
                </p>
                <div className="mt-5 grid gap-3 text-base font-semibold text-navy sm:grid-cols-3">
                  {["Scope", "Attend", "Report"].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border-gray bg-white px-4 py-3"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {content.whyChoose.points.map((point, index) => (
                <div
                  key={point}
                  className="flex min-h-32 gap-4 rounded-lg border border-border-gray bg-white/92 p-6 shadow-sm shadow-navy/5"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-safety-orange/10 text-sm font-semibold text-safety-orange ring-1 ring-safety-orange/20">
                    {index + 1}
                  </span>
                  <p className="text-lg font-semibold leading-7 text-navy">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="chart-grid bg-white py-20 sm:py-28">
        <Container className="relative">
          <SectionHeading title={content.process.heading} align="center" />
          <ol className="timeline-line mt-14 grid gap-6 lg:grid-cols-4">
            {content.process.steps.map((step, index) => (
              <li
                key={step.title}
                className="relative z-10 rounded-lg border border-border-gray bg-white p-7 pl-16 shadow-sm shadow-navy/5 lg:pl-7"
              >
                <span className="absolute left-5 top-7 flex h-11 w-11 items-center justify-center rounded-lg bg-safety-orange text-base font-semibold text-white shadow-md shadow-safety-orange/20 lg:static">
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold text-navy lg:mt-6">{step.title}</h3>
                <p className="mt-4 text-base leading-7 text-mid-gray">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <LinkedInHighlights />

      <section
        id="enquiry"
        className="navy-chart bg-[linear-gradient(135deg,var(--color-deep-navy)_0%,var(--color-navy)_62%,var(--color-secondary-navy)_100%)] py-20 text-white sm:py-28"
      >
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-normal text-white/88">
                <span className="h-2 w-2 rounded-full bg-safety-orange" aria-hidden="true" />
                {content.finalCta.eyebrow}
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-normal text-white sm:text-5xl">
                {content.finalCta.heading}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{content.finalCta.body}</p>
              <Link
                href="/privacy"
                className="focus-ring mt-7 inline-flex rounded-sm text-base font-semibold text-white/82 underline hover:text-white"
              >
                Read the privacy notice
              </Link>
            </div>
            <EnquiryForm sourcePath="/" heading={content.finalCta.heading} />
          </div>
        </Container>
      </section>
    </>
  );
}
