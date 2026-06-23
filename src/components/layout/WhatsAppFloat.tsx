import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppGlyph } from "./WhatsAppGlyph";

/**
 * Persistent floating WhatsApp action, pinned bottom-right above all page
 * content. Gold disc, soft halo, subtle hover lift + scale. Sits with a safe
 * bottom offset so it clears mobile system bars and doesn't crowd the footer.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-olive shadow-[0_10px_30px_-8px_rgba(201,162,75,0.7)] ring-1 ring-olive/10 transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive sm:bottom-7 sm:right-7"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-gold/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-safe:animate-ping"
      />
      <WhatsAppGlyph size={28} className="relative" />
    </a>
  );
}

export default WhatsAppFloat;
