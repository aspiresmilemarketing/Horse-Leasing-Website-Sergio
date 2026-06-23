import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/content/reviews";

export interface TestimonialsProps {
  dict: Dictionary;
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={cn("h-4 w-4", i < rating ? "text-gold" : "text-olive/20")}
          fill="currentColor"
          aria-hidden
        >
          <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.6l-4.95 2.6.94-5.5-4-3.9 5.53-.8z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * Live social proof as Google-style review cards in a masonry-feel column
 * layout: avatar, name + location, a real star bar rendered from the numeric
 * rating, then the quote. Light cards on a cream ground keep it credible.
 */
export function Testimonials({ dict }: TestimonialsProps) {
  return (
    <Section tone="cream" spacing="lg" id="reviews">
      <SectionHeading
        align="center"
        eyebrow="Riders"
        title={dict.sections.reviews}
        subtitle="Real words from leasers across Sicily, Europe and the UK."
      />

      <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
        {reviews.map((review) => (
          <figure
            key={review.name}
            className="break-inside-avoid rounded-[4px] bg-white/70 p-6 ring-1 ring-olive/10 shadow-[0_12px_40px_-30px_rgba(22,21,19,0.5)]"
          >
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-olive/10">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <figcaption className="min-w-0">
                <p className="truncate font-display text-base text-olive">
                  {review.name}
                </p>
                <p className="truncate font-sans text-xs uppercase tracking-[0.12em] text-olive/50">
                  {review.location}
                </p>
              </figcaption>
              <svg
                viewBox="0 0 48 48"
                className="ml-auto h-5 w-5 shrink-0"
                aria-hidden
              >
                <path fill="#4285F4" d="M44 24c0-1.4-.1-2.7-.4-4H24v8h11.3c-.5 2.6-2 4.8-4.3 6.3v5.2h6.9C42 36 44 30.5 44 24z" />
                <path fill="#34A853" d="M24 44c5.4 0 9.9-1.8 13.2-4.9l-6.9-5.2c-1.9 1.3-4.3 2-6.3 2-4.9 0-9-3.3-10.5-7.7H6.4v5.4C9.7 39.8 16.3 44 24 44z" />
                <path fill="#FBBC05" d="M13.5 28.2c-.4-1.1-.6-2.3-.6-3.5s.2-2.4.6-3.5v-5.4H6.4C5.5 18 5 21 5 24s.5 6 1.4 8.2l7.1-4z" />
                <path fill="#EA4335" d="M24 13.7c2.9 0 5.5 1 7.5 2.9l5.6-5.6C33.9 7.7 29.4 6 24 6 16.3 6 9.7 10.2 6.4 16.4l7.1 5.4c1.5-4.4 5.6-8.1 10.5-8.1z" />
              </svg>
            </div>

            <div className="mt-4">
              <Stars rating={review.rating} />
            </div>

            <blockquote className="mt-3 font-sans text-sm leading-relaxed text-olive/75">
              {review.text}
            </blockquote>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export default Testimonials;
