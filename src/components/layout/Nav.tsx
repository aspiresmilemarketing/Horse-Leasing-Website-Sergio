"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Triskelion } from "@/components/brand/Triskelion";
import { LocaleToggle } from "./LocaleToggle";
import { WhatsAppGlyph } from "./WhatsAppGlyph";
import { navLinks } from "./navLinks";

interface NavProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * Sticky site header. Sits transparent over the hero on first paint, then
 * settles into a solid olive bar with a hairline gold edge + soft shadow once
 * the user scrolls past the fold. Houses the wordmark, primary links (with a
 * gold underline on the active route), language toggle and the WhatsApp CTA.
 * Collapses to a full-screen olive overlay menu on small screens.
 */
export function Nav({ locale, dict }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const links = navLinks(locale, dict);
  const wa = whatsappUrl();
  const panelRef = useRef<HTMLDivElement>(null);

  // Toggle the solid background once the hero has scrolled away.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Close on any route change (link click, back/forward, programmatic nav).
  // Also guarantees the body scroll-lock is released after navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close the mobile menu on Escape and lock body scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Move focus into the panel for keyboard users.
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ease-out",
        solid
          ? "border-b border-gold/20 bg-olive/90 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
      >
        {/* Wordmark */}
        <Link
          href={`/${locale}`}
          onClick={close}
          className="group inline-flex items-center gap-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        >
          <Triskelion
            size={34}
            className="text-gold transition-transform duration-500 ease-out group-hover:rotate-[120deg]"
          />
          <span className="font-display text-[1.15rem] font-semibold uppercase tracking-[0.34em] leading-none">
            Trin&agrave;cria
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 font-sans text-[0.78rem] font-medium uppercase tracking-[0.16em] text-cream/85 transition-colors duration-200 hover:text-cream",
                    "after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100",
                    active && "text-cream after:scale-x-100",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right cluster (desktop) */}
        <div className="hidden items-center gap-5 md:flex">
          <LocaleToggle current={locale} className="text-cream" />
          <Button
            as="a"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="gap-2"
          >
            <WhatsAppGlyph size={16} />
            {dict.common.whatsapp}
          </Button>
        </div>

        {/* Hamburger (mobile) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-cream transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="relative block h-4 w-6">
            <span
              className={cn(
                "absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300",
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-current transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300",
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
              )}
            />
          </span>
        </button>
      </nav>

      {/* Mobile overlay menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        tabIndex={-1}
        hidden={!open}
        className={cn(
          "fixed inset-0 top-0 z-40 flex flex-col bg-olive px-6 pb-10 pt-24 md:hidden",
          "transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ul className="flex flex-col gap-1">
          {links.map((link, i) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
                  className={cn(
                    "block border-b border-cream/10 py-4 font-display text-2xl tracking-wide transition-all duration-500",
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                    active ? "text-gold" : "text-cream",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex flex-col gap-6 pt-10">
          <Button
            as="a"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            className="w-full gap-2"
          >
            <WhatsAppGlyph size={18} />
            {dict.common.whatsapp}
          </Button>
          <LocaleToggle current={locale} className="self-start text-cream" />
        </div>
      </div>
    </header>
  );
}

export default Nav;
