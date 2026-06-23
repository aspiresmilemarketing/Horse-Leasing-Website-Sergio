import type { SVGProps } from "react";

export interface TriskelionProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Rendered width & height in pixels. Defaults to 40. */
  size?: number;
  className?: string;
}

/**
 * The Trinàcria brand mark: a triskelion of three identical blades rotated
 * 0/120/240° about the centre, with a central dot. Geometry uses
 * `fill="currentColor"` so the mark inherits the surrounding text colour —
 * gold on dark, olive on light, etc.
 */
export function Triskelion({ size = 40, className, ...props }: TriskelionProps) {
  const blade = "M50 50 C40 28 52 12 66 8 C60 30 62 42 50 50 Z";
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="Trinàcria"
      className={className}
      {...props}
    >
      <g fill="currentColor">
        <path d={blade} />
        <g transform="rotate(120 50 50)">
          <path d={blade} />
        </g>
        <g transform="rotate(240 50 50)">
          <path d={blade} />
        </g>
        <circle cx="50" cy="50" r="6" />
      </g>
    </svg>
  );
}

export default Triskelion;
