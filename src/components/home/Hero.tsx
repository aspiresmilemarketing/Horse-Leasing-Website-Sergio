import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export function Hero({ locale, dict }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-olive">
      {/* Background photograph — rider galloping through Sicilian golden light */}
      <Image
        src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=2400&q=80"
        alt="A horse and rider cantering through golden Sicilian countryside"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_30%] transition-transform duration-[20s] ease-out"
      />

      {/* Multi-layer depth overlays */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-olive via-olive/50 to-olive/60"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-ink/70 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-olive/40 via-transparent to-transparent"
      />

      {/* Film grain */}
      <div aria-hidden className="grain absolute inset-0" />

      {/* Decorative gold accent line */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <Container className="relative z-10 pb-24 pt-36 sm:pb-32">
        <div className="max-w-3xl">
          <p className="hero-reveal flex items-center gap-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.36em] text-gold [animation-delay:120ms]">
            <span aria-hidden className="h-px w-10 bg-gold/60" />
            {dict.hero.eyebrow}
          </p>

          <h1 className="hero-reveal mt-7 font-display text-[2.8rem] font-medium leading-[1.02] tracking-tight text-cream [animation-delay:240ms] sm:text-6xl lg:text-[4.5rem]">
            {dict.hero.headline}
          </h1>

          <p className="hero-reveal mt-7 max-w-xl font-sans text-lg leading-relaxed text-cream/80 [animation-delay:380ms] sm:text-xl">
            {dict.hero.sub}
          </p>

          <div className="hero-reveal mt-12 flex flex-col gap-4 [animation-delay:500ms] sm:flex-row sm:items-center">
            <Button as="a" href={`/${locale}/horses`} variant="primary" size="lg">
              {dict.hero.ctaPrimary}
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
              {dict.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-cream/30 p-1.5">
          <span className="hero-scroll block h-2 w-1.5 rounded-full bg-gold" />
        </span>
      </div>
    </section>
  );
}

export default Hero;
