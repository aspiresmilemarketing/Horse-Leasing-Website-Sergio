import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { leaseTiers } from "@/content/leaseTiers";

export interface LeaseTiersProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * Three lease tiers as a refined pricing trio. The middle "Full" tier is the
 * hero: lifted, gold-bordered, on a deep-olive card with a "Most popular"
 * ribbon. Each card carries a line-icon, the from-price, blurb, a checked
 * inclusion list, the available durations and a CTA into /leasing.
 */
export function LeaseTiers({ locale, dict }: LeaseTiersProps) {
  return (
    <Section tone="sand" spacing="lg" id="leasing">
      <SectionHeading
        align="center"
        eyebrow="Leasing"
        title={dict.sections.leaseTypes}
        subtitle="Three ways to ride — from a few days a week to a competition-ready partnership. Care is included in every tier."
      />

      <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
        {leaseTiers.map((tier) => {
          const featured = tier.id === "full";
          return (
            <article
              key={tier.id}
              className={cn(
                "relative flex flex-col rounded-[4px] p-8 transition-[transform,box-shadow] duration-300",
                featured
                  ? "bg-olive text-cream ring-2 ring-gold lg:-my-3 lg:py-11 shadow-[0_30px_70px_-35px_rgba(22,21,19,0.65)]"
                  : "bg-cream text-olive ring-1 ring-olive/12 hover:-translate-y-1 hover:shadow-[0_24px_55px_-32px_rgba(22,21,19,0.45)]",
              )}
            >
              {featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 font-sans text-[0.6rem] font-bold uppercase tracking-[0.18em] text-olive">
                  Most popular
                </span>
              )}

              <span
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full",
                  featured ? "bg-gold/15 text-gold" : "bg-olive/8 text-olive",
                )}
              >
                <Icon name={tier.icon} size={24} />
              </span>

              <h3
                className={cn(
                  "mt-5 font-display text-2xl tracking-tight",
                  featured ? "text-cream" : "text-olive",
                )}
              >
                {tier.name}
              </h3>

              <p className="mt-3 flex items-baseline gap-1.5">
                <span
                  className={cn(
                    "font-sans text-xs uppercase tracking-[0.14em]",
                    featured ? "text-cream/60" : "text-olive/50",
                  )}
                >
                  {dict.common.from}
                </span>
                <span
                  className={cn(
                    "font-display text-4xl",
                    featured ? "text-gold" : "text-olive",
                  )}
                >
                  €{tier.priceFrom}
                </span>
                <span
                  className={cn(
                    "font-sans text-sm",
                    featured ? "text-cream/60" : "text-olive/50",
                  )}
                >
                  {dict.common.perMonth}
                </span>
              </p>

              <p
                className={cn(
                  "mt-4 font-sans text-sm leading-relaxed",
                  featured ? "text-cream/80" : "text-olive/70",
                )}
              >
                {tier.blurb}
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {tier.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Icon
                      name="check"
                      size={18}
                      className={cn("mt-0.5", featured ? "text-gold" : "text-gold")}
                    />
                    <span
                      className={cn(
                        "font-sans text-sm leading-snug",
                        featured ? "text-cream/85" : "text-olive/75",
                      )}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <p
                className={cn(
                  "mt-6 font-sans text-xs uppercase tracking-[0.16em]",
                  featured ? "text-cream/55" : "text-olive/45",
                )}
              >
                {tier.durationsMonths.join(" · ")} months
              </p>

              <div className="mt-7 pt-1">
                <Button
                  as="a"
                  href={`/${locale}/leasing`}
                  variant={featured ? "primary" : "outline"}
                  size="md"
                  className={cn(
                    "w-full",
                    !featured && "border-olive/40 text-olive hover:bg-olive/5",
                  )}
                >
                  {dict.common.learnMore}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

export default LeaseTiers;
