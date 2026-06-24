import type { Locale } from "@/lib/i18n";

export type TeamMember = {
  name: string;
  role: string;
  credentials: string[];
  bio: string;
  photo: string;
};

const en: TeamMember[] = [
  {
    name: "Sergio Salvagio",
    role: "Founder & Head Instructor",
    credentials: [
      "FISE-certified riding instructor (Level 3)",
      "Competed to 1.40m showjumping nationally",
      "Sanfratellano breed specialist and Nebrodi conservation advocate",
      "Former assistant trainer at Centro Ippico Ambelia",
    ],
    bio: "Born in the hills above Cefalù, Sergio grew up riding Sanfratellano ponies bareback through the Nebrodi forests before training formally in Rome and competing across Italy. After a decade on the national showjumping circuit he returned to Sicily with a mission: to make quality horses accessible without the burden of ownership, and to bring international attention to the Sanfratellano breed. He oversees every horse match personally and still teaches six days a week.",
    photo: "/images/Sergio_Image.jpg",
  },
];

const itContent: TeamMember[] = [
  {
    name: "Sergio Salvagio",
    role: "Fondatore e Istruttore Capo",
    credentials: [
      "Istruttore di equitazione certificato FISE (Livello 3)",
      "Ha gareggiato fino a 1.40m nel salto ostacoli a livello nazionale",
      "Specialista della razza Sanfratellano e sostenitore della conservazione dei Nebrodi",
      "Ex assistente allenatore presso il Centro Ippico Ambelia",
    ],
    bio: "Nato sulle colline sopra Cefalù, Sergio è cresciuto cavalcando puledri Sanfratellano a pelo attraverso i boschi dei Nebrodi prima di formarsi formalmente a Roma e gareggiare in tutta Italia. Dopo un decennio nel circuito nazionale di salto ostacoli, è tornato in Sicilia con una missione: rendere i cavalli di qualità accessibili senza l'onere della proprietà e portare l'attenzione internazionale sulla razza Sanfratellano. Supervisiona personalmente ogni abbinamento cavallo-cavaliere e insegna ancora sei giorni a settimana.",
    photo: "/images/Sergio_Image.jpg",
  },
];

const data = { en, it: itContent };

export function getTeam(locale: Locale): TeamMember[] {
  return data[locale];
}

export { en as team };
