import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getTeam } from "@/content/team";

export interface MeetTheTeamProps {
  locale: Locale;
  dict: Dictionary;
}

export function MeetTheTeam({ locale, dict }: MeetTheTeamProps) {
  const teamMembers = getTeam(locale);

  return (
    <Section tone="sand" spacing="lg" id="team">
      <ScrollReveal>
        <SectionHeading
          eyebrow={locale === "it" ? "Le persone" : "The people"}
          title={dict.sections.team}
          subtitle={dict.sections.teamSubtitle}
        />
      </ScrollReveal>

      <div className="mt-14 flex flex-col gap-16">
        {teamMembers.map((member, i) => {
          const reversed = i % 2 === 1;
          return (
            <ScrollReveal key={member.name} variant={reversed ? "right" : "left"}>
              <article className="grid items-center gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] md:gap-14">
                <div className={cn("relative", reversed && "md:order-2")}>
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-sm shadow-[0_20px_56px_-16px_rgba(22,21,19,0.3)] ring-1 ring-olive/8">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(min-width: 768px) 35vw, 90vw"
                      className="object-cover transition-transform duration-[1s] ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-olive/25 via-transparent to-transparent"
                    />
                  </div>
                  <div
                    aria-hidden
                    className={cn(
                      "absolute -z-10 h-full w-full rounded-sm border border-gold/25",
                      reversed ? "-bottom-4 -left-4" : "-bottom-4 -right-4",
                    )}
                  />
                </div>

                <div className={cn(reversed && "md:order-1")}>
                  <h3 className="font-display text-3xl tracking-tight text-olive">
                    {member.name}
                  </h3>
                  <p className="mt-2 font-sans text-sm font-medium uppercase tracking-[0.18em] text-gold">
                    {member.role}
                  </p>
                  <p className="mt-5 font-sans text-[0.95rem] leading-relaxed text-olive/65">
                    {member.bio}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {member.credentials.map((c) => (
                      <li key={c}>
                        <Badge tone="olive">{c}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </Section>
  );
}

export default MeetTheTeam;
