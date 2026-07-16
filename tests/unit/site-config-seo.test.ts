import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/config/site";
import {
  isOfficialLinkedInPostUrl,
  linkedInProfile,
  linkedinPosts,
} from "@/content/linkedin-posts";
import { siteImages, type SiteImage } from "@/content/site-images";
import { getLinkedInPosts } from "@/lib/linkedin/get-linkedin-posts";
import {
  createLoopingLinkedInSlides,
  getLinkedInProgressLabel,
  getRealSlideCount,
  LINKEDIN_CAROUSEL_AUTOPLAY_MS,
  shouldAutoplayLinkedInCarousel,
} from "@/lib/linkedin/carousel-behavior";
import { organizationJsonLd, professionalServiceJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";

function expectNoEmptyOptionalValues(value: unknown) {
  if (Array.isArray(value)) {
    for (const item of value) {
      expectNoEmptyOptionalValues(item);
    }
    return;
  }

  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      expect(item, `${key} should not be undefined`).not.toBeUndefined();
      expect(item, `${key} should not be null`).not.toBeNull();
      expect(item, `${key} should not be an empty string`).not.toBe("");
      expectNoEmptyOptionalValues(item);
    }
  }
}

function collectFiles(root: string): string[] {
  const entries = readdirSync(root);
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = join(root, entry);
    const stats = statSync(fullPath);

    if (stats.isDirectory()) {
      files.push(...collectFiles(fullPath));
      continue;
    }

    files.push(fullPath);
  }

  return files;
}

const approvedLinkedInPostIds = [
  "pre-purchase-survey-7477361962314637312",
  "condition-inspection-7477361077748682753",
  "marine-survey-7473554070230958081",
  "pre-purchase-inspection-7473555302651629568",
  "vessel-assessment-7467273039290728448",
  "condition-survey-7465765082409381889",
] as const;

const approvedLinkedInPostTitles = [
  "Pre-Purchase Marine Survey",
  "Vessel Condition Inspection",
  "Independent Survey Attendance",
  "Pre-Purchase Inspection in Practice",
  "Vessel Assessment Update",
  "Condition Survey Highlights",
] as const;

const approvedLinkedInPostExcerpts = [
  "A recent ESMARINE field update focused on pre-purchase vessel inspection and condition assessment. View the original post for the complete survey update.",
  "An ESMARINE update highlighting practical vessel condition inspection activity carried out in support of an informed purchase decision.",
  "A field update from ESMARINE covering independent marine survey attendance and condition-inspection activity.",
  "A recent inspection update demonstrating the role of structured condition review before a vessel purchase.",
  "An ESMARINE project highlight related to vessel assessment, marine surveying, and condition-inspection work.",
  "A professional update from ESMARINE featuring pre-purchase survey and vessel condition-inspection activity.",
] as const;

const approvedLinkedInPostUrls = [
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361962314637312-cN-I",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361077748682753-35Rr",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473554070230958081-XFTS",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473555302651629568-fpYr",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7467273039290728448-6yNY",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7465765082409381889-0GjW",
] as const;

const approvedLinkedInActivityIds = [
  "7477361962314637312",
  "7477361077748682753",
  "7473554070230958081",
  "7473555302651629568",
  "7467273039290728448",
  "7465765082409381889",
] as const;

const approvedLinkedInImagePaths = [
  "/images/linkedin/posts/7477361962314637312-cover.webp",
  "/images/linkedin/posts/7477361077748682753-cover.webp",
  "/images/linkedin/posts/7473554070230958081-cover.webp",
  "/images/linkedin/posts/7473555302651629568-cover.webp",
  "/images/linkedin/posts/7467273039290728448-cover.webp",
  "/images/linkedin/posts/7465765082409381889-cover.webp",
] as const;

