import { site } from "@/content/site";

/**
 * Build the canonical wa.me deep-link from the site config.
 *
 * The phone number is reduced to digits only (the `+` and any spacing are
 * stripped — wa.me wants the country code immediately followed by the number),
 * and the prefilled message is URL-encoded. Centralising this here keeps the
 * Nav, Footer and floating button in sync.
 */
export function whatsappUrl(): string {
  const digits = site.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(site.whatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
