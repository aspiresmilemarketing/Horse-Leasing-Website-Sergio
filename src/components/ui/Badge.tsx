import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "sand" | "gold" | "olive";

export interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const tones: Record<Tone, string> = {
  sand: "bg-sand text-olive",
  gold: "bg-gold text-olive",
  olive: "bg-olive text-cream",
};

/**
 * Small pill label used for availability status, FISE certification, etc.
 */
export function Badge({ children, tone = "sand", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1",
        "font-sans text-[0.65rem] font-semibold uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
