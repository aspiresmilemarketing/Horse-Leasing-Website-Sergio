import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Triskelion } from "@/components/brand/Triskelion";
import { Badge } from "@/components/ui/Badge";
import { LocaleToggle } from "./LocaleToggle";
import { navLinks } from "./navLinks";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * Site-wide footer: brand statement, quick links and contact channels over a
 * deep olive field, capped by a hairline-divided bottom bar with copyright,
 * language toggle and the studio credit. Server-rendered — no interactivity
 * beyond the embedded (client) locale toggle.
 */
export function Footer({ locale, dict }: FooterProps) {
  const links = navLinks(locale, dict);
  const wa = whatsappUrl();
  const year = new Date().getFullYear();

  const contactLinkClass =
    "inline-flex items-center text-cream/75 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:text-gold";

  return (
    <footer className="relative bg-olive text-cream">
      {/* Hairline gold rule along the top edge. */}
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:px-8 md:grid-cols-12 md:gap-8">
        {/* Brand */}
        <div className="md:col-span-5">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-olive"
          >
            <Triskelion size={32} className="text-gold" />
            <span className="font-display text-lg font-semibold uppercase tracking-[0.32em] leading-none">
              Trin&agrave;cria
            </span>
          </Link>
          <p className="mt-5 max-w-sm font-display text-xl leading-snug text-cream/85">
            {dict.footer.tagline}
          </p>
          {site.fise && (
            <div className="mt-6">
              <Badge tone="gold">{dict.trustBar.fise}</Badge>
            </div>
          )}
          <p className="mt-6 text-sm text-cream/55">{site.address}</p>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold/90">
            {dict.nav.horses} &amp; {dict.nav.leasing}
          </h2>
          <ul className="mt-5 flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-[0.95rem] text-cream/75 transition-colors duration-200 hover:text-gold focus-visible:outline-none focus-visible:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="md:col-span-4">
          <h2 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold/90">
            {dict.nav.contact}
          </h2>
          <ul className="mt-5 flex flex-col gap-3 text-[0.95rem]">
            <li>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLinkClass}
              >
                {dict.common.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={contactLinkClass}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className={contactLinkClass}>
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.instagram} rel="noopener noreferrer" className={contactLinkClass}>
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-[0.78rem] text-cream/55 sm:flex-row sm:px-8">
          <p>
            &copy; {year} Trin&agrave;cria &mdash; {dict.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <LocaleToggle current={locale} className="text-cream" />
            <span className="font-sans uppercase tracking-[0.16em]">
              {dict.footer.designed}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
