import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getWhySicily } from "@/content/whySicily";

export interface WhySicilyProps {
  locale: Locale;
  dict: Dictionary;
}

export function WhySicily({ locale, dict }: WhySicilyProps) {
  const reasons = getWhySicily(locale);

  return (
    <Section tone="cream" spacing="lg" id="why-sicily">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Sicily"
          title={dict.sections.whySicily}
          subtitle={dict.sections.whySicilySubtitle}
        />
      </ScrollReveal>

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <ScrollReveal variant="left">
          <div className="relative lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-[0_24px_64px_-20px_rgba(22,21,19,0.35)] ring-1 ring-olive/10">
              <Image
                src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80"
                alt="Horses grazing in the Sicilian hills"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-olive/35 via-transparent to-transparent"
              />
            </div>
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-sm border border-gold/30"
            />
          </div>
        </ScrollReveal>

        <ol className="flex flex-col">
          {reasons.map((reason, i) => (
            <ScrollReveal key={reason.icon} delay={i * 100}>
              <li
                className={cn(
                  "flex gap-6 py-8 transition-colors duration-300 hover:bg-olive/[0.02] rounded-sm -mx-4 px-4",
                  i !== reasons.length - 1 && "border-b border-olive/10",
                )}
              >
                <div className="flex flex-col items-center gap-3">
                  <span className="flex h-13 w-13 items-center justify-center rounded-full bg-olive text-gold shadow-[0_4px_16px_-4px_rgba(31,42,35,0.4)] transition-transform duration-300 hover:scale-105">
                    <Icon name={reason.icon} size={22} />
                  </span>
                  <span className="font-display text-sm text-olive/25">
                    0{i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl leading-snug tracking-tight text-olive">
                    {reason.title}
                  </h3>
                  <p className="mt-2 font-sans text-[0.95rem] leading-relaxed text-olive/65">
                    {reason.body}
                  </p>
                </div>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default WhySicily;
