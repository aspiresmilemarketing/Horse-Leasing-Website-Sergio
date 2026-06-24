import type { Locale } from "@/lib/i18n";

export type Faq = {
  q: string;
  a: string;
};

const en: Faq[] = [
  {
    q: "What happens if the horse is injured during my lease?",
    a: "Veterinary care is included in every lease tier, so you won't face unexpected bills for routine injuries or illness. If a horse needs extended rest, we'll offer you an alternative horse of comparable level for the remainder of your lease period. Serious injuries are covered by our own equine insurance — you are never financially liable for veterinary emergencies.",
  },
  {
    q: "Can I train with my own instructor instead of yours?",
    a: "Absolutely. External FISE-certified instructors are welcome to teach at our facilities at no extra cost. If your instructor is not FISE-affiliated, we ask that they provide proof of professional insurance before their first session. We're happy to coordinate scheduling so your private lessons don't conflict with yard routines.",
  },
  {
    q: "Do lease payments count toward purchasing a horse?",
    a: "For horses that are listed for sale, we can apply up to three months of lease fees as a credit toward the purchase price — this is agreed in writing before the lease starts. Not every horse in the programme is available for purchase, so please ask during your initial consultation if buying is a future goal.",
  },
  {
    q: "I'm a beginner — is leasing right for me, or should I just take lessons?",
    a: "Leasing is one of the best ways to accelerate your learning because you build a real partnership with one horse instead of rotating through lesson horses each week. Our Half Lease tier is designed exactly for this: three days a week with a steady, forgiving horse plus a weekly group lesson. We'll match you with a horse suited to your current level, not the level you hope to reach.",
  },
  {
    q: "What's included in the lease fee, and what do I pay for separately?",
    a: "Every lease includes stabling, feed, turnout, arena access, and the training sessions listed for your tier. Veterinary wellness checks and farrier visits are included in Full and Sport leases, and shared across leasers in the Half Lease. Items billed separately include: competition entry fees, transport to off-site shows, personal tack purchases, and any optional extras like saddle-fitting consultations or sport-horse supplements beyond the standard programme.",
  },
  {
    q: "What are the lease durations and cancellation terms?",
    a: "We offer 3-month, 6-month, and 12-month leases. A 12-month lease locks in the lowest monthly rate. Cancellation requires 30 days' written notice; if you cancel before the minimum term ends, the final month's fee is retained as a cancellation charge. We don't do month-to-month leases because horse welfare requires continuity — but we're happy to discuss a trial period before you commit.",
  },
  {
    q: "Do I need my own tack and equipment?",
    a: "Not necessarily. Each horse comes with a fitted saddle and bridle that you're welcome to use at no extra charge. If you prefer your own saddle, we'll arrange a professional saddle-fitting check to make sure it suits the horse. You'll need your own helmet (CE-certified), boots, and body protector for jumping — we can recommend local suppliers if you're travelling from abroad.",
  },
];

const itContent: Faq[] = [
  {
    q: "Cosa succede se il cavallo si infortuna durante il mio leasing?",
    a: "Le cure veterinarie sono incluse in ogni livello di leasing, quindi non dovrai affrontare spese impreviste per infortuni di routine o malattie. Se un cavallo necessita di riposo prolungato, ti offriremo un cavallo alternativo di livello comparabile per il resto del tuo periodo di leasing. Gli infortuni gravi sono coperti dalla nostra assicurazione equina — non sarai mai responsabile finanziariamente per emergenze veterinarie.",
  },
  {
    q: "Posso allenarmi con il mio istruttore invece del vostro?",
    a: "Assolutamente. Gli istruttori esterni certificati FISE sono i benvenuti nelle nostre strutture senza costi aggiuntivi. Se il tuo istruttore non è affiliato FISE, chiediamo che fornisca una prova di assicurazione professionale prima della prima sessione. Siamo felici di coordinare gli orari affinché le tue lezioni private non confliggano con le routine del centro.",
  },
  {
    q: "I pagamenti del leasing contano per l'acquisto di un cavallo?",
    a: "Per i cavalli in vendita, possiamo applicare fino a tre mesi di canoni di leasing come credito verso il prezzo di acquisto — questo viene concordato per iscritto prima dell'inizio del leasing. Non tutti i cavalli del programma sono disponibili per l'acquisto, quindi chiedi durante la tua consulenza iniziale se l'acquisto è un obiettivo futuro.",
  },
  {
    q: "Sono un principiante — il leasing è giusto per me, o dovrei solo prendere lezioni?",
    a: "Il leasing è uno dei modi migliori per accelerare il tuo apprendimento perché costruisci una vera partnership con un cavallo invece di ruotare tra cavalli da lezione ogni settimana. Il nostro Mezzo Leasing è progettato esattamente per questo: tre giorni a settimana con un cavallo stabile e paziente più una lezione di gruppo settimanale. Ti abbineremo a un cavallo adatto al tuo livello attuale, non al livello che speri di raggiungere.",
  },
  {
    q: "Cosa è incluso nel canone di leasing e cosa pago separatamente?",
    a: "Ogni leasing include stabulazione, alimentazione, pascolo, accesso al campo e le sessioni di allenamento elencate per il tuo livello. I controlli veterinari e le visite del maniscalco sono inclusi nei leasing Completo e Sport, e condivisi tra i clienti nel Mezzo Leasing. Le voci fatturate separatamente includono: quote di iscrizione alle gare, trasporto per gare fuori sede, acquisti di attrezzatura personale e qualsiasi extra opzionale.",
  },
  {
    q: "Quali sono le durate del leasing e i termini di cancellazione?",
    a: "Offriamo leasing di 3 mesi, 6 mesi e 12 mesi. Un leasing di 12 mesi garantisce la tariffa mensile più bassa. La cancellazione richiede 30 giorni di preavviso scritto; se cancelli prima della fine del termine minimo, il canone dell'ultimo mese viene trattenuto come penale. Non facciamo leasing mese per mese perché il benessere del cavallo richiede continuità — ma siamo felici di discutere un periodo di prova prima che ti impegni.",
  },
  {
    q: "Ho bisogno della mia attrezzatura?",
    a: "Non necessariamente. Ogni cavallo viene fornito con sella e briglie adattate che sei il benvenuto a usare senza costi aggiuntivi. Se preferisci la tua sella, organizzeremo un controllo professionale per assicurarci che sia adatta al cavallo. Avrai bisogno del tuo casco (certificato CE), stivali e corpetto protettivo per il salto — possiamo consigliare fornitori locali se viaggi dall'estero.",
  },
];

const data = { en, it: itContent };

export function getFaqs(locale: Locale): Faq[] {
  return data[locale];
}

export { en as faqs };
