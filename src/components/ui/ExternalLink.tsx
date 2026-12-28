import React from "react";
import { ArrowUpRight } from "lucide-react";

export function ExternalLink({ href, label, about }: { href: string; label: string; about: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${about} (opens in a new tab)`}
      className="link-highlight inline-flex items-center gap-1 w-fit shrink-0 font-body font-bold text-[length:var(--fs-sm)] text-[var(--rust)] whitespace-nowrap pb-0.5"
    >
      {label}
      <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
    </a>
  );
}
