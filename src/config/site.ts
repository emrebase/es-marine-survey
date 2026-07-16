type StructuredAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: "US";
  countryDisplay: string;
  formattedLines: readonly [string, string, string];
  formatted: string;
};

type SocialLink = {
  id: "linkedin";
  label: string;
  href: string;
  ariaLabel: string;
};

type ContactLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

type SiteConfig = {
  brandName: string;
  companyName: string;
  businessName: string;
  name: string;
  tagline: string;
  legalName: string | null;
  description: string;
  defaultLocale: "en";
  productionDomain: string;
  siteUrl: string;
  timezone: string;
  businessTimezone: string;
  publicEmail: string;
  publicPhoneDisplay: string;
  publicPhoneE164: string;
  whatsAppNumber: string | null;
  address: StructuredAddress;
  businessHours: string | null;
  serviceRegions: readonly string[];
  ownerReviewRequired: readonly string[];
  contact: {
    email: ContactLink;
    phone: ContactLink & { e164: string };
    whatsapp: {
      label: string;
      href: string | null;
      enabled: boolean;
      number: string | null;
    };
    businessHours: string | null;
    serviceRegions: readonly string[];
    address: StructuredAddress;
  };
  navigation: ReadonlyArray<{ label: string; href: string }>;
  ctas: {
    requestQuote: string;
    leaveDetails: string;
    contactUs: string;
    discussSurvey: string;
    requestAvailability: string;
  };
  surveyTypes: readonly [
    "Vessel Condition & Transaction Survey",
    "On/Off-Hire & Bunker Survey",
    "Damage & Casualty Survey",
    "Vetting & Compliance Support",
    "Technical Inspection & Consulting",
    "Condition / Technical Report",
    "Other",
  ];
  seo: {
    home: { title: string; description: string };
    about: { title: string; description: string };
    services: { title: string; description: string };
    contact: { title: string; description: string };
    privacy: { title: string; description: string };
    thankYou: { title: string; description: string };
  };
  socialLinks: readonly SocialLink[];
};

const businessName = "ESMARINE";
const tagline = "Marine Consultants & Surveys";
const productionDomain = "https://esmarinesurvey.com";
const publicEmail = "es@esmarinesurvey.com";
const publicPhoneDisplay = "+1 571-432-6615";
const publicPhoneE164 = "+15714326615";

const address: StructuredAddress = {
  streetAddress: "13412 Matthews Vista Dr",
  addressLocality: "Centreville",
  addressRegion: "VA",
  postalCode: "20120",
  addressCountry: "US",
  countryDisplay: "USA",
  formattedLines: ["13412 Matthews Vista Dr", "Centreville, VA 20120", "USA"],
  formatted: "13412 Matthews Vista Dr\nCentreville, VA 20120\nUSA",
};

export const siteConfig = {
  brandName: businessName,
  companyName: businessName,
  businessName,
  name: businessName,
  tagline,
  legalName: null,
  description:
    "Independent vessel inspections, condition surveys, damage assessments, bunker surveys, technical inspections, and practical reporting.",
  defaultLocale: "en",
  productionDomain,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? productionDomain,
  timezone: process.env.BUSINESS_TIMEZONE ?? "America/New_York",
  businessTimezone: process.env.BUSINESS_TIMEZONE ?? "America/New_York",
  publicEmail,
  publicPhoneDisplay,
  publicPhoneE164,
  whatsAppNumber: null,
  address,
  businessHours: null,
  serviceRegions: [],
  ownerReviewRequired: [
    "Legal company name",
    "Final confirmation of service names and scope wording",
    "Ownership or license confirmation for any vessel or survey photography",
    "WhatsApp business number",
    "Business hours",
    "Service regions",
    "Company registration information",
    "Analytics IDs",
    "SMTP provider and credentials",
    "Meta WhatsApp Cloud API credentials and approved template",
  ],
  contact: {
    email: {
      label: publicEmail,
      href: `mailto:${publicEmail}`,
      ariaLabel: `Email ${businessName} at ${publicEmail}`,
    },
    phone: {
      label: publicPhoneDisplay,
      e164: publicPhoneE164,
      href: `tel:${publicPhoneE164}`,
      ariaLabel: `Call ${businessName} at ${publicPhoneDisplay}`,
    },
    whatsapp: {
      label: "WhatsApp number not confirmed",
      href: null,
      enabled: false,
      number: null,
    },
    businessHours: null,
    serviceRegions: [],
    address,
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  ctas: {
    requestQuote: "Request a Survey",
    leaveDetails: "Leave Your Details",
    contactUs: "Contact Us",
    discussSurvey: "Discuss This Survey",
    requestAvailability: "Request Availability",
  },
  surveyTypes: [
    "Vessel Condition & Transaction Survey",
    "On/Off-Hire & Bunker Survey",
    "Damage & Casualty Survey",
    "Vetting & Compliance Support",
    "Technical Inspection & Consulting",
    "Condition / Technical Report",
    "Other",
  ],
  seo: {
    home: {
      title: "Marine Surveyor & Vessel Inspection Services | ESMARINE",
      description:
        "Independent marine survey services, vessel condition surveys, damage assessments, bunker surveys, technical inspections, and practical reporting.",
    },
    about: {
      title: "About ESMARINE | Independent Marine Survey Support",
      description:
        "Learn about ESMARINE's objective approach to vessel inspection, condition reporting, damage surveys, and technical marine support.",
    },
    services: {
      title: "Marine Survey Services | ESMARINE",
      description:
        "Marine survey services including vessel condition survey, pre-purchase vessel inspection, bunker survey, on-hire and off-hire survey, damage survey, and technical inspection.",
    },
    contact: {
      title: "Request a Marine Survey | ESMARINE",
      description:
        "Send vessel or IMO details, preferred survey date, survey type, and available contact details to request marine survey availability.",
    },
    privacy: {
      title: "Privacy Notice | ESMARINE",
      description:
        "How ESMARINE handles enquiry information, notifications, storage, service providers, and privacy requests.",
    },
    thankYou: {
      title: "Thank You | ESMARINE",
      description: "Confirmation page for marine survey enquiries.",
    },
  },
  socialLinks: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/esmarine/",
      ariaLabel: "ESMARINE on LinkedIn",
    },
  ],
} satisfies SiteConfig;

export type SurveyType = (typeof siteConfig.surveyTypes)[number];
