import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export interface EnquiryCtaProps {
  locale: Locale;
  dict: Dictionary;
}

export function EnquiryCta({ locale, dict }: EnquiryCtaProps) {
  return (
    <section
      id="enquire"
      className="grain relative isolate overflow-hidden bg-olive py-28 text-cream sm:py-36"
    >
      <Image
        src="https://images.unsplash.com/photo-1534773728080-33d31da27ae5?auto=format&fit=crop&w=2000&q=80"
        alt="Rider and horse silhouetted against Sicilian sunset"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-olive via-olive/80 to-olive/50"
      />

      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
      />

      <Container className="relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl">
            <span className="flex items-center gap-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.32em] text-gold">
              <span aria-hidden className="h-px w-8 bg-gold/50" />
              {dict.nav.enquire}
            </span>
            <h2 className="mt-6 font-display text-4xl leading-[1.06] tracking-tight text-cream sm:text-5xl lg:text-[3.5rem]">
              {dict.sections.enquire}
            </h2>
            <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-cream/75">
              {dict.sections.enquireSubtitle}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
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
                className="border-white/60 text-white hover:border-white hover:bg-white/10"
              >
                {dict.common.whatsapp}
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}

export default EnquiryCta;