describe("site configuration", () => {
  it("centralizes verified public business contact values", () => {
    expect(siteConfig.brandName).toBe("ESMARINE");
    expect(siteConfig.companyName).toBe("ESMARINE");
    expect(siteConfig.businessName).toBe("ESMARINE");
    expect(siteConfig.name).toBe("ESMARINE");
    expect(siteConfig.tagline).toBe("Marine Consultants & Surveys");
    expect(siteConfig.legalName).toBeNull();
    expect(siteConfig.siteUrl).toBe("https://esmarinesurvey.com");
    expect(siteConfig.timezone).toBe("America/New_York");
    expect(siteConfig.publicEmail).toBe("es@esmarinesurvey.com");
    expect(siteConfig.contact.email.href).toBe("mailto:es@esmarinesurvey.com");
    expect(siteConfig.publicPhoneDisplay).toBe("+1 571-432-6615");
    expect(siteConfig.contact.phone.href).toBe("tel:+15714326615");
    expect(siteConfig.address.formatted).toBe(
      "13412 Matthews Vista Dr\nCentreville, VA 20120\nUSA",
    );
    expect(siteConfig.socialLinks).toEqual([
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/esmarine/",
        ariaLabel: "ESMARINE on LinkedIn",
      },
    ]);
  });

  it("points image configuration at local files with useful alt text", () => {
    for (const image of Object.values(siteImages) as SiteImage[]) {
      expect(image.src.startsWith("/images/")).toBe(true);
      expect(typeof image.priority).toBe("boolean");
      expect(image.objectPosition.length).toBeGreaterThan(0);

      if (image.role === "decorative") {
        expect(image.alt).toBe("");
      } else {
        expect(image.alt.trim().length).toBeGreaterThan(0);
      }

      const localPath = join(process.cwd(), "public", image.src.replace(/^\/+/, ""));
      expect(existsSync(localPath), `${image.src} should exist`).toBe(true);

      if (image.fallbackSrc) {
        const fallbackPath = join(process.cwd(), "public", image.fallbackSrc.replace(/^\/+/, ""));
        expect(existsSync(fallbackPath), `${image.fallbackSrc} should exist`).toBe(true);
      }
    }

    expect(siteImages.logo.alt).toBe("ESMARINE — Marine Consultants & Surveys");
    expect(siteImages.heroGraphic).toMatchObject({
      src: "/images/hero/esmarine-hero-vessel.webp",
      alt: "Top-down view of a container vessel at sea representing ESMARINE marine survey services",
      width: 1920,
      height: 1027,
      role: "informative",
      status: "available",
    });
    expect(siteImages.aboutInspection).toMatchObject({
      src: "/images/about/esmarine-surveyor-deck.webp",
      alt: "Marine surveyor carrying out an inspection on a vessel deck",
      width: 606,
      height: 424,
      role: "informative",
      status: "available",
    });
    expect(siteImages.serviceTechnicalInspection).toMatchObject({
      src: "/images/services/esmarine-engine-room.webp",
      alt: "Marine technical inspection inside a vessel engine room",
      width: 1000,
      height: 666,
      role: "informative",
      status: "available",
    });
    expect(siteImages.openGraph).toMatchObject({
      src: "/images/social/es-marine-og.svg",
      alt: "ESMARINE — Marine Consultants & Surveys",
      width: 1200,
      height: 630,
      role: "informative",
      status: "available",
    });
  });

  it("does not reference old-site or random remote image URLs in production source", () => {
    const productionFiles = [
      ...collectFiles(join(process.cwd(), "src")),
      ...collectFiles(join(process.cwd(), "public")),
    ];
    const source = productionFiles
      .filter((file) => /\.(ts|tsx|svg|css|md|json)$/i.test(file))
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");

    expect(source).not.toMatch(
      /assets\.zyrosite\.com|cdn-cgi\/image|images\.unsplash\.com|pexels\.com|pixabay\.com/i,
    );
    const legacyBrand = ["ES", "Marine"].join(" ");
    const legacySurveyBrand = [legacyBrand, "Survey"].join(" ");
    const legacyLinkedInHeading = ["Latest from", legacyBrand].join(" ");
    const legacyLinkedInCta = ["Follow", legacyBrand].join(" ");
    const legacyLinkedInLabel = [legacyBrand, "on LinkedIn"].join(" ");

    expect(source).not.toContain(legacyBrand);
    expect(source).not.toContain(legacySurveyBrand);
    expect(source).not.toContain(legacySurveyBrand.toUpperCase());
    expect(source).not.toContain(legacyLinkedInHeading);
    expect(source).not.toContain(legacyLinkedInCta);
    expect(source).not.toContain(legacyLinkedInLabel);
  });

  it("keeps unavailable WhatsApp, business hours, and service regions hidden from public config", () => {
    expect(siteConfig.whatsAppNumber).toBeNull();
    expect(siteConfig.contact.whatsapp.enabled).toBe(false);
    expect(siteConfig.contact.whatsapp.href).toBeNull();
    expect(siteConfig.businessHours).toBeNull();
    expect(siteConfig.serviceRegions).toHaveLength(0);
  });

  it("keeps the six approved LinkedIn highlights canonical and complete", async () => {
    expect(linkedInProfile.href).toBe("https://www.linkedin.com/company/esmarine/");
    expect(linkedinPosts).toHaveLength(6);
    await expect(getLinkedInPosts()).resolves.toBe(linkedinPosts);

    expect(linkedinPosts.map((item) => item.id)).toEqual([...approvedLinkedInPostIds]);
    expect(linkedinPosts.map((item) => item.title)).toEqual([...approvedLinkedInPostTitles]);
    expect(linkedinPosts.map((item) => item.excerpt)).toEqual([...approvedLinkedInPostExcerpts]);
    expect(linkedinPosts.map((item) => item.postUrl)).toEqual([...approvedLinkedInPostUrls]);
    expect(linkedinPosts.map((item) => item.activityId)).toEqual([...approvedLinkedInActivityIds]);
    expect(linkedinPosts.map((item) => item.image)).toEqual([...approvedLinkedInImagePaths]);
    expect(linkedinPosts.every((item) => item.mediaKind === "image")).toBe(true);
    expect(linkedinPosts.every((item) => item.mediaBadge === "Multiple photos")).toBe(true);
    expect(linkedinPosts.map((item) => item.featured)).toEqual([
      true,
      true,
      false,
      false,
      false,
      false,
    ]);
    expect(new Set(linkedinPosts.map((item) => item.image)).size).toBeGreaterThan(1);

    for (const [index, item] of linkedinPosts.entries()) {
      expect(item.id.trim().length).toBeGreaterThan(0);
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.excerpt.trim().length).toBeGreaterThan(0);
      expect(isOfficialLinkedInPostUrl(item.postUrl)).toBe(true);
      expect(item.postUrl).toContain(approvedLinkedInActivityIds[index]);
      expect(item.postUrl).not.toMatch(/[?#]/);
      expect(item.postUrl).not.toMatch(/utm_source|utm_medium|rcm/i);
      expect(item.image).toContain(item.activityId);

      expect(item.image).toBeDefined();
      expect(item.image?.startsWith("/images/")).toBe(true);
      const localPath = join(process.cwd(), "public", item.image?.replace(/^\/+/, "") ?? "");
      expect(existsSync(localPath), `${item.image} should exist`).toBe(true);
      expect(item.imageAlt?.trim().length).toBeGreaterThan(0);
    }

    const serializedPosts = JSON.stringify(linkedinPosts);
    for (const fragment of ["placeholder", "Company updates", "Owner-curated", "Use this card"]) {
      expect(serializedPosts).not.toMatch(new RegExp(fragment, "i"));
    }
  });

  it("keeps LinkedIn carousel progress, clones, and autoplay state deterministic", () => {
    const slides = createLoopingLinkedInSlides(linkedinPosts, 3);

    expect(LINKEDIN_CAROUSEL_AUTOPLAY_MS).toBe(5500);
    expect(slides).toHaveLength(12);
    expect(getRealSlideCount(slides)).toBe(6);
    expect(slides.filter((slide) => slide.isClone)).toHaveLength(6);
    expect(getLinkedInProgressLabel(0, linkedinPosts.length)).toBe("1 / 6");
    expect(getLinkedInProgressLabel(5, linkedinPosts.length)).toBe("6 / 6");

    expect(
      shouldAutoplayLinkedInCarousel({
        prefersReducedMotion: false,
        userPaused: false,
        interactionPaused: false,
        tabHidden: false,
        inViewport: true,
        itemCount: linkedinPosts.length,
      }),
    ).toBe(true);
    expect(
      shouldAutoplayLinkedInCarousel({
        prefersReducedMotion: true,
        userPaused: false,
        interactionPaused: false,
        tabHidden: false,
        inViewport: true,
        itemCount: linkedinPosts.length,
      }),
    ).toBe(false);
    expect(
      shouldAutoplayLinkedInCarousel({
        prefersReducedMotion: false,
        userPaused: true,
        interactionPaused: false,
        tabHidden: false,
        inViewport: true,
        itemCount: linkedinPosts.length,
      }),
    ).toBe(false);
  });
});

