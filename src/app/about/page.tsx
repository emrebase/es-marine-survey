import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/content/site-content";
import { siteImages } from "@/content/site-images";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.seo.about.title,
  description: siteConfig.seo.about.description,
  path: "/about",
});

export default function AboutPage() {
  const content = siteContent.about;
  const image = siteImages.aboutInspection;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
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
              { label: "About", href: "/about" },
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
                {["Scope first", "Objective observations", "Practical reporting"].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-border-gray bg-white/90 px-5 py-4 text-base font-semibold text-navy shadow-sm shadow-navy/5"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="image-shell aspect-[16/9]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
                style={{ objectPosition: image.objectPosition }}
                priority={image.priority}
                unoptimized={image.src.endsWith(".svg")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/45 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="max-w-md text-base font-medium leading-7 text-white/86">
                  Field observations are most useful when scope, access, and reporting standards are
                  agreed before attendance.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {content.sections.map((section) => (
              <article key={section.title} className="premium-card accent-rule p-7 pt-8 sm:p-8">
                <h2 className="text-2xl font-semibold text-navy">{section.title}</h2>
                {"body" in section && section.body ? (
                  <p className="mt-5 text-base leading-7 text-mid-gray">{section.body}</p>
                ) : null}
                <ul className="mt-5 space-y-4">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3 text-base leading-7 text-mid-gray">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-safety-orange"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-band py-18 sm:py-24">
        <Container className="relative">
          <div className="rounded-lg border border-border-gray bg-white/88 p-7 shadow-sm shadow-navy/5 md:p-9">
            <div className="flex flex-col gap-6 border-l-2 border-maritime/35 pl-5 md:flex-row md:items-center md:justify-between md:pl-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-semibold text-navy">{content.ctaHeading}</h2>
                <p className="mt-4 text-lg leading-8 text-mid-gray">{content.ctaBody}</p>
              </div>
              <ButtonLink href="/contact">
                {siteConfig.ctas.requestQuote}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
