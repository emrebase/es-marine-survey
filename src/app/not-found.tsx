import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page Not Found | ESMARINE",
  description: "The requested ESMARINE page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="bg-light-gray py-20 sm:py-28">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-normal text-maritime">404</p>
        <h1 className="mt-3 text-4xl font-semibold text-navy">Page Not Found</h1>
        <p className="mt-4 text-base leading-7 text-mid-gray">
          The page may have moved or the address may be incorrect.
        </p>
        <Link
          href="/"
          className="focus-ring mt-8 inline-flex min-h-11 items-center justify-center rounded-md bg-maritime px-5 py-3 text-sm font-semibold text-white hover:bg-[#255A5D]"
        >
          Return Home
        </Link>
      </Container>
    </section>
  );
}
