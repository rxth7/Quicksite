"use client";

import { scrollToSelector } from "@/lib/smoother";

export function SmoothLink({
  href,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={(event) => {
        event.preventDefault();
        scrollToSelector(href);
      }}
    >
      {children}
    </a>
  );
}
