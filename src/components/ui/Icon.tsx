import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

/** Keys for the whySicily reasons and the lease-tier marks. */
export type IconName =
  | "sun"
  | "horse"
  | "care"
  | "plane"
  | "half"
  | "full"
  | "trophy"
  | "check";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  name: IconName;
  size?: number;
  className?: string;
}

/**
 * Tasteful inline line icons drawn on a 24×24 grid with `currentColor` strokes.
 * Covers the `whySicily` reason keys (sun/horse/care/plane), the lease-tier
 * marks (half/full/trophy) and a shared `check` glyph for inclusion lists.
 * Deliberately hand-tuned line work — no emoji, no icon-font dependency.
 */
export function Icon({ name, size = 24, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

const paths: Record<IconName, React.ReactNode> = {
  // Sun over a horizon — year-round riding climate.
  sun: (
    <>
      <circle cx="12" cy="11" r="3.4" />
      <path d="M12 3.5v1.8M12 16.7v1.4M4.9 11H3.2M20.8 11h-1.7M6.6 5.6 5.4 4.4M18.6 4.4l-1.2 1.2M6.6 16.4l-1.2 1.2M18.6 17.6l-1.2-1.2" />
      <path d="M3 21h18" />
    </>
  ),
  // Stylised horse head — the native breed.
  horse: (
    <>
      <path d="M6 21c-.5-3 .2-5.6 2-7.6 1.3-1.4 1.6-2.4 1.2-3.9-.3-1.2 0-2.3.9-3.2L13 4.2c.5-.5 1.3-.3 1.5.4l.6 2c.2.6.7 1 1.3 1.2l1.7.5c1.6.5 2.6 2 2.6 3.7 0 1.2-.5 2.3-1.4 3.1L17 17v4" />
      <path d="M9.2 6.3 7.6 5.1" />
      <circle cx="14.4" cy="9" r="0.5" fill="currentColor" stroke="none" />
    </>
  ),
  // Heart in hands — all-inclusive care.
  care: (
    <>
      <path d="M12 20.5s-5.8-3.6-7.8-7.2C2.9 10.9 3.8 8 6.3 7.4c1.7-.4 3.3.4 4.2 1.8.2.3.4.6.5.9.1-.3.3-.6.5-.9.9-1.4 2.5-2.2 4.2-1.8 2.5.6 3.4 3.5 2.1 5.9-2 3.6-5.8 7.2-5.8 7.2Z" />
    </>
  ),
  // Plane — holiday-to-lease.
  plane: (
    <>
      <path d="M10.5 13.5 3.5 11.2c-.5-.2-.6-.9-.1-1.2l1.4-.9c.3-.2.7-.2 1 0l3 1.6 4.2-2.5-3-3.4c-.4-.5-.1-1.2.5-1.3l1.6-.2c.4 0 .7.1 1 .4l4.8 4.6 2.8-1.6c.9-.5 2 .5 1.5 1.4-.2.4-.6.7-1 .9L9.7 16.2l-1 4.2c-.1.5-.8.6-1.1.2l-1.5-2.4-2.7-1.1c-.5-.2-.4-.9.1-1l3.8-.9" />
    </>
  ),
  // Half lease — half-filled ring.
  half: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" opacity="0.9" />
    </>
  ),
  // Full lease — filled ring with check.
  full: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 12.2 11 14.7l4.5-5" />
    </>
  ),
  // Sport — trophy.
  trophy: (
    <>
      <path d="M7 4h10v3.5a5 5 0 0 1-10 0V4Z" />
      <path d="M7 5H4.5a2.5 2.5 0 0 0 2.7 2.9M17 5h2.5a2.5 2.5 0 0 1-2.7 2.9" />
      <path d="M12 12.5V16M9 20h6M10 16h4l.4 4H9.6Z" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.3L19 6.5" strokeWidth={1.75} />,
};

export default Icon;
