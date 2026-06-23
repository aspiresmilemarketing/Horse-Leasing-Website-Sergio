import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/**
 * The standard section header used across the site: a small gold tracked
 * eyebrow, a Fraunces display title, and an optional muted subtitle. Generous
 * vertical rhythm; left- or centre-aligned.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center mx-auto max-w-2xl" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className="flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.28em] text-gold">
          <span aria-hidden className="h-px w-6 bg-gold/60" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-3xl leading-[1.08] tracking-tight text-olive sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "font-sans text-base leading-relaxed text-olive/70 sm:text-lg",
            centered ? "max-w-xl" : "max-w-2xl",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
