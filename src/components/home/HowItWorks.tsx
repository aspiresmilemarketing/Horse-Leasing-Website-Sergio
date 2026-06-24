import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getSteps } from "@/content/steps";

export interface HowItWorksProps {
  locale: Locale;
  dict: Dictionary;
}

export function HowItWorks({ locale, dict }: HowItWorksProps) {
  const stepsData = getSteps(locale);

  return (
    <Section tone="olive" spacing="lg" id="how-it-works" className="grain relative">
      <ScrollReveal>
        <SectionHeading
          align="center"
          eyebrow={locale === "it" ? "Il percorso" : "The journey"}
          title={<span className="text-cream">{dict.sections.howItWorks}</span>}
          subtitle={
            <span className="text-cream/65">
              {dict.sections.howItWorksSubtitle}
            </span>
          }
        />
      </ScrollReveal>

      <ol className="relative mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {stepsData.map((step, i) => (
          <ScrollReveal key={step.n} delay={i * 100} as="li">
            <div className="relative flex gap-5">
              {i % 3 !== 2 && i !== stepsData.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-16 right-0 top-7 hidden h-px bg-gradient-to-r from-gold/40 to-transparent lg:block"
                />
              )}
              <span
                className={cn(
                  "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full",
                  "border border-gold/30 bg-olive-deep/80 font-display text-2xl text-gold",
                  "shadow-[0_0_24px_-4px_rgba(201,162,75,0.15)]",
                  "transition-all duration-300 hover:border-gold/60 hover:shadow-[0_0_32px_-4px_rgba(201,162,75,0.3)]",
                )}
              >
                {step.n}
              </span>
              <div className="pt-1">
                <h3 className="font-display text-xl tracking-tight text-cream">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-cream/60">
                  {step.body}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </ol>
    </Section>
  );
}

export default HowItWorks;
