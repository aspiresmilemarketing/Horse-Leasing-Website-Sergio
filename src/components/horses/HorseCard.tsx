import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Availability, Horse } from "@/content/horses";
import { Badge } from "@/components/ui/Badge";

export interface HorseCardProps {
  horse: Horse;
  locale: Locale;
  dict: Dictionary;
  /** Hint to the image loader for above-the-fold cards. */
  priority?: boolean;
  className?: string;
}

const availabilityTone: Record<Availability, "gold" | "olive" | "sand"> = {
  available: "gold",
  booked: "olive",
  waitlist: "sand",
};

/**
 * Editorial horse card used on the homepage and (later) the /horses index.
 * A tall cinematic portrait with an availability badge floating over a soft
 * gradient scrim, then the horse's name, breed · level, and a one-line
 * personality teaser. The whole card is a single link; hovering zooms the
 * photograph and lifts the card.
 */
export function HorseCard({
  horse,
  locale,
  dict,
  priority = false,
  className,
}: HorseCardProps) {
  const tone = availabilityTone[horse.availability];
  const availabilityLabel = dict.common.availability[horse.availability];

  return (
    <Link
      href={`/${locale}/horses/${horse.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[3px] bg-cream",
        "ring-1 ring-olive/10 transition-[transform,box-shadow] duration-500 ease-out",
        "hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(22,21,19,0.55)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={horse.images[0]}
          alt={`${horse.name}, ${horse.breed}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0"
        />
        <div className="absolute left-4 top-4">
          <Badge tone={tone} className="shadow-[0_2px_8px_-2px_rgba(0,0,0,0.4)]">
            {availabilityLabel}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="font-display text-2xl leading-tight tracking-tight text-olive">
          {horse.name}
        </h3>
        <p className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.16em] text-gold">
          {horse.breed} <span className="text-olive/40">·</span> {horse.level}
        </p>
        <p className="mt-1 line-clamp-2 font-sans text-sm leading-relaxed text-olive/65">
          {horse.personality}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-olive transition-colors group-hover:text-gold">
          {dict.common.viewHorse}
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
        </span>
      </div>
    </Link>
  );
}

export default HorseCard;
