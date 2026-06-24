import type { Locale } from "@/lib/i18n";

export type LeaseTier = {
  id: "half" | "full" | "sport";
  name: string;
  priceFrom: number;
  blurb: string;
  includes: string[];
  durationsMonths: number[];
  icon: "half" | "full" | "trophy";
};

const en: LeaseTier[] = [
  {
    id: "half",
    name: "Half Lease",
    priceFrom: 280,
    blurb:
      "Share the joy of a horse with 3 riding days per week — perfect for getting started without full commitment.",
    includes: [
      "3 scheduled riding days per week",
      "Full arena and round-pen access",
      "One weekly group lesson with a FISE instructor",
      "Shared daily care (feed, turnout, basic grooming)",
      "Use of communal tack if needed",
      "WhatsApp support from the yard team",
    ],
    durationsMonths: [3, 6, 12],
    icon: "half",
  },
  {
    id: "full",
    name: "Full Lease",
    priceFrom: 520,
    blurb:
      "Your horse, your schedule — exclusive daily access with complete professional care included.",
    includes: [
      "Exclusive 7-day-per-week access",
      "Full livery care (feed, turnout, stabling, daily grooming)",
      "Scheduled veterinary wellness checks (twice yearly)",
      "Farrier visits every 6–8 weeks",
      "One weekly private training session",
      "Arena, trail, and cross-country course access",
      "Personalised feeding and exercise plan",
    ],
    durationsMonths: [3, 6, 12],
    icon: "full",
  },
  {
    id: "sport",
    name: "Sport / Competition",
    priceFrom: 780,
    blurb:
      "Everything you need to compete — a tuned athlete, expert coaching, and show-day logistics handled for you.",
    includes: [
      "Competition-ready horse matched to your level and discipline",
      "Two weekly coaching sessions (flatwork + jumping or dressage)",
      "Full livery care with sport-horse nutrition programme",
      "Show-entry administration and transport coordination",
      "Veterinary and farrier care on a sport-horse schedule",
      "Video analysis of training and competition rounds",
      "Access to all facilities including cross-country course",
    ],
    durationsMonths: [3, 6, 12],
    icon: "trophy",
  },
];

const itContent: LeaseTier[] = [
  {
    id: "half",
    name: "Mezzo Leasing",
    priceFrom: 280,
    blurb:
      "Condividi la gioia di un cavallo con 3 giorni di equitazione a settimana — perfetto per iniziare senza un impegno totale.",
    includes: [
      "3 giorni di equitazione programmati a settimana",
      "Accesso completo a campo e tondino",
      "Una lezione di gruppo settimanale con istruttore FISE",
      "Cura quotidiana condivisa (alimentazione, pascolo, toelettatura base)",
      "Uso dell'attrezzatura comune se necessario",
      "Supporto WhatsApp dal team del centro",
    ],
    durationsMonths: [3, 6, 12],
    icon: "half",
  },
  {
    id: "full",
    name: "Leasing Completo",
    priceFrom: 520,
    blurb:
      "Il tuo cavallo, il tuo programma — accesso esclusivo giornaliero con cura professionale completa inclusa.",
    includes: [
      "Accesso esclusivo 7 giorni su 7",
      "Pensione completa (alimentazione, pascolo, box, toelettatura giornaliera)",
      "Controlli veterinari programmati (due volte l'anno)",
      "Visite del maniscalco ogni 6–8 settimane",
      "Una sessione di allenamento privata settimanale",
      "Accesso a campo, sentieri e percorso cross-country",
      "Piano personalizzato di alimentazione e esercizio",
    ],
    durationsMonths: [3, 6, 12],
    icon: "full",
  },
  {
    id: "sport",
    name: "Sport / Competizione",
    priceFrom: 780,
    blurb:
      "Tutto ciò che serve per competere — un atleta preparato, coaching esperto e logistica gare gestita per te.",
    includes: [
      "Cavallo pronto per la competizione abbinato al tuo livello e disciplina",
      "Due sessioni di coaching settimanali (piano + salto o dressage)",
      "Pensione completa con programma nutrizionale per cavalli sportivi",
      "Amministrazione iscrizioni gare e coordinamento trasporto",
      "Cura veterinaria e maniscalco con programma sportivo",
      "Analisi video di allenamenti e gare",
      "Accesso a tutte le strutture incluso percorso cross-country",
    ],
    durationsMonths: [3, 6, 12],
    icon: "trophy",
  },
];

const data = { en, it: itContent };

export function getLeaseTiers(locale: Locale): LeaseTier[] {
  return data[locale];
}

export { en as leaseTiers };
