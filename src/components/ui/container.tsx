import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "wide" | "page" | "narrow" | "fluid";
};

const sizes: Record<NonNullable<ContainerProps["size"]>, string> = {
  wide: "max-w-[1440px]",
  page: "max-w-[1320px]",
  narrow: "max-w-4xl",
  fluid: "max-w-none",
};

export function Container({ children, className = "", size = "wide" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full ${sizes[size]} px-5 sm:px-8 lg:px-10 2xl:px-12 ${className}`}>
      {children}
    </div>
  );
}
