import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

export interface WhatsIncludedProps {
  dict: Dictionary;
}

/**
 * Cost-anxiety killer: a single warm olive panel split into "what's included"
 * (gold check rows) and "what you arrange" (muted plus rows), so the boundary
 * of the all-in price is unmistakable at a glance.
 */
export function WhatsIncluded({ dict }: WhatsIncludedProps) {
  return (
    <Section tone="cream" spacing="lg" id="whats-included">
      <SectionHeading
        eyebrow="No surprises"
        title={dict.sections.whatsIncluded}
        subtitle="Everything your horse needs is in the monthly fee. Here's exactly where the line is drawn."
      />

      <div className="mt-12 overflow-hidden rounded-[4px] bg-olive text-cream ring-1 ring-olive/20">
        <div className="grid md:grid-cols-2">
          {/* Included */}
          <div className="p-8 sm:p-10 md:border-r md:border-cream/12">
            <h3 className="flex items-center gap-3 font-display text-xl text-cream">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon name="check" size={18} />
              </span>
              {dict.whatsIncluded.includedTitle}
            </h3>
            <ul className="mt-6 flex flex-col gap-4">
              {dict.whatsIncluded.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon name="check" size={18} className="mt-0.5 text-gold" />
                  <span className="font-sans text-[0.95rem] text-cream/85">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* You arrange */}
          <div className="border-t border-cream/12 bg-olive-deep/40 p-8 sm:p-10 md:border-t-0">
            <h3 className="flex items-center gap-3 font-display text-xl text-cream/90">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 text-cream/70">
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
                    className="mt-0.5 shrink-0 text-cream/50"
                    aria-hidden
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  <span className="font-sans text-[0.95rem] text-cream/70">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default WhatsIncluded;
