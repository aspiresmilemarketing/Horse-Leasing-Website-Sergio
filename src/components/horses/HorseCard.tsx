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
  priority?: boolean;
  className?: string;
}

const availabilityTone: Record<Availability, "gold" | "olive" | "sand"> = {
  available: "gold",
  booked: "olive",
  waitlist: "sand",
};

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
        "group relative flex flex-col overflow-hidden rounded-sm bg-cream",
        "ring-1 ring-olive/8 shadow-[0_8px_32px_-12px_rgba(22,21,19,0.15)]",
        "transition-all duration-500 ease-out",
        "hover:-translate-y-2 hover:shadow-[0_32px_64px_-24px_rgba(22,21,19,0.35)] hover:ring-olive/15",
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
          className="object-cover transition-transform duration-[1s] ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/5 to-transparent transition-opacity duration-500 group-hover:from-ink/60"
        />
        <div className="absolute left-4 top-4">
          <Badge tone={tone} className="shadow-[0_2px_8px_-2px_rgba(0,0,0,0.35)]">
            {availabilityLabel}
          </Badge>
        </div>

        {/* Horse name overlay at bottom of image */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-2xl leading-tight tracking-tight text-cream drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
            {horse.name}
          </h3>
          <p className="mt-1 font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-gold drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
            {horse.breed} <span className="text-cream/50">·</span> {horse.level}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="line-clamp-2 font-sans text-sm leading-relaxed text-olive/60">
          {horse.personality}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-olive/70 transition-colors duration-300 group-hover:text-gold">
          {dict.common.viewHorse}
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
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
