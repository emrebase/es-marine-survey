import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.seo.thankYou.title,
  description: siteConfig.seo.thankYou.description,
  path: "/thank-you",
  noindex: true,
});

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string }>;
}) {
  const params = await searchParams;
  const reference = params.reference;

  return (
    <section className="bg-light-gray py-20 sm:py-28">
      <Container className="max-w-3xl">
        <div className="rounded-lg border border-border-gray bg-white p-8 text-center shadow-sm">
          <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-maritime" />
          <h1 className="mt-5 text-4xl font-semibold tracking-normal text-navy">Thank You</h1>
          <p className="mt-4 text-base leading-7 text-mid-gray">
            Your marine survey enquiry has been received. The request will be reviewed and followed up using the contact
            details provided.
          </p>
          {reference ? (
            <p className="mt-5 rounded-lg bg-light-gray px-4 py-3 text-sm font-semibold text-navy">
              Enquiry reference: {reference}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/services"
              className="focus-ring inline-flex min-h-11 items-center justify-center rounded-md border border-border-gray px-5 py-3 text-sm font-semibold text-navy hover:border-maritime hover:text-maritime"
            >
              Explore Services
            </Link>
            <Link
              href="/"
              className="focus-ring inline-flex min-h-11 items-center justify-center rounded-md bg-maritime px-5 py-3 text-sm font-semibold text-white hover:bg-[#255A5D]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
