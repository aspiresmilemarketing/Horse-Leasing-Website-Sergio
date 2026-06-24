import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getLeaseTiers } from "@/content/leaseTiers";

export interface LeaseTiersProps {
  locale: Locale;
  dict: Dictionary;
}

export function LeaseTiers({ locale, dict }: LeaseTiersProps) {
  const tiers = getLeaseTiers(locale);

  return (
    <Section tone="sand" spacing="lg" id="leasing">
      <ScrollReveal>
        <SectionHeading
          align="center"
          eyebrow="Leasing"
          title={dict.sections.leaseTypes}
          subtitle={dict.sections.leaseTypesSubtitle}
        />
      </ScrollReveal>

      <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
        {tiers.map((tier, i) => {
          const featured = tier.id === "full";
          return (
            <ScrollReveal key={tier.id} delay={i * 120} as="article">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-sm p-8",
                  "transition-all duration-500 ease-out",
                  featured
                    ? "bg-olive text-cream ring-2 ring-gold lg:-my-4 lg:py-12 shadow-[0_32px_80px_-30px_rgba(22,21,19,0.7)]"
                    : "bg-cream text-olive ring-1 ring-olive/10 card-lift shadow-[0_8px_30px_-12px_rgba(22,21,19,0.15)]",
                )}
              >
                {featured && (
                  <>
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-5 py-1.5 font-sans text-[0.6rem] font-bold uppercase tracking-[0.2em] text-olive shadow-[0_4px_12px_-4px_rgba(201,162,75,0.5)]">
                      {dict.sections.mostPopular}
                    </span>
                    <div
                      aria-hidden
                      className="absolute inset-0 rounded-sm opacity-[0.04] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:3px_3px]"
                    />
                  </>
                )}

                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300",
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
                      featured ? "text-cream/55" : "text-olive/45",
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
                      featured ? "text-cream/55" : "text-olive/45",
                    )}
                  >
                    {dict.common.perMonth}
                  </span>
                </p>

                <p
                  className={cn(
                    "mt-4 font-sans text-sm leading-relaxed",
                    featured ? "text-cream/75" : "text-olive/65",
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
                        className={cn(
                          "mt-0.5 shrink-0",
                          featured ? "text-gold" : "text-gold",
                        )}
                      />
                      <span
                        className={cn(
                          "font-sans text-sm leading-snug",
                          featured ? "text-cream/80" : "text-olive/70",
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
                    featured ? "text-cream/50" : "text-olive/40",
                  )}
                >
                  {tier.durationsMonths.join(" · ")} {dict.common.months}
                </p>

                <div className="mt-auto pt-7">
                  <Button
                    as="a"
                    href={`/${locale}/leasing`}
                    variant={featured ? "primary" : "outline"}
                    size="md"
                    className={cn(
                      "w-full",
                      !featured && "border-olive/30 text-olive hover:bg-olive/5",
                    )}
                  >
                    {dict.common.learnMore}
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </Section>
  );
}

export default LeaseTiers;
