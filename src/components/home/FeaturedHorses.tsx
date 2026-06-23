import type { Dictionary, Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { HorseCard } from "@/components/horses/HorseCard";
import { horses } from "@/content/horses";

export interface FeaturedHorsesProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * The first three horses surfaced as editorial cards, with the section header
 * and the "see all" CTA sharing a row on wide screens.
 */
export function FeaturedHorses({ locale, dict }: FeaturedHorsesProps) {
  const featured = horses.slice(0, 3);

  return (
    <Section tone="cream" spacing="lg" id="horses">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="The herd"
          title={dict.sections.featuredHorses}
          subtitle="Hand-matched to your level and ambition — from gentle schoolmasters to serious sport horses."
        />
        <Button
          as="a"
          href={`/${locale}/horses`}
          variant="ghost"
          size="md"
          className="shrink-0 self-start border border-olive/20 sm:self-end"
        >
          {dict.sections.allHorses}
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Button>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((horse, i) => (
          <HorseCard
            key={horse.slug}
            horse={horse}
            locale={locale}
            dict={dict}
            priority={i === 0}
          />
        ))}
      </div>
    </Section>
  );
}

export default FeaturedHorses;
