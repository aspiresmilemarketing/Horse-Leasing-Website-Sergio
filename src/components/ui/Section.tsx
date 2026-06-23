import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "cream" | "sand" | "olive" | "olive-deep" | "transparent";

const tones: Record<Tone, string> = {
  cream: "bg-cream text-olive",
  sand: "bg-sand text-olive",
  olive: "bg-olive text-cream",
  "olive-deep": "bg-olive-deep text-cream",
  transparent: "text-olive",
};

export interface SectionProps {
  children: ReactNode;
  /** Background tone — drives vertical rhythm/cadence across the page. */
  tone?: Tone;
  /** Vertical padding scale. */
  spacing?: "sm" | "md" | "lg";
  id?: string;
  as?: ElementType;
  className?: string;
  /** Skip the inner Container (for full-bleed content). */
  bleed?: boolean;
  containerClassName?: string;
}

const spacings = {
  sm: "py-16 sm:py-20",
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-32 lg:py-36",
};

/**
 * A page section: a full-width tinted band that owns its own background colour
 * (for the cream / sand / olive cadence used down the homepage) and wraps its
 * children in the shared {@link Container} unless `bleed` is set.
 */
export function Section({
  children,
  tone = "cream",
  spacing = "md",
  id,
  as: Tag = "section",
  className,
  bleed = false,
  containerClassName,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative w-full",
        tones[tone],
        spacings[spacing],
        className,
      )}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </Tag>
  );
}

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Shared max-width wrapper. Keeps horizontal padding consistent with the Nav
 * (max-w-7xl + matching gutters) so every section lines up edge-to-edge.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export default Section;
