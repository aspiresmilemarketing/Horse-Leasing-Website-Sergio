import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * Full-bleed cinematic opener. A dark equestrian photograph carries the deep
 * olive gradient that keeps the (initially transparent) Nav legible and frames
 * a Fraunces headline, a supporting line and two CTAs. Content is pushed below
 * the 4.5rem fixed Nav and the whole load animates in with a staggered reveal.
 */
export function Hero({ locale, dict }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-olive">
      {/* Background photograph */}
      <Image
        src="https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=2400&q=80"
        alt="A horse and rider at golden hour in the Sicilian countryside"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Legibility overlays — vertical + corner gradients tuned for the Nav */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-olive via-olive/55 to-olive/70"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/65 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:4px_4px]"
      />

      <Container className="relative z-10 pb-20 pt-32 sm:pb-28">
        <div className="max-w-3xl">
          <p className="hero-reveal flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.32em] text-gold [animation-delay:120ms]">
            <span aria-hidden className="h-px w-8 bg-gold/70" />
            {dict.hero.eyebrow}
          </p>

          <h1 className="hero-reveal mt-6 font-display text-[2.6rem] font-medium leading-[1.04] tracking-tight text-cream [animation-delay:220ms] sm:text-6xl lg:text-[4.25rem]">
            {dict.hero.headline}
          </h1>

          <p className="hero-reveal mt-6 max-w-xl font-sans text-lg leading-relaxed text-cream/85 [animation-delay:340ms] sm:text-xl">
            {dict.hero.sub}
          </p>

          <div className="hero-reveal mt-10 flex flex-col gap-4 [animation-delay:460ms] sm:flex-row sm:items-center">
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
              className="border-cream/70 text-cream hover:bg-cream/10"
            >
              {dict.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-6 z-10 flex justify-center"
      >
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-cream/40 p-1">
          <span className="hero-scroll block h-2 w-1 rounded-full bg-gold" />
        </span>
      </div>
    </section>
  );
}

export default Hero;
