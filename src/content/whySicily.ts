export type Reason = {
  title: string;
  body: string;
  icon: "sun" | "horse" | "care" | "plane";
};

export const whySicily: Reason[] = [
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
