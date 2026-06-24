import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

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
        <span className="flex items-center gap-3 font-sans text-[0.68rem] font-medium uppercase tracking-[0.32em] text-gold">
          <span aria-hidden className="h-px w-8 bg-gold/50" />
          {eyebrow}
          <span aria-hidden className="h-px w-8 bg-gold/50" />
        </span>
      ) : null}
      <h2 className="font-display text-[1.9rem] leading-[1.06] tracking-tight text-olive sm:text-4xl lg:text-[2.85rem]">
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "font-sans text-base leading-relaxed text-olive/65 sm:text-lg",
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
