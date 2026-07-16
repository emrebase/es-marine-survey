import Image from "next/image";

import { siteImages, type SiteImage } from "@/content/site-images";

export function HeroGraphic() {
  const image: SiteImage = siteImages.heroGraphic;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden={image.role === "decorative" ? true : undefined}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(47,111,115,0.42),transparent_30%),linear-gradient(135deg,#071522_0%,#0b1f33_54%,#123044_100%)]" />
      <div className="absolute inset-y-0 right-0 w-full opacity-72 sm:opacity-75 md:w-[76%] md:opacity-100 lg:w-[72%]">
        <Image
          src={image.src}
          alt={image.role === "decorative" ? "" : image.alt}
          fill
          priority={image.priority}
          sizes="(min-width: 1024px) 72vw, (min-width: 768px) 76vw, 100vw"
          className="object-cover saturate-[1.02] contrast-[1.08]"
          style={{ objectPosition: image.objectPosition }}
          unoptimized={image.src.endsWith(".svg")}
        />
      </div>
      <div className="absolute inset-0 bg-deep-navy/48 md:bg-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/82 to-deep-navy/8" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-deep-navy/12 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-deep-navy to-transparent" />
      <div className="absolute bottom-14 left-1/2 hidden h-px w-[42rem] -translate-x-1/2 bg-white/12 lg:block" />
    </div>
  );
}
