import NextLink from "next/link";
import type { ReactNode } from "react";

export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <NextLink
      className={className}
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {children}
    </NextLink>
  );
}

export function renderDisplayTitle(lines: string[]) {
  return (
    <>
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </>
  );
}

export function SectionHeading({
  lead,
  emphasis,
  tail,
  centered = false,
  className = "",
}: {
  lead: string;
  emphasis: string;
  tail: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`plum-heading text-[3rem] leading-[0.92] tracking-[0.01em] text-[#1d1d1d] sm:text-[4rem] lg:text-[4.75rem] ${centered ? "text-center" : ""} ${className}`}
    >
      {lead}{" "}
      <span className="italic font-normal" style={{ fontStyle: "italic" }}>
        {emphasis}
      </span>{" "}
      {tail}
    </h2>
  );
}
