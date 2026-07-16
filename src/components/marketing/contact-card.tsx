import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";

export function ContactCard() {
  const linkedIn = siteConfig.socialLinks.find((link) => link.id === "linkedin");

  return (
    <aside className="rounded-lg border border-border-gray bg-white p-7 shadow-sm shadow-navy/5">
      <p className="text-sm font-semibold uppercase tracking-normal text-maritime">
        Business Contact
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-navy">Direct details</h2>
      <div className="mt-7 space-y-6">
        <div className="flex gap-4 border-t border-border-gray pt-5 first:border-t-0 first:pt-0">
          <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-maritime/10 text-maritime ring-1 ring-maritime/10">
            <Phone aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-semibold text-navy">Phone</p>
            <a
              className="focus-ring rounded-sm text-base text-mid-gray underline hover:text-maritime"
              href={siteConfig.contact.phone.href}
              aria-label={siteConfig.contact.phone.ariaLabel}
            >
              {siteConfig.contact.phone.label}
            </a>
          </div>
        </div>

        <div className="flex gap-4 border-t border-border-gray pt-5">
          <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-maritime/10 text-maritime ring-1 ring-maritime/10">
            <Mail aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-semibold text-navy">Email</p>
            <a
              className="focus-ring rounded-sm text-base text-mid-gray underline hover:text-maritime"
              href={siteConfig.contact.email.href}
              aria-label={siteConfig.contact.email.ariaLabel}
            >
              {siteConfig.contact.email.label}
            </a>
          </div>
        </div>

        <div className="flex gap-4 border-t border-border-gray pt-5">
          <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-maritime/10 text-maritime ring-1 ring-maritime/10">
            <MapPin aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-base font-semibold text-navy">Address</p>
            <address className="text-base leading-7 text-mid-gray not-italic">
              {siteConfig.address.formattedLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        {linkedIn ? (
          <div className="flex gap-4 border-t border-border-gray pt-5">
            <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-maritime/10 text-maritime ring-1 ring-maritime/10">
              <Linkedin aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-semibold text-navy">LinkedIn</p>
              <a
                className="focus-ring rounded-sm text-base text-mid-gray underline hover:text-maritime"
                href={linkedIn.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={linkedIn.ariaLabel}
              >
                {linkedIn.ariaLabel}
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
