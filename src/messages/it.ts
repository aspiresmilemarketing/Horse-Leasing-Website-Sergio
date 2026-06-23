import { en } from "@/messages/en";
import type { Messages } from "@/lib/i18n";

// Italian dictionary. Starts as a structural spread of `en` so every key
// exists (English fallback), with the most visible strings translated.
// Remaining strings will be translated in a later pass.
export const it: Messages = {
  ...en,
  nav: {
    horses: "Cavalli",
    leasing: "Leasing",
    faq: "Domande",
    contact: "Contatti",
    enquire: "Richiedi",
  },
  hero: {
    eyebrow: "Il primo leasing di cavalli in Sicilia",
    headline: "Cavalca sotto il sole della Sicilia, tutto l'anno.",
    sub: "Prendi in leasing un cavallo in Sicilia — dalle passeggiate ai compagni da competizione, tutte le cure incluse.",
    ctaPrimary: "Trova il tuo cavallo",
    ctaSecondary: "Inviaci un video su WhatsApp",
  },
  sections: {
    whySicily: "Perché fare leasing in Sicilia",
    leaseTypes: "Scegli il tuo leasing",
    featuredHorses: "I nostri cavalli",
    allHorses: "Tutti i nostri cavalli",
    howItWorks: "Come funziona il leasing",
    whatsIncluded: "Cosa è incluso",
    team: "Il nostro team",
    reviews: "Cosa dicono i nostri cavalieri",
    faq: "Domande e risposte",
    enquire: "Inizia la tua richiesta",
  },
};
