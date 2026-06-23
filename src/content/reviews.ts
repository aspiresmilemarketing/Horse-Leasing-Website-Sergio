export type Review = {
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
};

export const reviews: Review[] = [
  {
    name: "Giulia Ferrara",
    location: "Catania, Sicily",
    rating: 5,
    text: "I'd been out of the saddle for eight years after university and was terrified of getting back on. Trinàcria matched me with Cannoli, and within a month I was cantering confidently on trail rides through the Nebrodi hills. The team genuinely cares — they texted me after every session for the first few weeks to check how I was feeling.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Hans-Peter Müller",
    location: "Munich, Germany",
    rating: 5,
    text: "We holiday in Sicily every spring, and I decided to try a three-month half lease instead of booking random trail rides. The difference is night and day — I had my own horse, a proper training programme, and real progress to show for it. Maestrale and I jumped our first 1.10m course together. Already booked again for next year.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Sophie Thornton",
    location: "London, United Kingdom",
    rating: 5,
    text: "As a competitive rider relocating to Palermo for work, finding quality horses was my biggest worry. Trinàcria's sport lease gave me access to Etna, who is honestly the most scopey horse I've ever sat on. The coaching is top-tier, the facilities are immaculate, and riding with Mount Etna on the horizon never gets old.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Marco Insalaco",
    location: "Messina, Sicily",
    rating: 4,
    text: "Solid programme and great horses. The only reason I'm not giving five stars is that the Nebrodi location can be a 50-minute drive from the coast, which limits weekday visits. That said, once you're there the setting is magical, the care is impeccable, and my daughter's confidence on Nebrodi Star has grown enormously.",
    avatar:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Lisanne de Vries",
    location: "Utrecht, Netherlands",
    rating: 5,
    text: "I'm a dressage rider used to KWPN horses at home, so I was sceptical about leasing in Sicily. Then I rode Dolce Vita — her Vivaldi bloodline is obvious in every extension. The arena footing is excellent, the vet and farrier schedule is exactly what you'd expect in the Netherlands, and the weather means I ride outdoors in January. It's a dream.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
];
