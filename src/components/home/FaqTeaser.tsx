import type { Dictionary, Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { faqs } from "@/content/faqs";

export interface FaqTeaserProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * The four most common questions in a constrained-width accordion, with a CTA
 * through to the full FAQ page. Two-column on desktop: header left, answers
 * right, so it doesn't read as an endless stack.
 */
export function FaqTeaser({ locale, dict }: FaqTeaserProps) {
  const top = faqs.slice(0, 4).map(({ q, a }) => ({ q, a }));

  return (
    <Section tone="sand" spacing="lg" id="faq">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Answers"
            title={dict.sections.faq}
            subtitle="The questions riders ask us most. Everything else is one message away."
          />
          <div className="mt-8">
            <Button as="a" href={`/${locale}/faq`} variant="outline" size="md" className="border-olive/40 text-olive hover:bg-olive/5">
              {dict.nav.faq}
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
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
        </div>

        <Accordion items={top} />
      </div>
    </Section>
  );
}

export default FaqTeaser;
