import { ExternalLink, Linkedin } from "lucide-react";

import { LinkedInCarousel } from "@/components/marketing/linkedin-carousel";
import { Container } from "@/components/ui/container";
import { linkedInProfile } from "@/content/linkedin-posts";
import { getLinkedInPosts } from "@/lib/linkedin/get-linkedin-posts";

export async function LinkedInHighlights() {
  const posts = await getLinkedInPosts();

  return (
    <section
      className="chart-grid scroll-mt-28 bg-[linear-gradient(180deg,#ffffff_0%,var(--color-soft-aqua)_100%)] py-20 sm:py-28"
      aria-labelledby="linkedin-highlights-title"
    >
      <Container className="relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-maritime/25 bg-maritime/8 px-3 py-1 text-sm font-semibold uppercase tracking-normal text-maritime">
              <Linkedin aria-hidden="true" className="h-4 w-4" />
              LinkedIn
            </p>
            <h2
              id="linkedin-highlights-title"
              className="mt-5 text-4xl font-semibold tracking-normal text-navy sm:text-5xl"
            >
              Latest from ESMARINE on LinkedIn
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-mid-gray">
              Explore recent pre-purchase survey, vessel condition inspection, and marine field
              updates shared through the official ESMARINE LinkedIn page.
            </p>
          </div>
          <a
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-navy bg-navy px-6 py-3 text-base font-semibold text-white shadow-md shadow-navy/15 transition hover:-translate-y-0.5 hover:border-safety-orange/50 hover:bg-deep-navy motion-reduce:hover:translate-y-0"
            href={linkedInProfile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={linkedInProfile.label}
          >
            {linkedInProfile.label}
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
        <LinkedInCarousel posts={posts} />
      </Container>
    </section>
  );
}
