import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export interface WhatsIncludedProps {
  dict: Dictionary;
}

export function WhatsIncluded({ dict }: WhatsIncludedProps) {
  return (
    <Section tone="cream" spacing="lg" id="whats-included">
      <ScrollReveal>
        <SectionHeading
          eyebrow={dict.whatsIncluded.includedTitle}
          title={dict.sections.whatsIncluded}
          subtitle={dict.sections.whatsIncludedSubtitle}
        />
      </ScrollReveal>

      <ScrollReveal delay={150}>
        <div className="mt-12 overflow-hidden rounded-sm bg-olive text-cream ring-1 ring-olive/20 shadow-[0_24px_64px_-20px_rgba(22,21,19,0.4)]">
          <div className="grain relative grid md:grid-cols-2">
            <div className="p-8 sm:p-10 md:border-r md:border-cream/10">
              <h3 className="flex items-center gap-3 font-display text-xl text-cream">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold shadow-[0_0_16px_-4px_rgba(201,162,75,0.2)]">
                  <Icon name="check" size={18} />
                </span>
                {dict.whatsIncluded.includedTitle}
              </h3>
              <ul className="mt-6 flex flex-col gap-4">
                {dict.whatsIncluded.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 transition-colors duration-200 hover:text-cream">
                    <Icon name="check" size={18} className="mt-0.5 shrink-0 text-gold" />
                    <span className="font-sans text-[0.95rem] text-cream/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-cream/10 bg-olive-deep/30 p-8 sm:p-10 md:border-t-0">
              <h3 className="flex items-center gap-3 font-display text-xl text-cream/85">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/8 text-cream/60">
                  <svg
                    viewBox="0 0 24 24"
                    width={18}
                    height={18}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
                {dict.whatsIncluded.youArrangeTitle}
              </h3>
              <ul className="mt-6 flex flex-col gap-4">
                {dict.whatsIncluded.youArrange.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      width={18}
                      height={18}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="mt-0.5 shrink-0 text-cream/40"
                      aria-hidden
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    <span className="font-sans text-[0.95rem] text-cream/65">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}

export default WhatsIncluded;
