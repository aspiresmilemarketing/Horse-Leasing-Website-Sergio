import type { Locale } from "@/lib/i18n";

export type Step = {
  n: number;
  title: string;
  body: string;
};

const en: Step[] = [
  {
    n: 1,
    title: "Enquire",
    body: "Fill in our short form or send us a WhatsApp message telling us about your riding experience, goals, and preferred dates.",
  },
  {
    n: 2,
    title: "Send Us a Riding Video",
    body: "Share a short clip of you riding so we can assess your current level and start thinking about the right horse for you.",
  },
  {
    n: 3,
    title: "We Match You to a Horse",
    body: "Based on your video, experience, and ambitions, we'll suggest one or two horses and explain why they're a good fit.",
  },
  {
    n: 4,
    title: "Trial Period",
    body: "Visit the yard for a trial ride — or a few — so you and the horse can get to know each other before any commitment.",
  },
  {
    n: 5,
    title: "Lease Agreement",
    body: "Once you're happy, we'll draw up a clear lease contract covering duration, inclusions, and terms — no surprises.",
  },
  {
    n: 6,
    title: "Start Riding",
    body: "Collect your schedule, meet the team, and begin your partnership — whether that's your first ever canter or your next 1.30m class.",
  },
];

const itContent: Step[] = [
  {
    n: 1,
    title: "Richiedi informazioni",
    body: "Compila il nostro breve modulo o inviaci un messaggio WhatsApp raccontandoci della tua esperienza equestre, obiettivi e date preferite.",
  },
  {
    n: 2,
    title: "Inviaci un video",
    body: "Condividi un breve video di te a cavallo così possiamo valutare il tuo livello attuale e iniziare a pensare al cavallo giusto per te.",
  },
  {
    n: 3,
    title: "Ti abbiniamo a un cavallo",
    body: "In base al tuo video, esperienza e ambizioni, ti suggeriremo uno o due cavalli e ti spiegheremo perché sono adatti a te.",
  },
  {
    n: 4,
    title: "Periodo di prova",
    body: "Visita il centro per una cavalcata di prova — o più di una — così tu e il cavallo potete conoscervi prima di qualsiasi impegno.",
  },
  {
    n: 5,
    title: "Contratto di leasing",
    body: "Una volta soddisfatto, redigeremo un contratto di leasing chiaro che copre durata, inclusioni e termini — nessuna sorpresa.",
  },
  {
    n: 6,
    title: "Inizia a cavalcare",
    body: "Ritira il tuo programma, conosci il team e inizia la tua partnership — che sia il tuo primo galoppo o la tua prossima gara a 1.30m.",
  },
];

const data = { en, it: itContent };

export function getSteps(locale: Locale): Step[] {
  return data[locale];
}

export { en as steps };
