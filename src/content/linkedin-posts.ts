import { siteConfig } from "@/config/site";

export type LinkedInPost = {
  id: string;
  activityId: string;
  title: string;
  excerpt: string;
  postUrl: string;
  publishedLabel?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  mediaKind: "image" | "video-poster" | "fallback";
  mediaBadge?: string;
  featured?: boolean;
};

export const linkedInProfile = {
  label: "Follow ESMARINE on LinkedIn",
  href: "https://www.linkedin.com/company/esmarine/",
};

const companyPage = linkedInProfile.href;
const postPrefix = "https://www.linkedin.com/posts/esmarine_";
const mediaBadge = "Multiple photos";

export const linkedinPosts: readonly LinkedInPost[] = [
  {
    id: "pre-purchase-survey-7477361962314637312",
    activityId: "7477361962314637312",
    title: "Pre-Purchase Marine Survey",
    excerpt:
      "A recent ESMARINE field update focused on pre-purchase vessel inspection and condition assessment. View the original post for the complete survey update.",
    postUrl:
      "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361962314637312-cN-I",
    publishedLabel: "Latest update",
    image: "/images/linkedin/posts/7477361962314637312-cover.webp",
    imageAlt: "ESMARINE pre-purchase marine survey field update",
    mediaKind: "image",
    mediaBadge,
    featured: true,
  },
  {
    id: "condition-inspection-7477361077748682753",
    activityId: "7477361077748682753",
    title: "Vessel Condition Inspection",
    excerpt:
      "An ESMARINE update highlighting practical vessel condition inspection activity carried out in support of an informed purchase decision.",
    postUrl:
      "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361077748682753-35Rr",
    publishedLabel: "Recent project",
    image: "/images/linkedin/posts/7477361077748682753-cover.webp",
    imageAlt: "ESMARINE vessel condition inspection field update",
    imagePosition: "center",
    mediaKind: "image",
    mediaBadge,
    featured: true,
  },
  {
    id: "marine-survey-7473554070230958081",
    activityId: "7473554070230958081",
    title: "Independent Survey Attendance",
    excerpt:
      "A field update from ESMARINE covering independent marine survey attendance and condition-inspection activity.",
    postUrl:
      "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473554070230958081-XFTS",
    publishedLabel: "Survey update",
    image: "/images/linkedin/posts/7473554070230958081-cover.webp",
    imageAlt: "ESMARINE independent survey attendance field update",
    imagePosition: "center",
    mediaKind: "image",
    mediaBadge,
    featured: false,
  },
  {
    id: "pre-purchase-inspection-7473555302651629568",
    activityId: "7473555302651629568",
    title: "Pre-Purchase Inspection in Practice",
    excerpt:
      "A recent inspection update demonstrating the role of structured condition review before a vessel purchase.",
    postUrl:
      "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473555302651629568-fpYr",
    publishedLabel: "Inspection update",
    image: "/images/linkedin/posts/7473555302651629568-cover.webp",
    imageAlt: "ESMARINE pre-purchase vessel inspection field update",
    imagePosition: "center",
    mediaKind: "image",
    mediaBadge,
    featured: false,
  },
  {
    id: "vessel-assessment-7467273039290728448",
    activityId: "7467273039290728448",
    title: "Vessel Assessment Update",
    excerpt:
      "An ESMARINE project highlight related to vessel assessment, marine surveying, and condition-inspection work.",
    postUrl:
      "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7467273039290728448-6yNY",
    publishedLabel: "Field activity",
    image: "/images/linkedin/posts/7467273039290728448-cover.webp",
    imageAlt: "ESMARINE vessel assessment field update",
    imagePosition: "center",
    mediaKind: "image",
    mediaBadge,
    featured: false,
  },
  {
    id: "condition-survey-7465765082409381889",
    activityId: "7465765082409381889",
    title: "Condition Survey Highlights",
    excerpt:
      "A professional update from ESMARINE featuring pre-purchase survey and vessel condition-inspection activity.",
    postUrl:
      "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7465765082409381889-0GjW",
    publishedLabel: "Project highlight",
    image: "/images/linkedin/posts/7465765082409381889-cover.webp",
    imageAlt: "ESMARINE condition survey field update",
    imagePosition: "center",
    mediaKind: "image",
    mediaBadge,
    featured: false,
  },
] as const;

export function isOfficialLinkedInPostUrl(postUrl: string) {
  const hasTrackingParameters = /[?&](utm_source|utm_medium|rcm)=/i.test(postUrl);
  const hasQueryOrFragment = /[?#]/.test(postUrl);

  if (hasTrackingParameters || hasQueryOrFragment) {
    return false;
  }

  return postUrl === companyPage || postUrl.startsWith(postPrefix);
}

export const linkedInAriaLabel = `${siteConfig.businessName} on LinkedIn`;
