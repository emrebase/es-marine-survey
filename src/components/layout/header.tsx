"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { siteImages } from "@/content/site-images";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = siteConfig.navigation;

  return (
    <header className="sticky top-0 z-40 border-b border-border-gray/80 bg-white/94 shadow-sm shadow-navy/5 backdrop-blur-md">
      <a
        href="#main-content"
        className="focus-ring sr-only rounded-md bg-white px-4 py-3 text-sm font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>
      <Container className="flex min-h-20 items-center justify-between" size="wide">
        <Link
          href="/"
          className="focus-ring flex items-center gap-3 rounded-md"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-[54px] w-[72px] items-center justify-center overflow-hidden rounded-md border border-border-gray bg-white p-1.5 shadow-sm shadow-navy/10">
            <Image
              src={siteImages.logo.src}
              alt={siteImages.logo.alt}
              width={siteImages.logo.width}
              height={siteImages.logo.height}
              priority={siteImages.logo.priority}
              sizes="64px"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-semibold text-navy">{siteConfig.name}</span>
            <span className="block text-sm text-mid-gray">{siteConfig.tagline}</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring rounded-sm text-base font-medium transition hover:text-maritime ${
                  active ? "text-maritime" : "text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <ButtonLink href="/contact" className="min-h-12 px-6">
            {siteConfig.ctas.requestQuote}
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-border-gray text-navy md:hidden"
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </Container>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-border-gray bg-white/98 py-4 shadow-lg shadow-navy/10 md:hidden"
        >
          <Container className="flex flex-col gap-2" size="wide">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring rounded-md px-3 py-3 text-base font-medium text-navy hover:bg-light-gray"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/contact" className="mt-2 w-full" onClick={() => setOpen(false)}>
              {siteConfig.ctas.requestQuote}
            </ButtonLink>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
