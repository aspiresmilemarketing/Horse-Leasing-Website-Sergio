import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    as?: "button";
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    as?: "a";
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base = cn(
  "group inline-flex items-center justify-center gap-2 select-none",
  "font-sans uppercase tracking-[0.14em] font-medium leading-none text-center",
  "rounded-[2px] transition-[transform,background-color,border-color,color,box-shadow]",
  "duration-200 ease-out cursor-pointer",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
  "active:translate-y-px",
  "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
);

const sizes: Record<Size, string> = {
  sm: "text-[0.68rem] px-4 py-2",
  md: "text-[0.74rem] px-6 py-3",
  lg: "text-[0.8rem] px-8 py-4",
};

const variants: Record<Variant, string> = {
  primary: cn(
    "bg-gold text-olive shadow-[0_1px_0_rgba(0,0,0,0.08)]",
    "hover:bg-[#bd9442] hover:-translate-y-0.5 hover:shadow-[0_8px_22px_-10px_rgba(201,162,75,0.7)]",
  ),
  outline: cn(
    "bg-transparent text-current border border-gold",
    "hover:bg-gold/10 hover:-translate-y-0.5",
  ),
  ghost: cn(
    "bg-transparent text-olive/80 border border-transparent",
    "hover:bg-olive/5 hover:text-olive",
  ),
};

function isInternal(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

/**
 * Polymorphic action element. Renders a `<button>` by default, or a link when
 * `as="a"` / an `href` is supplied — a Next.js `<Link>` for internal routes and
 * a plain `<a>` for external ones. Three on-brand variants, three sizes, fully
 * tactile (lift on hover, press on click) with a gold focus ring.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, sizes[size], variants[variant], className);

  if (props.as === "a" || props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsLink;
    // Strip the shared/styling props so they don't leak onto the DOM element.
    const anchorRest = stripCommon(rest);

    if (isInternal(href)) {
      return (
        <Link href={href} className={classes} {...anchorRest}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={classes}
        rel="noopener noreferrer"
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const { ...rest } = props as ButtonAsButton;
  const buttonRest = stripCommon(rest);
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}

function stripCommon<T extends Record<string, unknown>>(props: T) {
  const { variant, size, className, children, as, ...rest } = props as T &
    CommonProps & { as?: string };
  void variant;
  void size;
  void className;
  void children;
  void as;
  return rest;
}

export default Button;
