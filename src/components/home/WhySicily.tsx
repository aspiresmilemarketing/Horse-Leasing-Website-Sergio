import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { whySicily } from "@/content/whySicily";

export interface WhySicilyProps {
  dict: Dictionary;
}

/**
 * Editorial two-up: a tall framed landscape pinned to one side, the four
 * reasons stacked as a numbered list with a line-icon, Fraunces sub-title and
 * body copy on the other. Asymmetric rather than a grid of identical cards.
 */
export function WhySicily({ dict }: WhySicilyProps) {
  return (
    <Section tone="cream" spacing="lg" id="why-sicily">
      <SectionHeading
        eyebrow="Sicily"
        title={dict.sections.whySicily}
        subtitle="A climate, a heritage breed and an all-in-care model you won't find together anywhere else in Europe."
      />

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        {/* Framed landscape — sticky on large screens */}
        <div className="relative lg:sticky lg:top-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] ring-1 ring-olive/10">
            <Image
              src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80"
              alt="Horses grazing in the Sicilian hills"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-olive/40 to-transparent"
            />
          </div>
          {/* Decorative offset frame */}
          <div
            aria-hidden
            className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[3px] border border-gold/40"
          />
        </div>

        {/* Reasons list */}
        <ol className="flex flex-col">
          {whySicily.map((reason, i) => (
            <li
              key={reason.icon}
              className={cn(
                "flex gap-6 py-8",
                i !== whySicily.length - 1 && "border-b border-olive/12",
              )}
            >
              <div className="flex flex-col items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-gold">
                  <Icon name={reason.icon} size={22} />
                </span>
                <span className="font-display text-sm text-olive/30">
                  0{i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl leading-snug tracking-tight text-olive">
                  {reason.title}
                </h3>
                <p className="mt-2 font-sans text-[0.95rem] leading-relaxed text-olive/70">
                  {reason.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default WhySicily;
