import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { siteImages } from "@/content/site-images";

export function Footer() {
  return (
    <footer className="navy-chart border-t border-white/10 bg-[linear-gradient(135deg,var(--color-deep-navy)_0%,var(--color-navy)_52%,var(--color-secondary-navy)_100%)] text-white">
      <Container className="relative py-16 sm:py-20" size="wide">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-16 w-24 items-center justify-center overflow-hidden rounded-md bg-white p-2 shadow-xl shadow-black/15">
                <Image
                  src={siteImages.logo.src}
                  alt={siteImages.logo.alt}
                  width={siteImages.logo.width}
                  height={siteImages.logo.height}
                  loading="eager"
                  sizes="80px"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-xl font-semibold">{siteConfig.businessName}</p>
                <p className="text-sm text-white/72">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/74">
              Independent vessel inspections, condition surveys, damage assessments, bunker surveys,
              technical inspections, and practical reporting.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-medium text-white/78">
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                Independent observations
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                Defined survey scope
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                Practical reporting
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-base font-semibold">Quick Links</h2>
            <ul className="mt-5 space-y-3.5 text-base text-white/72">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link className="focus-ring rounded-sm hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="focus-ring rounded-sm hover:text-white" href="/privacy">
                  Privacy Notice
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-semibold">Contact</h2>
            <ul className="mt-5 space-y-3.5 text-base text-white/72">
              <li>
                <a
                  className="focus-ring rounded-sm hover:text-white"
                  href={siteConfig.contact.phone.href}
                  aria-label={siteConfig.contact.phone.ariaLabel}
                >
                  {siteConfig.contact.phone.label}
                </a>
              </li>
              <li>
                <a
                  className="focus-ring rounded-sm hover:text-white"
                  href={siteConfig.contact.email.href}
                  aria-label={siteConfig.contact.email.ariaLabel}
                >
                  {siteConfig.contact.email.label}
                </a>
              </li>
              <li>
                <address className="not-italic leading-6">
                  {siteConfig.address.formattedLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
              {siteConfig.socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="focus-ring rounded-sm hover:text-white"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.ariaLabel}
                  >
                    {link.ariaLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-7 text-sm text-white/62">
          <p>
            Copyright {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
