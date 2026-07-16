import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { siteImages } from "@/content/site-images";

type MetadataOptions = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  noindex = false,
}: MetadataOptions): Metadata {
  const canonical = new URL(path, siteConfig.siteUrl).toString();
  const socialImage = new URL(siteImages.openGraph.src, siteConfig.siteUrl).toString();

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: socialImage,
          width: siteImages.openGraph.width,
          height: siteImages.openGraph.height,
          alt: siteImages.openGraph.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
        }
      : undefined,
  };
}
