export type SiteConfig = {
  name: string;
  tagline: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  phone: string;
  instagram: string;
  address: string;
  fise: boolean;
};

export const site: SiteConfig = {
  name: "Trinàcria",
  tagline: "Horse Leasing in Sicily",
  whatsapp: "+393331234567",
  whatsappMessage:
    "Hi Trinàcria, I'd like to learn about leasing a horse.",
  email: "ciao@trinacria.example",
  phone: "+39 333 123 4567",
  instagram: "https://instagram.com/trinacria",
  address: "Contrada Sant'Angelo, Nebrodi, Sicily",
  fise: true,
};
