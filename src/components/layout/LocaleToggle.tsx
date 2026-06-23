"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

interface LocaleToggleProps {
  /** Currently active locale, used to highlight the matching segment. */
  current: Locale;
  className?: string;
}

/**
 * Compact IT / EN switcher. Swaps only the first path segment so the rest of
 * the route (e.g. `/horses`, query-free) is preserved across the language
 * change. Each locale is a real `<Link>` for prefetch + SSR-friendliness; the
 * active one is highlighted and marked `aria-current`.
 */
export function LocaleToggle({ current, className }: LocaleToggleProps) {
  const pathname = usePathname() || `/${current}`;

  // Replace the leading locale segment, keeping everything after it.
  const segments = pathname.split("/");
  // segments[0] === "" (leading slash), segments[1] === current locale.

  const hrefFor = (locale: Locale) => {
    const next = [...segments];
    if (next.length > 1) {
      next[1] = locale;
    } else {
      next.push(locale);
    }
    const joined = next.join("/");
    return joined === "" ? `/${locale}` : joined;
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em]",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {locales.map((locale, i) => {
        const active = locale === current;
        return (
          <span key={locale} className="inline-flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="px-1 text-current opacity-40">
                /
              </span>
            )}
            <Link
              href={hrefFor(locale)}
              aria-current={active ? "true" : undefined}
              aria-label={locale === "en" ? "English" : "Italiano"}
              className={cn(
                "rounded-[2px] px-1 py-0.5 transition-colors duration-200",
                active
                  ? "text-gold"
                  : "text-current opacity-55 hover:opacity-100",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
              )}
            >
              {locale.toUpperCase()}
            </Link>
          </span>
        );
      })}
    </div>
  );
}

export default LocaleToggle;
