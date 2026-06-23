import type { Dictionary, Locale } from "@/lib/i18n";

export interface NavLink {
  href: string;
  label: string;
}

/**
 * The four primary destinations, resolved to locale-prefixed hrefs and
 * translated labels. Shared by the desktop nav, the mobile menu and the
 * footer so the link set never drifts out of sync.
 */
export function navLinks(locale: Locale, dict: Dictionary): NavLink[] {
  return [
    { href: `/${locale}/horses`, label: dict.nav.horses },
    { href: `/${locale}/leasing`, label: dict.nav.leasing },
    { href: `/${locale}/faq`, label: dict.nav.faq },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
}
