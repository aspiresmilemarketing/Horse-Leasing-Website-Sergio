import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export interface EnquiryCtaProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * Closing call-to-action band over a darkened equestrian image. Stands in for
 * the homepage "enquiry" block until Task 11 slots the real embedded form
 * around it — hence it lives as its own component with its own section.
 */
export function EnquiryCta({ locale, dict }: EnquiryCtaProps) {
  return (
    <section
      id="enquire"
      className="relative isolate overflow-hidden bg-olive py-28 text-cream sm:py-36"
    >
      <Image
        src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=2000&q=80"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-olive via-olive/85 to-olive/60"
      />

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <span className="flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.28em] text-gold">
            <span aria-hidden className="h-px w-6 bg-gold/60" />
            {dict.nav.enquire}
          </span>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight text-cream sm:text-5xl">
            {dict.sections.enquire}
          </h2>
          <p className="mt-5 max-w-xl font-sans text-lg leading-relaxed text-cream/80">
            Tell us about your riding and your dates. We&apos;ll match you with a
            horse and have you in the saddle under the Sicilian sun.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button as="a" href={`/${locale}/contact`} variant="primary" size="lg">
              {dict.nav.enquire}
            </Button>
            <Button
              as="a"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              className="border-cream/70 text-cream hover:bg-cream/10"
            >
              {dict.common.whatsapp}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default EnquiryCta;
