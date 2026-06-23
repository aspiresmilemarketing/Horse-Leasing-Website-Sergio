import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/content/steps";

export interface HowItWorksProps {
  dict: Dictionary;
}

/**
 * The six-step journey rendered as a connected path on a deep olive band: a
 * gold spine threads the big Fraunces numerals so it reads as one continuous
 * route from enquiry to first ride, not six detached boxes.
 */
export function HowItWorks({ dict }: HowItWorksProps) {
  return (
    <Section tone="olive" spacing="lg" id="how-it-works">
      <SectionHeading
        align="center"
        eyebrow="The journey"
        title={<span className="text-cream">{dict.sections.howItWorks}</span>}
        subtitle={
          <span className="text-cream/70">
            From first message to first canter — a guided, no-pressure path.
          </span>
        }
      />

      <ol className="relative mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.n} className="relative flex gap-5">
            {/* Connector to next item (within a row, on larger screens) */}
            {i % 3 !== 2 && i !== steps.length - 1 && (
              <span
                aria-hidden
                className="absolute left-16 right-0 top-7 hidden h-px bg-gradient-to-r from-gold/50 to-transparent lg:block"
              />
            )}
            <span
              className={cn(
                "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full",
                "border border-gold/40 bg-olive-deep font-display text-2xl text-gold",
              )}
            >
              {step.n}
            </span>
            <div className="pt-1">
              <h3 className="font-display text-xl tracking-tight text-cream">
                {step.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-cream/65">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default HowItWorks;
