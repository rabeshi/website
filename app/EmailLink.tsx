"use client";

import type { ReactNode } from "react";

// The address is assembled only when clicked, so it never appears
// in the page HTML where scrapers look for it.
const user = "rabeshi.george";
const domain = "gmail.com";



type Props = {
  className?: string;
  title?: string;
  ariaLabel?: string;
  children: ReactNode;
};

export default function EmailLink({ className, title, ariaLabel, children }: Props) {
  return (
    <a
      className={className}
      href="#contact"
      title={title}
      aria-label={ariaLabel}
      onClick={(event) => {
        event.preventDefault();
        window.location.href = `mailto:${user}@${domain}`;
      }}
    >
      {children}
    </a>
  );
}
