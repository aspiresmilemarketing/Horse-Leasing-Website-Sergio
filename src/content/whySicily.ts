import type { Locale } from "@/lib/i18n";

export type Reason = {
  title: string;
  body: string;
  icon: "sun" | "horse" | "care" | "plane";
};

const en: Reason[] = [
  {
    title: "Year-Round Riding Climate",
    body: "Sicily enjoys 10–11 months of rideable weather, with mild winters rarely dropping below 10 °C in the hills. While riders in northern Europe lose months to frozen arenas and mud, you'll be schooling outdoors in January. Summer mornings start cool at altitude in the Nebrodi, so even July and August offer comfortable early sessions.",
    icon: "sun",
  },
  {
    title: "The Native Sanfratellano Breed",
    body: "The Sanfratellano is Sicily's own semi-wild horse, bred for centuries in the rugged Nebrodi mountains. Hardy, sure-footed, and calm under pressure, these horses are extraordinary trail partners and gentle schoolmasters. By leasing a Sanfratellano you also support conservation of a breed with fewer than 3,000 registered animals.",
    icon: "horse",
  },
  {
    title: "All-Inclusive Professional Care",
    body: "Every lease includes full livery: daily feeding and turnout, scheduled veterinary wellness checks, farrier visits on a 6–8 week cycle, and a personalised exercise plan. You ride — we handle everything else. No hidden costs, no emergency fund surprises, no 6 am stable duties unless you want them.",
    icon: "care",
  },
  {
    title: "Holiday to Lease — Try Before You Commit",
    body: "Fly into Catania or Palermo, spend a few days exploring Sicily, then visit our yard for a trial ride. If the chemistry is right, you can begin a lease on the spot or reserve your horse for a future start date. It's the only equestrian programme designed to turn a holiday into a riding partnership.",
    icon: "plane",
  },
];

const itContent: Reason[] = [
  {
    title: "Clima ideale per cavalcare tutto l'anno",
    body: "La Sicilia gode di 10–11 mesi di clima cavalcabile, con inverni miti che raramente scendono sotto i 10 °C sulle colline. Mentre i cavalieri del nord Europa perdono mesi per arene ghiacciate e fango, tu cavalcherai all'aperto a gennaio. Le mattine estive sono fresche in quota nei Nebrodi, quindi anche luglio e agosto offrono sessioni mattutine confortevoli.",
    icon: "sun",
  },
  {
    title: "La razza autoctona Sanfratellano",
    body: "Il Sanfratellano è il cavallo semi-selvatico della Sicilia, allevato per secoli nelle aspre montagne dei Nebrodi. Resistente, dal piede sicuro e calmo sotto pressione, questi cavalli sono straordinari compagni di sentiero e dolci schoolmaster. Prendendo in leasing un Sanfratellano sostieni anche la conservazione di una razza con meno di 3.000 animali registrati.",
    icon: "horse",
  },
  {
    title: "Cura professionale tutto incluso",
    body: "Ogni leasing include pensione completa: alimentazione quotidiana e pascolo, controlli veterinari programmati, visite del maniscalco ogni 6–8 settimane e un piano di esercizio personalizzato. Tu cavalchi — noi ci occupiamo di tutto il resto. Nessun costo nascosto, nessuna sorpresa, nessun turno alle 6 del mattino a meno che non lo desideri.",
    icon: "care",
  },
  {
    title: "Dalla vacanza al leasing — prova prima di impegnarti",
    body: "Vola a Catania o Palermo, trascorri qualche giorno esplorando la Sicilia, poi visita il nostro centro per una cavalcata di prova. Se la chimica è quella giusta, puoi iniziare un leasing sul posto o riservare il tuo cavallo per una data futura. È l'unico programma equestre pensato per trasformare una vacanza in una partnership equestre.",
    icon: "plane",
  },
];

const data = { en, it: itContent };

export function getWhySicily(locale: Locale): Reason[] {
  return data[locale];
}

export { en as whySicily };
