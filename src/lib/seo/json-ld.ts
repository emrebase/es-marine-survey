import { siteConfig } from "@/config/site";

type JsonLd = Record<string, unknown>;

function cleanJsonLd<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => cleanJsonLd(item)).filter((item) => item !== undefined) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .map(([key, item]) => [key, cleanJsonLd(item)])
        .filter(([, item]) => {
          if (item === undefined || item === null || item === "") {
            return false;
          }

          if (Array.isArray(item) && item.length === 0) {
            return false;
          }

          return true;
        }),
    ) as T;
  }

  return value;
}

function postalAddressJsonLd(): JsonLd {
  return {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.streetAddress,
    addressLocality: siteConfig.address.addressLocality,
    addressRegion: siteConfig.address.addressRegion,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.addressCountry,
  };
}

function verifiedContactJsonLd(): JsonLd {
  return cleanJsonLd({
    email: siteConfig.publicEmail,
    telephone: siteConfig.publicPhoneE164,
    address: postalAddressJsonLd(),
    sameAs: siteConfig.socialLinks.map((link) => link.href),
  });
}

export function organizationJsonLd(): JsonLd {
  return cleanJsonLd({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.businessName,
    alternateName: `${siteConfig.businessName} ${siteConfig.tagline}`,
    legalName: siteConfig.legalName,
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    ...verifiedContactJsonLd(),
  });
}

export function professionalServiceJsonLd(): JsonLd {
  return cleanJsonLd({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.businessName,
    alternateName: `${siteConfig.businessName} ${siteConfig.tagline}`,
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    ...verifiedContactJsonLd(),
  });
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.businessName,
    url: siteConfig.siteUrl,
  };
}

export function serviceJsonLd(name: string, description: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: siteConfig.businessName,
      url: siteConfig.siteUrl,
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteConfig.siteUrl).toString(),
    })),
  };
}

export function faqJsonLd(items: Array<{ question: string; answer: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
