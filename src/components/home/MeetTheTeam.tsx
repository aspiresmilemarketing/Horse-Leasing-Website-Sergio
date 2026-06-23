import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { team } from "@/content/team";

export interface MeetTheTeamProps {
  dict: Dictionary;
}

/**
 * The people behind the yard as editorial portraits — alternating the photo
 * side per member so it reads like a magazine spread rather than a card grid.
 * Credentials surface as small sand badges under the role.
 */
export function MeetTheTeam({ dict }: MeetTheTeamProps) {
  return (
    <Section tone="sand" spacing="lg" id="team">
      <SectionHeading
        eyebrow="The people"
        title={dict.sections.team}
        subtitle="Small, hands-on and obsessive about welfare. You'll know everyone by name within a week."
      />

      <div className="mt-14 flex flex-col gap-14">
        {team.map((member, i) => {
          const reversed = i % 2 === 1;
          return (
            <article
              key={member.name}
              className="grid items-center gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] md:gap-12"
            >
              <div className={cn("relative", reversed && "md:order-2")}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] ring-1 ring-olive/10">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(min-width: 768px) 35vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden
                  className={cn(
                    "absolute -z-10 h-full w-full rounded-[3px] border border-gold/40",
                    reversed ? "-bottom-4 -left-4" : "-bottom-4 -right-4",
                  )}
                />
              </div>

              <div className={cn(reversed && "md:order-1")}>
                <h3 className="font-display text-2xl tracking-tight text-olive">
                  {member.name}
                </h3>
                <p className="mt-1 font-sans text-sm font-medium uppercase tracking-[0.16em] text-gold">
                  {member.role}
                </p>
                <p className="mt-4 font-sans text-[0.95rem] leading-relaxed text-olive/70">
                  {member.bio}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {member.credentials.map((c) => (
                    <li key={c}>
                      <Badge tone="olive">{c}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

export default MeetTheTeam;
