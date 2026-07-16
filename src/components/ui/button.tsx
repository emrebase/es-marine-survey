import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "inverse" | "ghost";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "border border-maritime/80 bg-[linear-gradient(135deg,var(--color-maritime)_0%,var(--color-navy)_100%)] text-white shadow-lg shadow-maritime/20 hover:border-safety-orange/70 hover:shadow-xl hover:shadow-navy/20",
  secondary:
    "border border-border-gray bg-white text-navy shadow-sm shadow-navy/5 hover:border-maritime hover:text-maritime hover:shadow-md hover:shadow-navy/10",
  inverse:
    "border border-white bg-white text-navy shadow-lg shadow-black/15 hover:border-safety-orange/50 hover:bg-off-white",
  ghost: "text-navy hover:bg-light-gray hover:text-maritime",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