describe("business structured data", () => {
  it("includes verified address and contact data", () => {
    expect(organizationJsonLd()).toMatchObject({
      "@type": "Organization",
      name: "ESMARINE",
      alternateName: "ESMARINE Marine Consultants & Surveys",
      url: "https://esmarinesurvey.com",
      email: "es@esmarinesurvey.com",
      telephone: "+15714326615",
      address: {
        "@type": "PostalAddress",
        streetAddress: "13412 Matthews Vista Dr",
        addressLocality: "Centreville",
        addressRegion: "VA",
        postalCode: "20120",
        addressCountry: "US",
      },
      sameAs: ["https://www.linkedin.com/company/esmarine/"],
    });
  });

  it("does not output unavailable optional values", () => {
    for (const jsonLd of [organizationJsonLd(), professionalServiceJsonLd()]) {
      expect(jsonLd).toMatchObject({
        name: "ESMARINE",
        alternateName: "ESMARINE Marine Consultants & Surveys",
      });
      expectNoEmptyOptionalValues(jsonLd);
      expect(JSON.stringify(jsonLd)).not.toContain("undefined");
      expect(jsonLd).not.toHaveProperty("openingHours");
      expect(jsonLd).not.toHaveProperty("areaServed");
      expect(jsonLd).not.toHaveProperty("priceRange");
      expect(jsonLd).not.toHaveProperty("geo");
      expect(jsonLd).not.toHaveProperty("aggregateRating");
      expect(jsonLd).not.toHaveProperty("review");
      expect(jsonLd).not.toHaveProperty("contactPoint");
    }
  });
});

describe("production SEO URLs", () => {
  it("uses the corrected brand in manifest metadata", () => {
    expect(manifest()).toMatchObject({
      name: "ESMARINE — Marine Consultants & Surveys",
      short_name: "ESMARINE",
    });
  });

  it("uses the production domain for canonical, sitemap, and robots URLs", () => {
    const metadata = createPageMetadata({
      title: "Request a Marine Survey | ESMARINE",
      description: "Contact metadata test.",
      path: "/contact",
    });

    expect(metadata.alternates?.canonical).toBe("https://esmarinesurvey.com/contact");
    expect(metadata.openGraph).toMatchObject({
      url: "https://esmarinesurvey.com/contact",
      images: [
        {
          url: "https://esmarinesurvey.com/images/social/es-marine-og.svg",
          width: 1200,
          height: 630,
          alt: "ESMARINE — Marine Consultants & Surveys",
        },
      ],
    });
    expect(metadata.twitter).toMatchObject({
      images: ["https://esmarinesurvey.com/images/social/es-marine-og.svg"],
    });
    expect(sitemap().map((entry) => entry.url)).toContain("https://esmarinesurvey.com/contact");
    expect(robots().sitemap).toBe("https://esmarinesurvey.com/sitemap.xml");
  });
});
