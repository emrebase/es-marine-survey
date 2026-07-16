export type SiteImageRole = "informative" | "decorative";
export type SiteImageStatus = "available" | "owner-required";

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority: boolean;
  fallbackSrc?: string;
  objectPosition: string;
  role: SiteImageRole;
  status: SiteImageStatus;
  purpose: string;
};

const maritimeFallback = "/images/shared/marine-technical-graphic.svg";

export const siteImages = {
  logo: {
    src: "/images/brand/es-marine-logo.webp",
    fallbackSrc: "/images/brand/es-marine-logo-source.jpg",
    alt: "ESMARINE — Marine Consultants & Surveys",
    width: 384,
    height: 307,
    priority: true,
    objectPosition: "center",
    role: "informative",
    status: "available",
    purpose: "Company brand mark for header, footer, and brand references.",
  },
  heroGraphic: {
    src: "/images/hero/esmarine-hero-vessel.webp",
    alt: "Top-down view of a container vessel at sea representing ESMARINE marine survey services",
    width: 1920,
    height: 1027,
    priority: true,
    objectPosition: "74% center",
    role: "informative",
    status: "available",
    purpose: "Owner-approved top-down container vessel image used as the primary Home hero visual.",
  },
  linkedinCompanyUpdates: {
    src: "/images/linkedin/company-updates.webp",
    alt: "Commercial container vessel underway",
    width: 960,
    height: 640,
    priority: false,
    objectPosition: "center",
    role: "informative",
    status: "available",
    purpose: "LinkedIn highlight card visual sourced from the same documented CC0 vessel image.",
  },
  aboutInspection: {
    src: "/images/about/esmarine-surveyor-deck.webp",
    alt: "Marine surveyor carrying out an inspection on a vessel deck",
    width: 606,
    height: 424,
    priority: true,
    objectPosition: "center",
    role: "informative",
    status: "available",
    purpose: "Owner-supplied About-page inspection image showing survey attendance on deck.",
  },
  serviceVesselCondition: {
    src: maritimeFallback,
    alt: "Maritime chart motif for future vessel condition survey imagery",
    width: 1200,
    height: 760,
    priority: false,
    objectPosition: "center",
    role: "informative",
    status: "owner-required",
    purpose:
      "Future vessel condition service image slot; currently not rendered in the page layout.",
  },
  serviceDamageSurvey: {
    src: maritimeFallback,
    alt: "Maritime chart motif for future damage survey imagery",
    width: 1200,
    height: 760,
    priority: false,
    objectPosition: "center",
    role: "informative",
    status: "owner-required",
    purpose:
      "Future damage survey service image slot; currently not rendered in the page layout.",
  },
  serviceBunkerSurvey: {
    src: maritimeFallback,
    alt: "Maritime chart motif for future bunker and on-off-hire survey imagery",
    width: 1200,
    height: 760,
    priority: false,
    objectPosition: "center",
    role: "informative",
    status: "owner-required",
    purpose:
      "Future bunker and on-off-hire service image slot; currently not rendered in the page layout.",
  },
  serviceTechnicalInspection: {
    src: "/images/services/esmarine-engine-room.webp",
    alt: "Marine technical inspection inside a vessel engine room",
    width: 1000,
    height: 666,
    priority: true,
    objectPosition: "center",
    role: "informative",
    status: "available",
    purpose:
      "Owner-supplied Services-page engine-room inspection image; displayed without generative editing or logo removal.",
  },
  openGraph: {
    src: "/images/social/es-marine-og.svg",
    alt: "ESMARINE — Marine Consultants & Surveys",
    width: 1200,
    height: 630,
    priority: false,
    objectPosition: "center",
    role: "informative",
    status: "available",
    purpose: "Branded social-sharing image for Open Graph and Twitter cards.",
  },
} satisfies Record<string, SiteImage>;
